import { DEMO_STORY } from "./demo-story.ts";
import {
  getLanguage,
  isPromptKind,
  isSupportedLanguage,
  promptText,
  type PromptKind,
} from "./languages.ts";

export const SARVAM_TTS_URL = "https://api.sarvam.ai/text-to-speech";
export const BULBUL_PACE = 0.9;

const cache = new Map<string, Buffer>();

export function cacheKey(languageCode: string, text: string): string {
  return `${languageCode}::${text}`;
}

export function clearPromptCache(): void {
  cache.clear();
}

export interface PromptHandlerDeps {
  apiKey: string | undefined;
  fetchImpl?: typeof fetch;
}

function fallback(reason: "unavailable" | "bulbul_failed"): Response {
  return Response.json({ fallback: true, reason, source: "speechSynthesis" });
}

function audioResponse(bytes: Buffer, cached: boolean): Response {
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "content-type": "audio/wav",
      "cache-control": "private, max-age=86400",
      "x-prompt-source": "bulbul",
      "x-prompt-cached": cached ? "1" : "0",
      "x-prompt-ai-generated": "1",
    },
  });
}

async function synthesize(
  fetchImpl: typeof fetch,
  apiKey: string,
  languageCode: string,
  text: string,
  model: "bulbul:v4-flash" | "bulbul:v3",
  speaker: string,
): Promise<{ audio: Buffer | null; status: number }> {
  let res: Response;
  try {
    res = await fetchImpl(SARVAM_TTS_URL, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        text,
        language_code: languageCode,
        model,
        speaker,
        pace: BULBUL_PACE,
      }),
    });
  } catch {
    return { audio: null, status: 0 };
  }

  if (!res.ok) return { audio: null, status: res.status };
  const data: unknown = await res.json().catch(() => null);
  const audios =
    data && typeof data === "object" && "audios" in data ? (data as { audios?: unknown }).audios : null;
  if (!Array.isArray(audios) || typeof audios[0] !== "string" || !audios[0]) {
    return { audio: null, status: res.status };
  }
  try {
    return { audio: Buffer.from(audios[0], "base64"), status: res.status };
  } catch {
    return { audio: null, status: res.status };
  }
}

export async function handlePromptRequest(req: Request, deps: PromptHandlerDeps): Promise<Response> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = body as { language_code?: unknown; kind?: unknown; text?: unknown };
  if (payload.text !== undefined) {
    return Response.json({ error: "Prompt text is chosen by the server." }, { status: 400 });
  }
  const isDemoStory = payload.kind === "demo_story";
  if (!isDemoStory && !isSupportedLanguage(payload.language_code)) {
    return Response.json({ error: "Unsupported language." }, { status: 400 });
  }
  const kind: PromptKind = isPromptKind(payload.kind) ? payload.kind : "story";
  if (payload.kind !== undefined && !isDemoStory && !isPromptKind(payload.kind)) {
    return Response.json({ error: "Unknown prompt kind." }, { status: 400 });
  }

  // Demo Listen always speaks the locked Telugu seed, even if the picker is another language.
  const language = isDemoStory ? getLanguage(DEMO_STORY.languageCode) : getLanguage(payload.language_code);
  const text = isDemoStory ? DEMO_STORY.transcript : promptText(language.code, kind);
  const key = cacheKey(language.code, text);
  const hit = cache.get(key);
  if (hit) return audioResponse(hit, true);

  if (!deps.apiKey) return fallback("unavailable");

  const fetchImpl = deps.fetchImpl ?? fetch;
  const v4 = await synthesize(fetchImpl, deps.apiKey, language.code, text, "bulbul:v4-flash", language.v4Speaker);
  // v3 only when v4 rejects the speaker/model pairing (HTTP 400). Do not spend a second call on 402/429/5xx.
  const audio =
    v4.audio ??
    (v4.status === 400
      ? (await synthesize(fetchImpl, deps.apiKey, language.code, text, "bulbul:v3", language.v3Speaker)).audio
      : null);

  if (!audio || audio.length === 0) return fallback("bulbul_failed");

  cache.set(key, audio);
  return audioResponse(audio, false);
}
