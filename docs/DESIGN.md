# Mana Katha — Technical Design

*Source of truth:* [MANA-KATHA-WORKING.md](../MANA-KATHA-WORKING.md) + locked stack decision (24 Dec 2026 evening, post Claude + Gemini critique).
*Hard rule:* **₹0 budget, no credit card anywhere** (no paid plan, no card-on-file service, no trial that converts to paid). If any service asks for a card, stop and replace it with a free alternative. Unproven items are marked *unverified*.

## 1. Architecture overview
```text
[Elder / Young Browser (Next.js PWA)]
  │  1. Resize photo in-browser (~1280–1600px, strip EXIF)
  │  2. Record voice (~27s MediaRecorder chapters) -> IndexedDB backup
  │  3. Upload media directly via Vercel Blob client upload (bypasses 4.5 MB body cap)
  ▼
[Next.js API Routes on Vercel (server-side only)]
  │  - Holds SARVAM_API_KEY in env (never in browser or repo)
  │  - Verifies HttpOnly family cookie + per-IP quota on live AI routes
  │  - Reads/writes metadata + status in Turso (libSQL) via Drizzle
  ▼
[External Services (free tier / free credits)]
  ├─ Turso (libSQL)  : family members, photos, stories, invites, AI outputs
  ├─ Vercel Blob     : original photos + original audio + cached TTS clips
  └─ Sarvam AI APIs  : Saaras STT · Mayura · Sarvam LLM · Bulbul TTS
```

## 2. End-to-end data flow
1. **Setup (young side):** add member (name, relation label, language, avatar photo) and upload family photo (resized in-browser to ~1280–1600px, EXIF stripped, uploaded via Vercel Blob client upload).
2. **Prompt:** elder taps a face/photo → app plays cached **Bulbul** prompt in elder's language (preset voice, pace `<1.0`, labelled AI-generated).
3. **Record:** **recording starts only after spoken prompt finishes** (prevents prompt echo). One elder-facing flow; code auto stop/restarts `MediaRecorder` in **~27s chapters** to stay safely under Saaras's 30s REST cap (*never use `timeslice` chunks — later chunks lack container headers*). Format picked via `MediaRecorder.isTypeSupported` (`audio/webm;codecs=opus` first, else MP4/AAC).
4. **Save raw first:** save audio blob to **IndexedDB before upload** (survives flaky network/tab crash) → upload to Vercel Blob → write story row in Turso with status **`raw_saved`**. **No AI call runs before original audio + photo are persisted.**
5. **AI pipeline (server-side API routes):**
   - **Saaras (`saaras:v4`, `mode=transcribe`)** → per-chapter native-script transcript, concatenated in order.
   - **Mayura (`mayura:v1`, `modern-colloquial`)** → elder language → young language (only if languages differ; chunk if >1,000 chars).
   - **Sarvam LLM (`sarvam-105b-conversations` or `sarvam-105b` with reasoning off)** → JSON cultural gloss (keeps original word primary, plain-word explanation) + optional people/place/topic tags. Set `max_tokens` explicitly.
   - On success → status **`ai_ready`**. On error → status **`ai_failed`** with **Retry** button.
6. **Reply loop:** young member records voice reply → saved raw → Saaras transcript → Mayura translate into elder's language → **Bulbul** synthesizes spoken reply (stored in Blob, labelled AI-generated) → elder hears it on next tap.
7. **Exit:** **"Call them for real"** button triggers a plain `tel:` link.

## 3. Stack decisions & alternatives rejected

| Layer | Locked Choice | Why | Rejected Alternative |
|---|---|---|---|
| App & Backend | **TypeScript, Next.js mobile-first PWA (API routes)** + **Tailwind** | Single repo, fast UI, instant HTTPS URL (required for `getUserMedia`), server-side API routes hide Sarvam key. | Separate backend service (extra deploy/CORS risk). |
| Database | **Turso (libSQL) + Drizzle** | **Verified free ($0, no card):** 100 DBs, 5 GB storage, hard cap blocks instead of billing. Persists across Vercel serverless invocations; simple typed schema. | **Local SQLite** (Vercel filesystem does not persist). |
| Media Storage | **Vercel Blob (client uploads)** | **Verified free (Hobby):** 1 GB storage / 10 GB transfer (exceeding blocks for 30 days, never bills). Client upload bypasses Vercel's 4.5 MB request body cap. | **Local filesystem** (ephemeral on Vercel) / server-proxied uploads (hit 4.5 MB cap). |
| Hosting | **Vercel (Hobby) + GitHub public repo** | **Verified free ($0, no card):** instant HTTPS judge URL (required for `getUserMedia`), preview deploys. | **Docker / Railway / Fly** (hosting/credit-card risk; slower setup). |
| AI | **Sarvam AI (Saaras, Mayura, LLM, Bulbul)** | Free/hackathon credits only; **never buy credits**. Native Indic quality across `te`/`hi`/`en`/`gu`; ~₹2.70/story loop. | Browser-side Sarvam calls (leaks API key — forbidden). |

**Staying far inside free limits:** resize photos in-browser (~1280–1600px, EXIF stripped), cache Bulbul prompts and seed outputs in Blob, gate live AI with family cookie + per-IP quota, and serve the read-only Demo Family Home from seeded assets at **zero live AI cost**.

*Unverified until 25 Dec test:* iOS Safari MP4/AAC upload to `saaras:v4`; `MediaRecorder` stop/restart audio gap between ~27s chapters; Telugu `bulbul:v4-flash` persona ID (`bulbul:v3` is fallback); Indus credit-to-rupee mapping (1,000 credits at 24 Dec 6:24 PM).

## 4. Auth, demo & abuse protection
- **Invite links:** per-member, expiring, revocable invite link. **Redeemed on explicit button press** (not page load, so link-preview bots don't burn the token). Sets an `HttpOnly` cookie.
- **Elder setup:** young member sets up elder's phone **in person via QR code** so elder never types or signs in.
- **Judge demo:** read-only seeded **Demo Family Home** (placeholder/consented assets only).
- **Live AI gating:** all Sarvam-calling routes require a valid family cookie **and** enforce a per-IP quota to protect free credits.

## 5. Failure handling & privacy
- **Original voice + photo survive every AI failure.** AI is an index/bridge layer, never the archive.
- **States:** `raw_saved` (playable, AI pending) · `ai_ready` (full card) · `ai_failed` (playable, honest Retry button).
- **402 (empty credits) / 429 (rate limit) / 5xx:** keep `raw_saved`, surface Retry, never fake success; demo fallback plays pre-recorded consented story.
- **Silent/short audio:** gentle spoken retry in elder's language; audio still kept.
- **Wrong AI text:** original voice is always primary; transcript, translation, and gloss are labelled AI-generated; never rewrite elder's story.
- **Key & repo hygiene:** `SARVAM_API_KEY` only in server env (`.env.local`, Vercel env). `.gitignore` excludes secrets and real media.
- **Privacy & consent:** Sarvam "Model training" switch verified **OFF** (24 Dec 2026); never claim zero-retention; preset Bulbul voices only (no voice cloning); consent per person/photo before demo use; young-side export/delete.
