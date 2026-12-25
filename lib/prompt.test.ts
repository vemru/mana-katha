import assert from "node:assert/strict";
import { describe, it, beforeEach } from "node:test";
import { cacheKey, clearPromptCache, handlePromptRequest } from "./prompt.ts";

const WAV_B64 = "UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=";

function jsonRequest(body: unknown): Request {
  return new Request("http://localhost/api/prompt", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("prompt cache key", () => {
  it("keys cache by language plus exact prompt text", () => {
    assert.equal(
      cacheKey("te-IN", "నమస్తే! ఈ ఫోటో గురించి మీ కథ చెప్పండి."),
      "te-IN::నమస్తే! ఈ ఫోటో గురించి మీ కథ చెప్పండి.",
    );
    assert.notEqual(cacheKey("te-IN", "a"), cacheKey("hi-IN", "a"));
    assert.notEqual(cacheKey("te-IN", "a"), cacheKey("te-IN", "b"));
  });
});

describe("handlePromptRequest", () => {
  beforeEach(() => {
    clearPromptCache();
  });

  it("returns browser-speech fallback when SARVAM_API_KEY is missing", async () => {
    let calls = 0;
    const res = await handlePromptRequest(jsonRequest({ language_code: "te-IN", kind: "story" }), {
      apiKey: undefined,
      fetchImpl: async () => {
        calls += 1;
        throw new Error("must not call Sarvam without a key");
      },
    });
    assert.equal(res.status, 200);
    const data = (await res.json()) as { fallback?: boolean; reason?: string };
    assert.equal(data.fallback, true);
    assert.equal(data.reason, "unavailable");
    assert.equal(calls, 0);
  });

  it("rejects an unsupported language without calling Sarvam", async () => {
    let calls = 0;
    const res = await handlePromptRequest(jsonRequest({ language_code: "en-IN", kind: "story" }), {
      apiKey: "test-key",
      fetchImpl: async () => {
        calls += 1;
        return new Response("no", { status: 500 });
      },
    });
    assert.equal(res.status, 400);
    assert.equal(calls, 0);
  });

  it("rejects arbitrary free text so the route cannot be used as an open TTS proxy", async () => {
    let calls = 0;
    const res = await handlePromptRequest(
      jsonRequest({ language_code: "te-IN", kind: "story", text: "please synthesize this arbitrary sentence" }),
      {
        apiKey: "test-key",
        fetchImpl: async () => {
          calls += 1;
          return new Response("no", { status: 500 });
        },
      },
    );
    assert.equal(res.status, 400);
    assert.equal(calls, 0);
  });

  it("synthesizes with Bulbul once, then serves the cached clip for the same language and text", async () => {
    const bodies: unknown[] = [];
    const fetchImpl: typeof fetch = async (_url, init) => {
      bodies.push(JSON.parse(String(init?.body ?? "{}")));
      return new Response(JSON.stringify({ request_id: "r1", audios: [WAV_B64] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    };

    const first = await handlePromptRequest(jsonRequest({ language_code: "te-IN", kind: "story" }), {
      apiKey: "test-key",
      fetchImpl,
    });
    assert.equal(first.status, 200);
    assert.equal(first.headers.get("content-type"), "audio/wav");
    assert.equal(first.headers.get("x-prompt-source"), "bulbul");
    assert.equal(first.headers.get("x-prompt-cached"), "0");
    const firstBytes = Buffer.from(await first.arrayBuffer());
    assert.ok(firstBytes.length > 0);

    const second = await handlePromptRequest(jsonRequest({ language_code: "te-IN", kind: "story" }), {
      apiKey: "test-key",
      fetchImpl,
    });
    assert.equal(second.status, 200);
    assert.equal(second.headers.get("x-prompt-cached"), "1");
    const secondBytes = Buffer.from(await second.arrayBuffer());
    assert.deepEqual(secondBytes, firstBytes);
    assert.equal(bodies.length, 1);

    const sent = bodies[0] as {
      model?: string;
      language_code?: string;
      speaker?: string;
      pace?: number;
      text?: string;
    };
    assert.equal(sent.model, "bulbul:v4-flash");
    assert.equal(sent.language_code, "te-IN");
    assert.equal(sent.speaker, "kavitha_te_narration");
    assert.ok(typeof sent.pace === "number" && sent.pace < 1);
    assert.equal(sent.text, "నమస్తే! ఈ ఫోటో గురించి మీ కథ చెప్పండి.");
  });

  it("falls back to bulbul:v3 when v4-flash rejects the speaker, then caches that clip", async () => {
    const models: string[] = [];
    const fetchImpl: typeof fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string; speaker?: string };
      models.push(String(body.model));
      if (body.model === "bulbul:v4-flash") {
        return new Response(JSON.stringify({ error: { message: "speaker mismatch" } }), { status: 400 });
      }
      assert.equal(body.speaker, "priya");
      return new Response(JSON.stringify({ audios: [WAV_B64] }), { status: 200 });
    };

    const res = await handlePromptRequest(jsonRequest({ language_code: "te-IN", kind: "story" }), {
      apiKey: "test-key",
      fetchImpl,
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-type"), "audio/wav");
    assert.deepEqual(models, ["bulbul:v4-flash", "bulbul:v3"]);
  });

  it("does not spend a second Bulbul call on v3 when v4 fails for credits or rate limits", async () => {
    let calls = 0;
    const res = await handlePromptRequest(jsonRequest({ language_code: "te-IN", kind: "story" }), {
      apiKey: "test-key",
      fetchImpl: async () => {
        calls += 1;
        return new Response(JSON.stringify({ error: { message: "no credits" } }), { status: 402 });
      },
    });
    assert.equal(res.status, 200);
    const data = (await res.json()) as { fallback?: boolean };
    assert.equal(data.fallback, true);
    assert.equal(calls, 1);
  });

  it("synthesizes the server-chosen demo story text and caches it", async () => {
    const bodies: unknown[] = [];
    const fetchImpl: typeof fetch = async (_url, init) => {
      bodies.push(JSON.parse(String(init?.body ?? "{}")));
      return new Response(JSON.stringify({ request_id: "r-demo", audios: [WAV_B64] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    };

    const first = await handlePromptRequest(jsonRequest({ language_code: "te-IN", kind: "demo_story" }), {
      apiKey: "test-key",
      fetchImpl,
    });
    assert.equal(first.status, 200);
    assert.equal(first.headers.get("content-type"), "audio/wav");
    assert.equal(first.headers.get("x-prompt-cached"), "0");

    const second = await handlePromptRequest(jsonRequest({ language_code: "hi-IN", kind: "demo_story" }), {
      apiKey: "test-key",
      fetchImpl,
    });
    assert.equal(second.status, 200);
    assert.equal(second.headers.get("x-prompt-cached"), "1");
    assert.equal(bodies.length, 1);

    const sent = bodies[0] as { language_code?: string; text?: string };
    assert.equal(sent.language_code, "te-IN");
    assert.equal(
      sent.text,
      "నా చిన్నప్పుడు మా ఊరిలో ఒక పెద్ద మామిడి చెట్టు ఉండేది. వేసవిలో మేమందరం దాని కింద కూర్చుని కథలు చెప్పుకునేవాళ్ళం.",
    );
  });

  it("returns fallback JSON when Bulbul fails so the elder flow can use speechSynthesis", async () => {
    const res = await handlePromptRequest(jsonRequest({ language_code: "hi-IN", kind: "story" }), {
      apiKey: "test-key",
      fetchImpl: async () => new Response(JSON.stringify({ error: { message: "no credits" } }), { status: 402 }),
    });
    assert.equal(res.status, 200);
    const data = (await res.json()) as { fallback?: boolean; reason?: string };
    assert.equal(data.fallback, true);
    assert.equal(data.reason, "bulbul_failed");
  });
});
