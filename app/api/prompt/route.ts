import { NextRequest } from "next/server";
import { handlePromptRequest } from "@/lib/prompt";

// Server-side only. SARVAM_API_KEY lives in env, never in browser or repo.
// Bulbul TTS: POST https://api.sarvam.ai/text-to-speech
// model bulbul:v4-flash (v3 fallback), pace 0.9, cached per language+text.
// No key / Bulbul failure -> { fallback: true } so the elder flow uses speechSynthesis.
// kind=demo_story speaks the locked development seed text (server-chosen, cached).

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  return handlePromptRequest(req, { apiKey: process.env.SARVAM_API_KEY });
}
