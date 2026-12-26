# Mana Katha

**Every family's story, in Amma's own voice.**

*Built for my Amma. Made for every mother who translates her own culture for her children — in every language of India.*

- **Hackathon:** Sarvam Year-End Hackathon (25–30 Dec 2026)
- **Track:** Call Family More
- **Status:** Day 1 prototype live at https://mana-katha.vercel.app (public repo: github.com/vemru/mana-katha): young-side language picker (10 Bulbul Indian languages, default Telugu) → tap photo → Bulbul spoken prompt (browser speech fallback) → record → original saved in IndexedDB → mock (no key) or real Saaras transcript → playback + search. Amma also shows a clearly labelled **Sample story** (synthetic Telugu mango-tree seed) so development and judges can open a complete story without recording. A real IndexedDB recording on Amma is shown first; the sample never overwrites it. Real-phone + Amma test still pending.

## The problem
Family photos and voice notes live in separate apps, buried under WhatsApp forwards, with no lasting story attached. Meanwhile, across generations and migration, children often half-understand their mother tongue and miss the cultural meaning behind words, customs, and old photographs — leaving mothers to translate their own culture over and over.

*Amma already uses WhatsApp voice notes fine.* Mana Katha is not about "easier talking than WhatsApp." It is about joining **faces, photos, original voice, and cultural meaning** in one quiet place you visit to remember — then close and call them for real.

## How it works
1. **Set up once (young member):** add family members (photo, name, relation label like `Amma`/`Appa`/`Dadi`/`Nani`/`Aaji`/`Paati`, language) and import family photos.
2. **Tap & tell (elder):** open a simple, high-contrast home screen → tap a familiar photo → hear a gentle spoken prompt in her language (**Bulbul**) → record a story (≤60s, auto-split into ~27s chapters).
3. **Preserve first, bridge second:** original photo + voice are saved permanently **before** any AI call. Then **Saaras** transcribes in native script, **Mayura** translates to the younger member's language, and **Sarvam LLM** adds plain-word cultural notes (keeping the original word primary).
4. **Understand & reply:** younger generation taps the photo ("has a story"), hears her real voice, reads translation + cultural gloss, and replies by voice → spoken back in the elder's language via **Bulbul**.
5. **Call them for real:** one `tel:` button to make an actual phone call. Close app. Done.

*Original voice always survives every AI failure. No feed, no notifications, no streaks, no voice cloning.*

## 60-second demo outline
1. **Hook:** WhatsApp carries Amma's voice, not her meaning — photos and cultural context drift apart.
2. **Capture:** Tap an old photo → Telugu prompt plays → Amma narrates.
3. **Story card:** Her original voice + native transcript + translation + cultural notes.
4. **Two-way reply:** Young member replies by voice → spoken back in her language.
5. **Close:** Read-only Demo Family Home (built for *every* family, not hardcoded to one) → **Call them for real** button.

## Tech stack (planned, ₹0 / no credit card)
- **App:** TypeScript, Next.js mobile-first PWA (API routes as backend), Tailwind CSS
- **Database:** Turso (libSQL) + Drizzle ORM
- **Media:** Vercel Blob (in-browser resize + EXIF strip, client uploads)
- **Hosting:** Vercel (free tier)
- **AI:** Sarvam AI — Saaras STT (`saaras:v4`), Mayura (`mayura:v1`), Sarvam LLM (`sarvam-105b` / `conversations`), Bulbul TTS (`bulbul:v4-flash` / `bulbul:v3`)

## Setup & usage (Day 1 prototype, local only)
- **Prerequisites:** Node.js 22+. Optional: Sarvam API key (server-side env only).
- **Install:** `npm install`
- **Run (dev):** `npm run dev` → http://localhost:3000
- **Run (prod):** `npm run build && PORT=3717 npm run start` → http://localhost:3717
- **Environment:** copy `.env.example` to `.env.local` and set `SARVAM_API_KEY=` only if you want real Saaras transcripts and Bulbul prompts. With no key, `/api/transcribe` returns a clearly labelled mock transcript and `/api/prompt` returns `{ fallback: true }` so the browser can speak the prompt. Prompt audio is cached in memory per language + text. Never commit `.env.local`.
- **Tests:** `npm test` (language catalog, prompt cache/fallback; no live Sarvam calls).
- **Phone mic test:** browsers only allow microphone on `localhost` or HTTPS. Open https://mana-katha.vercel.app on the phone (HTTPS), allow the microphone, tap a photo → Tell a story. (Plain `http://<lan-ip>:3000` on a phone loads the page but Chrome blocks the mic there.)
- **Live demo URL:** https://mana-katha.vercel.app (Vercel Hobby, ₹0; `SARVAM_API_KEY` is set in Vercel env, never in the repo).
- **Sample story:** Amma includes a labelled sample seed (synthetic voice, no personal info). Search `mango`, `mango tree`, or `మామిడి` to find it. Listen uses cached Bulbul TTS of the seed text, with browser speech if TTS is unavailable. A recording saved on this device is shown first and is never replaced by the sample.

## Privacy & safety
- Private per-family space; expiring, revocable invite links redeemed on button press (`HttpOnly` cookie).
- No real family photos, voices, or API keys in this public repository — placeholder/consented seed data only.
- Sarvam "Model training" opt-out verified **OFF** (24 Dec 2026). Spoken computer voices and written words from a recording are labelled in plain language; preset Bulbul voices only.

## Project docs
- [docs/RESEARCH.md](./docs/RESEARCH.md) — problem evidence, competitors, gap, Sarvam API feasibility
- [docs/SPEC.md](./docs/SPEC.md) — product spec, must-haves, cut list, acceptance criteria
- [docs/DESIGN.md](./docs/DESIGN.md) — architecture, data flow, stack decisions, failure handling
- [docs/PLAN.md](./docs/PLAN.md) — 5-day build schedule, tests, daily compliance checklist
- [AGENTS.md](./AGENTS.md) — rules for coding agents
