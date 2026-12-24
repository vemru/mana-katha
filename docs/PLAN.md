# Mana Katha — 5-Day Build Plan (25–29 Dec 2026)

*Source of truth:* [MANA-KATHA-WORKING.md](../MANA-KATHA-WORKING.md) + locked stack decision (24 Dec 2026).
*No project code, commits, or API calls before **25 Dec 2026 12:00 AM IST** kickoff.*

## Pre-kickoff (tonight, 24 Dec — no code)
- Pick 3 photos Amma loves (confirm family consent for demo use).
- Copy `SARVAM_API_KEY` into a safe local note (never repo). Training opt-out already verified **OFF** (24 Dec).
- Open decisions to lock before coding: solo vs team (max 4); demo young-side language (English or Hindi).

## Day-by-day tasks & tests

### Day 1 — 25 Dec: Deploy skeleton + real-phone recording + Saaras round-trip
*Goal: prove riskiest technical + elder UX assumptions before building features.*
1. Create public GitHub repo (placeholder data only, `.gitignore` for `.env*` & media). **Test:** secret scan clean, repo loads publicly.
2. Check Sarvam Indus credit balance (was 1,000 credits at 6:24 PM 24 Dec). **Test:** balance confirmed in dashboard.
3. Scaffold Next.js (TypeScript, Tailwind, PWA manifest), deploy skeleton to Vercel free tier (no credit card). **Test:** instant HTTPS URL opens on real phone.
4. Build throwaway prototype page: 1 tap → `MediaRecorder` (`isTypeSupported`: WebM/Opus else MP4) auto stop/restart ~27s chapters (no `timeslice`) → IndexedDB save → `/api/stt` proxy → `saaras:v4` `mode=transcribe`. **Test:** real-phone recording succeeds, transcript returned and playable original audio survives reload.
5. Quick unaided Amma test on throwaway prototype (tap photo → prompt → talk ≤30s → saved). **Pass:** unaided, ≤3 taps, ≤2 min. **Fail:** pivot demo user/concept before Day 2.
6. **Milestone M1:** live Vercel HTTPS URL + verified real-phone STT round-trip + Amma go/pivot check.

### Day 2 — 26 Dec: Core loop (DB, Blob, auth, elder home, raw-first save)
1. Provision Turso (libSQL) + Drizzle schema (`members`, `photos`, `stories`, `invites`, `replies`) — confirm zero-card free tier. **Test:** migration runs, seed read works on Vercel.
2. Wire Vercel Blob client uploads + in-browser photo resize (~1280–1600px, EXIF strip). **Test:** upload >5 MB raw phone photo succeeds past Vercel's 4.5 MB body cap.
3. Implement invite links (expiring, revocable, button-press redeem, `HttpOnly` cookie), QR setup view for elder phone, and read-only Demo Family Home seed. **Test:** link preview bot GET does not consume invite; button POST sets cookie.
4. Build elder home screen (huge, high-contrast faces/photos, "has a story" mark, `tel:` Call button) + cached Bulbul prompt playback before recording starts. **Test:** recording starts only after prompt finishes; original saves as `raw_saved` before any AI call.
5. Wire Saaras chapter transcription + `ai_ready`/`ai_failed` status + Retry button. **Test:** simulated 402/429/500 keeps original audio playable with Retry visible.
6. **Milestone M2:** full photo → voice → `raw_saved` → transcript flow live on Vercel.

### Day 3 — 27 Dec: Translation, cultural gloss & spoken reply loop
1. Add `/api/process` with Mayura (`mayura:v1`, `modern-colloquial`, only when languages differ; chunk >1,000 chars). **Test:** Telugu → English/Hindi returns readable translation; same-language skips Mayura call.
2. Add Sarvam LLM cultural gloss (`sarvam-105b-conversations` or reasoning off, explicit `max_tokens`, structured JSON). **Test:** keeps original word primary; never rewrites story; falls back gracefully on bad JSON.
3. Build young-side story card (original audio primary, labelled AI transcript/translation/gloss) + export/delete controls. **Test:** exported zip/files play locally; delete removes row + Blob asset.
4. Build voice reply loop → Saaras → Mayura → Bulbul (elder's language, preset voice, pace `<1.0`, labelled AI-generated, cached in Blob). **Test:** elder taps photo and hears reply spoken back clearly.
5. Add per-IP quota + family cookie gating on all live AI routes. **Test:** unauthenticated request to `/api/*` AI route returns 401/403; repeated calls hit quota cleanly.
6. **Milestone M3:** complete two-way loop with translation, cultural gloss, and spoken reply.

### Day 4 — 28 Dec: Elder test, seed stories & polish
1. Run full unaided elder test with Amma (tap → prompt → record ≤60s → saved, ≤3 taps, ≤2 min) + young listener retell check. **Test:** acceptance criteria in [SPEC.md](./SPEC.md) met; log real timings.
2. Record ≥3 consented real stories (kept private) and curate placeholder Demo Family Home for judges. **Test:** Demo Family Home loads read-only with zero leaks.
3. Polish elder UI (contrast, font size, tap targets, gentle spoken retry on silent audio). **Test:** tested on real demo phone (Android/iOS as applicable) + slow network.
4. Draft `README.md` setup/usage sections, tighten demo script, submit Sarvam product feedback form (+10 leaderboard points, once). **Test:** README matches actual commands/env vars.
5. **Milestone M4:** feature-complete, elder-verified, feedback form submitted.

### Day 5 — 29 Dec: Demo, README, freeze & submit
1. Freeze code (bug fixes only). Final secret & privacy audit on public repo. **Test:** grep confirms zero API keys, real family photos, or real voices in git history.
2. Record 60-second demo video following the script in [MANA-KATHA-WORKING.md](../MANA-KATHA-WORKING.md). **Test:** audio clear, full loop shown, competitors acknowledged honestly if prompted.
3. Finalize `README.md`, post final build-in-public update, submit leaderboard update.
4. **Submit night of 29 Dec** (safe margin before 30 Dec close) under track **Call Family More**.
5. **Milestone M5:** submitted + public URL verified live.

## Daily checklist (every day, 25–29 Dec — no exceptions)
- [ ] Push ≥1 meaningful commit to public GitHub repo
- [ ] Publish build-in-public post (`@SarvamAI` `@SarvamForDevs` `#SarvamYearEndHackathon`, zero private family content) + log via official form (registered Luma email)
- [ ] Submit leaderboard update form (leaderboard = 10%, judges = 90%)
- [ ] Check Sarvam credit balance & confirm no paid/card services used

*Conflict note:* Day-by-day order follows the 24 Dec 2026 stack decision message, which supersedes the slightly earlier draft schedule in `MANA-KATHA-WORKING.md` §8.
