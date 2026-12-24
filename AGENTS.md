# AGENTS.md — Instructions for Coding Agents

Applies to Codex, OpenCode, and any other AI agent working in this repo.

## 1. Read first (in order)
1. [docs/SPEC.md](./docs/SPEC.md) — locked MVP scope, non-goals, acceptance criteria.
2. [docs/DESIGN.md](./docs/DESIGN.md) — locked stack, data flow, auth, failure handling.
3. [docs/PLAN.md](./docs/PLAN.md) — ordered 5-day build tasks and per-task tests.
4. [MANA-KATHA-WORKING.md](./MANA-KATHA-WORKING.md) — single source of truth; wins if anything conflicts.

Ignore `MANA-ILLU-WORKING.md` (old name, superseded). Treat `research-before-starting.md` and `mana-katha-concept.md` as background reference only.

## 2. Locked scope & hard rules
- **No new features.** If an idea comes up, add it to the Parking Lot in `MANA-KATHA-WORKING.md` and keep building the assigned task.
- **No hardcoding** to Telugu, Amma, or one family. Member names, relation labels, languages, and photos are configurable data.
- **₹0 / no credit card (hard rule).** Vamshi has no credit card: no paid plans, no card-on-file services, no trials that convert to paid, and never buy Sarvam credits. If any service asks for a card, replace it with a free alternative and note it. Verified free stack: Turso Free ($0, no card; hard cap blocks instead of billing), Vercel Hobby ($0), Vercel Blob Hobby (1 GB / 10 GB transfer; blocks for 30 days, never bills), GitHub public repo (free), and Sarvam free/hackathon credits only. Keep usage far inside limits (resize photos, cache Bulbul prompts & seed outputs, seed Demo Family Home at zero live cost, gate live AI with cookie + per-IP quota). Never add Docker/Railway/Fly hosting or local SQLite/filesystem persistence on Vercel.
- **One thread per task.** Keep diffs focused on the single task in `docs/PLAN.md`.
- **No project code, commits, or Sarvam API calls before 25 Dec 2026 12:00 AM IST.**

## 3. Product & UX guardrails
- **Elder-first, dead-simple UX:** huge high-contrast faces/photos, no typing, no passwords, no menus, ≤3 taps to record, everything spoken aloud. When a tradeoff arises, the elder's tap-and-talk wins.
- **Visit, don't scroll:** never add a feed, infinite scroll, notifications, streaks, daily prompts, likes, comments, typed chat, or mood tracking.
- **Original voice is sacred:** always persist original audio + photo **before** calling any AI API. Never replace the elder's voice with AI or rewrite her story as an AI summary.
- **No voice cloning.** Preset Bulbul voices only, labelled AI-generated. Always label AI transcripts, translations, and cultural glosses.
- **Honest failures:** keep stories playable in `raw_saved` / `ai_failed` states with a Retry button. Never fake live API success.
- **Recording discipline:** auto stop/restart `MediaRecorder` in ~27s chapters (never `timeslice` chunks), pick format via `isTypeSupported`, save to IndexedDB before upload, start recording only after the spoken prompt finishes.

## 4. Security & privacy (non-negotiable)
- **Never commit** `SARVAM_API_KEY`, `.env*` secrets, real family photos, or real family voice recordings to the public repo. Use placeholder/consented seed data only.
- **Server-side API key only:** all Sarvam calls go through Next.js API routes gated by the `HttpOnly` family cookie + per-IP quota.
- **Invite links:** redeem on explicit button press (POST), never on page load (GET).
- **Photo uploads:** resize in-browser (~1280–1600px, strip EXIF) and use Vercel Blob client uploads (do not proxy large media through Vercel API routes — 4.5 MB body cap).

## 5. Verification before reporting done
- Run typecheck/lint/build and test the task's acceptance check from `docs/PLAN.md` end-to-end (including mobile/error paths where relevant).
- Report exact command results and note anything unverified. Never claim something works without running it.
- Keep `git diff` clean of debug logs, unused code, and secrets.
