import { NextRequest, NextResponse } from "next/server";
import { fileForSaaras } from "@/lib/audio-format";
import { saarasLanguageHint } from "@/lib/languages";

// Server-side only. SARVAM_API_KEY lives in env, never in browser or repo.
// No key -> clearly labelled mock so the recorder loop is testable tonight.
// Key set -> Sarvam Saaras STT (official docs: POST https://api.sarvam.ai/speech-to-text,
// multipart file + model=saaras:v4 + mode=transcribe, header api-subscription-key).

export const runtime = "nodejs";

const SARVAM_STT_URL = "https://api.sarvam.ai/speech-to-text";

export async function POST(req: NextRequest) {
  let file: File | null = null;
  let languageHint = saarasLanguageHint(undefined);
  try {
    const form = await req.formData();
    const f = form.get("file");
    if (f instanceof Blob && f.size > 0) {
      const stem = f instanceof File && f.name ? f.name.replace(/\.[^.]+$/, "") : "recording";
      file = await fileForSaaras(f, stem || "recording", f.type);
    }
    languageHint = saarasLanguageHint(form.get("language_code"));
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!file || file.size === 0) {
    return NextResponse.json({ error: "No audio file received." }, { status: 400 });
  }

  const key = process.env.SARVAM_API_KEY;
  if (!key) {
    // Honest pending/mock: NOT a real transcript. Client labels it as mock.
    return NextResponse.json({
      mock: true,
      status: "pending",
      transcript:
        "[Mock transcript — pending: audio saved safely on this device, Saaras is not connected yet. Add a server-side SARVAM_API_KEY to get a real transcript.]",
      language_code: null,
    });
  }

  const upstream = new FormData();
  upstream.append("file", file, file.name || "recording.webm");
  upstream.append("model", "saaras:v4");
  upstream.append("mode", "transcribe");
  upstream.append("language_code", languageHint);

  let res: Response;
  try {
    res = await fetch(SARVAM_STT_URL, {
      method: "POST",
      headers: { "api-subscription-key": key },
      body: upstream,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not reach Sarvam. Your original recording is saved — tap Retry." },
      { status: 502 },
    );
  }

  const data: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = sarvamErrorMessage(data);
    // 402/429/5xx etc: client keeps raw_saved audio playable and offers Retry.
    return NextResponse.json({ error: msg }, { status: 502 });
  }

  const transcript =
    data && typeof data === "object" && "transcript" in data
      ? String((data as { transcript?: unknown }).transcript ?? "")
      : "";
  const languageCode =
    data && typeof data === "object" && "language_code" in data
      ? ((data as { language_code?: unknown }).language_code as string | null) ?? null
      : null;

  return NextResponse.json({ mock: false, status: "ok", transcript, language_code: languageCode });
}

function sarvamErrorMessage(data: unknown): string {
  if (!data || typeof data !== "object") return "Transcription failed.";
  const rec = data as { error?: unknown; detail?: unknown };
  if (typeof rec.detail === "string" && rec.detail.trim()) return rec.detail;
  if (typeof rec.error === "string" && rec.error.trim()) return rec.error;
  if (rec.error && typeof rec.error === "object" && "message" in rec.error) {
    const message = (rec.error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return "Transcription failed.";
}
