# Mana Katha — working file (single source of truth)

**Read this file to work. Everything else is reference.**
Reference only: `research-before-starting.md` (evidence), `mana-katha-concept.md` (brainstorm history).
Rule: **no new features.** New idea → write it in Parking Lot at the bottom, keep building.
Scope changes only if core workflow fails its test.

Last updated: 24 Dec 2026 evening · Hackathon: Sarvam Year-End, 25–30 Dec 2026 · Track: **Call Family More**

---

## 1. What we are building (locked)

**A quiet digital family home / talking family album for every family like ours.**
Elder taps a familiar face or photo and tells its story by voice in her own language.
The story lives permanently on that photo/person: original voice + transcript +
translation + cultural notes, so the younger generation finally understands fully.
Visit to remember, then close. Not a feed. Not phone-sticking.

Pitch: *"Built for my Amma. Made for every mother who translates her own culture
for her children — in every language of India."*

- Amma = first user + demo proof. Product = all families/moms like ours.
- Nothing hardcoded: any family creates its own private home, own members,
  own relation labels (Amma/Appa/Dadi/Nani/Aaji/Paati), own languages, own photos.
- Validated facts: Amma loves old+new family photos; Amma uses WhatsApp voice
  notes fine (so NOT "easier talking than WhatsApp"); real generational Telugu +
  cultural gap — young don't speak proper Telugu / know traditional things,
  Amma constantly translates, gap remains.

## 2. One user, one workflow, one measurable result

- **Setup user:** young family member (imports once). **Storyteller:** elder/mom.
  **Listener:** young generation. Elder's tap-and-talk wins every tradeoff.
- **Core workflow (only this):**
  1. Young imports faces/photos/names/relations/languages once.
  2. Elder opens home → taps one familiar photo (big, high contrast).
  3. Hears one spoken prompt in her language → records story (≤60s, in ≤30s chapters).
  4. Original voice + transcript + translation + cultural notes attach to that photo.
  5. Young taps same photo later → hears her voice, reads translation + cultural
     notes, understands → replies by voice → spoken back in elder's language.
  6. "Call them for real" button. Close app. Done.
- **Measurable result:** elder completes tap→record→saved unaided, ≤3 taps, ≤2 min;
  story findable ≤10s later; young listener can retell story + explain its
  traditional terms without Amma repeating/translating. Stretch: ≥3 real stories,
  second unprompted visit.
- **Failure signal:** elder needs repeated help / won't talk to photos / zero real
  stories without staging → pivot demo user or concept. Do NOT add features.

## 3. Must-have (build only these)

