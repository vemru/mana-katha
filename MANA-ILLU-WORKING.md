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

Pitch: \*"Built for my Amma. Made for every mother who translates her own culture
for her children — in every language of India."\*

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
| --- | --- | --- |
| Saaras STT | Elder narration → transcript | Archive findable/readable; audio alone is unsearchable |
| Bulbul TTS | Prompt + reply spoken in elder's language | Elder never has to read; Amma stops translating replies |
| Mayura | Elder → young language translation | Confirmed real language gap in our family |
| Sarvam LLM | Cultural gloss + people/place/topic tags | Young don't know traditional terms; tags make stories findable |

Feasibility notes (official docs, checked 24 Dec 2026):

- te/hi/en/gu supported across all four. REST STT max 30s/request → record in
  ≤30s chapters. Mayura 1,000 chars/request. Bulbul 2,500 chars/request.
- One story loop ≈ ₹2.70 ex-GST (≈₹1.10 without translation). Cache Bulbul prompts.
- Rate limits far above demo needs. Empty credits → 402, over limit → 429.
- Legal: opt out of training use in Sarvam settings BEFORE recording elders;
  never claim zero-retention; label Bulbul voice AI-generated; preset voices only.
- Docs: https://docs.sarvam.ai · Hackathon: https://www.sarvam.ai/year-end-hackathon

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

- [ ] Join Discord (final submission details there; invite discord.com/invite/5rAsykttcs)
- [x] Registered on Luma; Indus email matches; API key `sarvam-year-end-hackathon` exists
      (copy/store value yourself; 1,000 credits at last check, hackathon credits not landed)
- [ ] No project code/commits/API test before 25 Dec 12:00 AM IST kickoff
- [ ] Public GitHub repo from 25 Dec; commit daily 25–29 Dec
- [ ] Build-in-public posts: tag @SarvamAI + @SarvamForDevs, #SarvamYearEndHackathon,
      add each via official form with registered email; no private family content
- [ ] Leaderboard update form as progress happens (leaderboard 10%, judges 90%)
- [ ] Product feedback form once (+10 points)
- [ ] Submit night of 29 Dec, one track: Call Family More
- [ ] Decide name before repo/post #1: Mana Illu + English tagline, or pan-India name

## 8. Build plan (straightforward, in order)

- **Tonight 24 Dec:** join Discord · decide name · pick 3 photos Amma loves ·
  copy API key safe · opt out of Sarvam training use. No code.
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

- [ ] Name: Mana Illu + tagline, or pan-India name?
- [ ] Solo or team (max 4)?
- [ ] Which 3 photos first (Amma's favourites, family consent)?
- [ ] Young-side language for demo: English or Hindi?

## Parking lot (new ideas go here, NOT into the build)

-