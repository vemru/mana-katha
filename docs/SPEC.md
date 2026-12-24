# Mana Katha — Product Specification (Lightweight PRD)

*Source of truth:* [MANA-KATHA-WORKING.md](../MANA-KATHA-WORKING.md) (locked 24 Dec 2026; newer stack/cut block overrides older checklist lines).
*Tagline:* Every family's story, in Amma's own voice. · *Track:* Call Family More (Sarvam Year-End Hackathon, 25–30 Dec 2026).

## 1. What it is
A quiet digital family home / talking family album. An elder taps a familiar face or photo and tells its story by voice in her own language. The story lives permanently on that photo: **original voice + transcript + translation + cultural notes**, so the younger generation understands the meaning, not just the words. Visit to remember, then close — not a feed, not phone-sticking.

## 2. Who it is for
- **All families like Vamshi's, all mothers like Amma:** any household with a generational language and cultural gap (e.g., Telugu, Hindi, Gujarati, English — any Sarvam-supported pair).
- **Amma = first user and demo proof.** Nothing is hardcoded to Telugu, Amma, or one family's photos.
- **Three roles:**
  - *Setup user (young family member):* creates/imports photos, members, relation labels (`Amma`/`Appa`/`Dadi`/`Nani`/`Aaji`/`Paati`), and language settings once.
  - *Storyteller (elder):* taps a face/photo and talks. **Wins every UX tradeoff.**
  - *Listener (young generation):* hears her voice, reads translation + cultural gloss, replies by voice.

*Note:* Amma already uses WhatsApp voice notes fine. The problem is not "easier talking than WhatsApp" — it is that photos and voices stay apart, and Amma constantly translates her own language and culture for us.

## 3. One core workflow
1. Young member sets up family members (face, name, relation, language) and imports photos once.
2. Elder opens the home screen (no login/password/menu) → taps one big, high-contrast photo.
3. Hears one gentle spoken prompt in her language (Bulbul) → records story (≤60s, auto-split into ~27s chapters for Saaras 30s REST cap).
4. Original voice + photo are saved **before any AI call**; Saaras transcript, Mayura translation, and Sarvam LLM cultural gloss attach to that photo.
5. Young member taps the same photo later (marked "has a story") → hears her original voice, reads translation + cultural gloss → replies by voice → Bulbul speaks reply back in elder's language.
6. **"Call them for real"** button (`tel:` link). Close app. Done.

## 4. MVP must-haves (build only these)
- Single family home with configurable members (face, name, relation label, language) — **no hardcoding**.
- Young-side photo import (in-browser resize + EXIF strip).
- Elder home: huge, high-contrast faces/photos; no typing, password, or menus.
- Tap photo → spoken prompt (Bulbul, cached, elder's language) → auto-chaptered recording (≤60s total).
- Original audio preserved permanently on the photo/person, always playable.
- Story status (`raw_saved` / `ai_ready` / `ai_failed`) with Retry; original voice survives every AI failure.
- Saaras native-script transcript attached (labelled AI-generated).
- Mayura translation (elder language → young language, `modern-colloquial`).
- Sarvam LLM cultural gloss: explains traditional words/customs in plain words, keeps original word primary; **never rewrites her story**.
- Voice reply loop → spoken back in elder's language (Bulbul, labelled AI-generated).
- Find stories by face/photo with a **"has a story"** mark.
- "Call them for real" button (`tel:` link).
- Auth & privacy: per-member expiring revocable invite link (redeemed on button press, `HttpOnly` cookie), elder phone set up in person via QR; read-only seed **Demo Family Home** for judges; live AI gated by family cookie + per-IP quota.
- Export/delete story (young side) and explicit consent before any demo/public use.
- **Hard rule:** everything free (₹0), no credit card anywhere; Sarvam API key server-side only; zero real family photos/voices/keys in public repo.

## 5. Non-goals & cut list (do not build)
- **Original cut list:** feed · notifications · streaks · daily prompts · likes/comments · typed chat · in-app live calls · public profiles · voice cloning · AI companion/chatbot · emotion detection · AI summary replacing elder's words · elder accounts/passwords · importing whole photo library · book printing · payments · mood tracking.
- **Stack-review cuts (24 Dec 2026, override older checklist):** multiple homes · editing screens · offline sync · text search · face detection.
- **Post-validation nice-to-haves (only after Amma test passes):** slow/repeat playback · share one consented story link · language-switch/second-home proof in demo.

## 6. Measurable acceptance criteria
- **Elder capture:** completes tap-photo → spoken prompt → record → saved **unaided**, **≤3 taps**, **≤2 minutes**, observed live.
- **Findability:** story is found in **≤10 seconds** later by tapping the face/photo with its "has a story" mark.
- **Comprehension:** young listener can **retell the story and explain its traditional terms** without Amma repeating or translating.
- **Stretch:** ≥3 real stories recorded during hackathon week; second unprompted visit.
- **Failure / pivot trigger:** elder needs repeated help, refuses to talk to photos, or zero real stories without staging → pivot demo user or concept. Do not add features.

## 7. Conflict note
Older sections of `MANA-KATHA-WORKING.md` mention multi-home creation, transcript word search, and editing screens. Per the 24 Dec 2026 stack decision block, those are **cut** for the 5-day MVP; stories are found by face + "has a story" mark.