- [ ] Create family home; add members (face, name, relation label, language)
- [ ] Import photos (young side only)
- [ ] Elder home: faces/photos huge, high contrast, no typing/password/menu
- [ ] Tap photo → spoken prompt (Bulbul, elder's language) → record ≤60s
- [ ] Original audio preserved, attached to photo/person, playable
- [ ] Transcript (Saaras) attached; find by person/photo + transcript word search
- [ ] Translation (Mayura) elder language → young language
- [ ] Cultural gloss (LLM): traditional words/customs explained in plain words,
      original word kept; never rewrite her story
- [ ] Reply by voice → spoken back in elder's language (Bulbul)
- [ ] "Call them for real" button (tel: link)
- [ ] Private per family, invite-only; consent before demo use; export/delete (young side)
- [ ] API key server-side only. No family photos/voice/key in public repo

## 4. Cut list (do not build, do not discuss)

Feed · notifications · streaks · daily prompts · likes/comments · typed chat ·
in-app live calls · public profiles · voice cloning · AI companion/chatbot ·
emotion detection · AI summary replacing elder's words · elder accounts/passwords ·
importing whole photo library · book printing · payments · emotion/mood tracking

Nice-to-have ONLY after core workflow passes its test with Amma:
slow/repeat playback · share one story link with consent · second family/language in demo

## 5. APIs — each earns its place or gets cut

Hackathon requires only ONE Sarvam product. No API for points.

| API | Job | Why genuinely needed |
|---|---|---|
| Saaras STT | Elder narration → transcript | Archive findable/readable; audio alone is unsearchable |
| Bulbul TTS | Prompt + reply spoken in elder's language | Elder never has to read; Amma stops translating replies |
| Mayura | Elder → young language translation | Confirmed real language gap in our family |
| Sarvam LLM | Cultural gloss + people/place/topic tags | Young don't know traditional terms; tags make stories findable |

Feasibility notes (official docs, checked 24 Dec 2026):
- te/hi/en/gu supported across all four. REST STT max 30s/request → record in
  ≤30s chapters. Mayura 1,000 chars/request. Bulbul 2,500 chars/request.
- One story loop ≈ ₹2.70 ex-GST (≈₹1.10 without translation). Cache Bulbul prompts.
- Rate limits far above demo needs. Empty credits → 402, over limit → 429.
- Legal: training opt-out verified 24 Dec 2026 — Settings → General → Privacy → "Model training" switch is OFF. Keep it off before recording elders;
  never claim zero-retention; label Bulbul voice AI-generated; preset voices only.
- Docs: https://docs.sarvam.ai · Hackathon: https://www.sarvam.ai/year-end-hackathon

HARD RULE (Vamshi, 24 Dec 2026): everything free, ₹0, no credit card anywhere.
No paid plan, no card-on-file service, no trial that converts. If a service asks
for a card, stop and pick a free alternative. Sarvam usage stays inside free/
hackathon credits; cache outputs, gate live AI, never buy credits.

Stack decision (24 Dec 2026, after Claude + Gemini critique at Vamshi's word):
TypeScript, Next.js mobile-first PWA (API routes = backend, key server-side),
Tailwind, **Turso (libSQL) + Drizzle** and **Vercel Blob** on Vercel — NOT local
SQLite/files (Vercel filesystem doesn't persist, 4.5 MB body cap; Claude's Docker
alternative rejected: hosting/card risk, judges need an instant URL, free route).
Photos resized in-browser (~1280–1600px, strip EXIF) + Blob client uploads.
Recording: one elder-facing flow, auto stop/restart chapters ~27s in code (never
timeslice chunks), format via MediaRecorder.isTypeSupported (WebM/Opus else MP4),
save blob in IndexedDB before upload, start after prompt ends, original saved
before any AI call, status raw_saved/ai_ready/ai_failed + Retry. Auth: per-member
expiring revocable invite link, redeem on button press, HttpOnly cookie, set up
elder's phone in person (QR); read-only seed Demo Family Home for judges, live AI
gated by cookie + per-IP quota. Cut: multiple homes, editing screens, offline
sync, text search, face detection. Find stories by face + "has a story" mark.
25 Dec = deploy + real-phone recording + STT round-trip before features.

## 6. Failure modes (original voice + photo survive every AI failure)

- API down / 402 / 429 → story still saved with original audio; transcript/translation
  marked "pending", retry later. Demo fallback: pre-recorded consented story.
- Silent/too-long/invalid audio → gentle spoken retry prompt, chapter recording.
- Wrong transcript/translation/gloss → original voice is primary, text labelled
  AI-generated, young side can edit/delete. Never present AI text as her exact words.
- Key leak → key only in server env, never browser/repo; rotate if exposed.
- Privacy → private family space, consent per person/photo, placeholder data in
  public repo/posts, export/delete, no cloning, no AI speaking as family member.

## 7. Hackathon compliance checklist

- [x] Discord joined 24 Dec 2026 (Sarvam AI server, @Hackathon Participant role). Channels: 📢・announcements, 🫂・find-a-teammate, 💫・community-buildathons (build updates), 🏡・community-corner (questions), sarvam-help. No submissions/FAQ channel; submission form shared toward the end, team/project details added there — no team registration now. Indus signup was due before 4 PM 24 Dec, credits to be added after 4 PM (account+key already existed since 23 Dec).
- [x] Registered on Luma; Indus email matches; API key `sarvam-year-end-hackathon` exists
      (copy/store value yourself; still 1,000 credits at 6:24 PM 24 Dec check, no hackathon allocation yet — recheck 25 Dec; sign in via Google, saved email password rejected)
- [ ] No project code/commits/API test before 25 Dec 12:00 AM IST kickoff
- [ ] Public GitHub repo from 25 Dec; commit daily 25–29 Dec
- [ ] Build-in-public posts: tag @SarvamAI + @SarvamForDevs, #SarvamYearEndHackathon,
      add each via official form with registered email; no private family content
- [ ] Leaderboard update form as progress happens (leaderboard 10%, judges 90%)
- [ ] Product feedback form once (+10 points)
- [ ] Submit night of 29 Dec, one track: Call Family More
- [x] Name locked 24 Dec 2026: **Mana Katha** ("our story") — tagline: every family's story, in Amma's own voice. (Katha alone avoided: katha.life is a parent-stories product in our category.)

## 8. Build plan (straightforward, in order)

- **Tonight 24 Dec:** pick 3 photos Amma loves ·
  copy API key safe. No code. (Training opt-out already off, verified 24 Dec.)
- **25 Dec:** repo public · throwaway prototype first: tap photo → prompt → record
  ≤30s → transcript on photo → play original → search finds it. Test with Amma unaided.
  Pass → build core. Fail → pivot before building rooms. Post #1 + leaderboard update.
- **26 Dec:** family home + members + photo import + elder home screen.
- **27 Dec:** translation + cultural gloss + reply spoken back. Record real stories.
- **28 Dec:** polish elder UI (big, loud, simple) · README · demo script · feedback form.
- **29 Dec:** record demo · final post · submit well before midnight.
- Daily: commit + post + leaderboard update. Every day. No exceptions.

## 9. Demo script (60 seconds)

1. "My Amma loves family photos. She also translates our own Telugu culture for us,
   because we don't speak it properly. WhatsApp carries her voice — not her meaning."
2. Tap old photo → prompt speaks Telugu → Amma narrates.
3. Story card: her voice, transcript, translation, cultural notes.
4. "Now I understand what she actually said." Reply by voice → spoken back in Telugu.
5. Create second family home / switch language: "Built for my Amma. Made for every
   mother like her, in every language of India." Call-for-real button. Close.

Competitors exist (Alfaaz, Dadi–Naani, Brewlett) — acknowledge honestly if asked.
Our gap: story elicited by and living on the photo/person she taps, two-way,
cultural gloss, visit-don't-scroll. Not story-interview, not a feed, not a book.

## 10. Open decisions (only these)

- [ ] Solo or team (max 4)?
- [ ] Which 3 photos first (Amma's favourites, family consent)?
- [ ] Young-side language for demo: English or Hindi?

## Parking lot (new ideas go here, NOT into the build)

-
