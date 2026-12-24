# Mana Katha — one unified concept (Sarvam Year-End Hackathon)

Track: **Call Family More** · Kickoff 25 Dec 12:00 AM IST · Submit by night of 29 Dec 2026
Direction set by Vamshi, 24 Dec 2026: emotional, accessibility-first, elders + young generation
talking to each other, dead simple ("really dumb product") because elders actually use it,
family photos/info in one place, talk through a shared archive. Use 3+ Sarvam products.
**Not a phone-sticking app:** a place the family visits when they want to remember each
other, talk about each other, or see memories — then puts the phone down.

## One line

**One quiet place where the whole family lives together — faces, photos, voices
and stories — visited when you miss someone, not scrolled every day.
Elders tap a face or a photo and just talk in their own language; the younger
generation hears, reads and replies in theirs. Every visit can leave a preserved story.**

## Visit, don't scroll (design philosophy, Vamshi 24 Dec)
- No feed, no infinite scroll, no streaks, no likes, no daily prompt, no notifications
  pulling anyone back. The app never asks for attention; the family comes when it wants.
- Opens to faces and memories, not a timeline of updates.
- A visit has a natural end: hear a story, leave a voice note, close. 2–5 minutes.
- Moments it is for: missing Amma/Appa, a festival or birthday, showing children
  their grandparents' stories, a family gathering around one screen, remembering
  someone who is far away or no longer here.
- Success = family feels closer after closing it, not time spent inside it.

Name options: **Mana Katha** (our story, Telugu) · Mana Illu (our home) · Ghar ki Awaaz

## The dumb-simple rule (non-negotiable)

Everything an elder sees is one of three things: **a face, a photo, or one big mic button.**
- No typing. No passwords. No menus. No settings. Max 3 taps to talk.
- Huge text, high contrast, everything spoken aloud, slow-speech + repeat.
- Setup burden sits on the young person, never the elder: the young member imports
  family photos, names, relations and languages once. Elder just opens and taps.

## The three rooms (one product, three screens for elders)

### 1. Ghar — the family wall (home screen)
Big photo cards of every family member: face, name, relation ("Amma", "Bhaiya").
Tap a face → hear their latest voice letter → tap mic → reply by voice.
This is the imported family info in one place: photo, name, relation, language,
and everything they've shared.

### 2. Yaadein — talking photo archive
Shared family photos in one place. Tap an old photo (wedding, childhood, village)
→ Bulbul asks aloud in the elder's language: "Tell us about this photo"
→ elder narrates → story is transcribed, titled, translated and attached to the photo.
Young members add their own voice notes on the same photo.
Photos solve the blank page: elders don't know what to say, but a photo makes them talk.
Over time each photo becomes a talking memory, not a silent file.

### 3. Baat — voice letters (async talk)
Elder taps a face, speaks Telugu. Young member gets: original voice + transcript +
translation. Replies by voice in Hinglish/English → translated → Bulbul speaks it
back to the elder in Telugu. A real conversation across language and generation,
without a live call, typing, or English.

When someone visits and wants a starting point, one gentle spoken question is
available on demand ("Tell us about this photo" / a childhood prompt) — only when
they ask for it. No daily prompt, no reminder, no habit loop.

## Sarvam products (4, each doing a real job)

| Product | Job in Mana Katha |
|---|---|
| **Saaras** (speech-to-text) | Elder/young voice → transcript, Indian languages + code-mixed |
| **Sarvam LLM** | Turns raw narration into a titled story card, on-demand prompt, follow-up question |
| **Mayura** (translation) | Telugu ↔ Hindi/English/Gujarati so generations understand each other |
| **Bulbul** (text-to-speech) | Speaks prompts and replies aloud in the elder's language |

## Young side (where the richness lives)
Setup/import family, archive timeline of stories + photos, translations,
search memories by person/topic, share a story card with family.
Elders never see this complexity.

## MVP for 5 days (build this, cut the rest)
- Family wall with seeded/imported members (photo, name, relation, language)
- Photo archive: add photos, tap photo → voice narration → story card
- Voice letter loop: record → Saaras → LLM title/summary → Mayura translate → Bulbul playback
- Reply loop back in the elder's language
- On-demand spoken prompt when a visitor wants a starting point
- Archive of preserved stories with original voice kept, browsed by face/photo

Cut: live calls, typed chat, feed, notifications, streaks/daily prompts,
complex auth, voice cloning. Nothing designed to keep anyone on the phone.
Rule: **original voice is always preserved; no cloning an elder's voice.**

## Privacy
Private family space only. Import photos/info with family consent.
Demo uses only what the family agrees to show. Delete option on the young side.

## 60-second demo script
1. Open app → Amma's face, huge. "This is built for my mother. She types nothing."
2. Tap an old family photo → prompt speaks in Telugu → Amma narrates 20 seconds.
3. Story card appears: title, Telugu transcript, English translation.
4. I reply by voice in Hinglish → app speaks my reply back in Telugu.
5. Close: "Her voice, her story, preserved — and we actually talk more."

## Hackathon compliance checklist (checked vs sarvam.ai/year-end-hackathon, 24 Dec 2026)
- [x] **One main track:** Call Family More (pick one track at submission). Framing: the
  resolution is to *reach* family more — voice letters + memories lead to a real call
  (add a "call them for real" button on each face), not more screen time.
- [x] **Sarvam products:** at least one required, mixing more earns points. We use 4
  (Saaras, Sarvam LLM, Mayura, Bulbul) with real API calls visible in the code —
  they check the public repo for which products the code actually uses. No mocks.
- [x] **Team:** solo or max 4, open to all. Vamshi registered on Luma (email matches Indus).
- [ ] **Join Discord** (official step; final submission details shared there before Dec 30 —
  without Discord we cannot submit). Invite: discord.com/invite/5rAsykttcs
- [ ] **Build window:** kickoff Dec 25, submissions close Dec 30. Planning before kickoff
  is fine; **no project code or repo commits before midnight tonight.** First API test
  call also after kickoff, to stay clean.
- [ ] **Public GitHub repo + daily commits** Dec 25–29 (streak = leaderboard points).
  PRIVACY: repo public, family data not — no real family photos, voices or API key in
  repo. Seed/placeholder data in repo, real data private/local, key in env.
- [ ] **Build-in-public posts:** X/LinkedIn/Instagram, tag @SarvamAI + @SarvamForDevs,
  #SarvamYearEndHackathon, add each post via official form (registered email).
  No private family photos/voice in posts without consent.
- [ ] **Leaderboard update form** with registered Luma email (leaderboard 10%, judges 90%).
  This form is NOT the final submission.
- [ ] **Product feedback form** once (+10 points) — note real rough edges while building.
- [ ] **Submit night of 29 Dec** (safe side of Dec 30 close), one track selected.
- Credits watch: 1,000 Indus credits at last check, hackathon allocation not yet landed
  (24 Dec ~4:30 PM). Short recordings, cache Bulbul audio, don't burn credits testing.
- Unverified: full FAQ + final submission format not on fetched official page;
  announced on Discord. Re-check after joining.

## Build shape
- Tonight (24 Dec): lock concept + name, join Discord, copy API key safe. No code yet.
- 25 Dec (after midnight): public repo, test Saaras + Bulbul, ugly v1 end-to-end
  (record → transcript → story card), first post + leaderboard update.
- 26–27 Dec: family wall + photo archive + reply loop; use with family; daily commit + post.
- 28 Dec: polish elder UI (big, loud, simple), README, demo script, feedback form.
- 29 Dec: record demo, final post, submit well before midnight.

## Open decisions for Vamshi
- Name: Mana Katha / Mana Illu / Ghar ki Awaaz?
- Demo elder: Amma willing to record? Language pair Telugu ↔ English or Hindi?
- Solo or team?
- Which family photos are okay to use in the demo (consent)?

## Cross-check: viability, competitors, differentiation (24 Dec 2026)
Note: direct Reddit threads could not be pulled (site:reddit.com returned nothing);
evidence from web guides/reporting, competitor pages, India ageing research, social search.
Some 2026 comparison sites look SEO-generated — directional only.

Problem is real on 4 axes: elders find typing hard / low smartphone confidence in India;
family WhatsApp groups = forwards, noise, photos buried/compressed/lost; regret over
not preserving elders' voice ("the way they said my name") and photo context lost in a
generation; generational language gap (kids understand Telugu, reply in English;
forcing elders into English drains storytelling).

WARNING — category already exists in India: Alfaaz (WhatsApp voice-note interviewer,
8 Indian languages incl. Telugu, original voice, replies back, archive/book),
Dadi–Naani ki Kahaani (free, one big record button, Indian languages, transcription +
translation, private family circle), Brewlett (quiet family story vault, anti-social).
Global: StoryWorth/Remento/Storii (one storyteller -> book, English/Spanish mostly),
GrandPad (senior tablet + family admin preloads — proves zero-setup-for-elder pattern),
FamilyAlbum (photo feed), HereAfter AI (shut down 2026, recordings stranded — trust lesson).

Differentiation is the COMBINATION, pitch it in first 30 seconds:
(a) home of faces — whole family present, not one elder storyteller;
(b) photo-prompted narration on a shared photo archive;
(c) two-way voice letters with translation spoken back;
(d) visit-don't-scroll place, not weekly-prompt/book pipeline, not a feed.
Never lead with "preserve stories before it's too late" alone — that's Alfaaz/Dadi territory.
Line: "a place, not a feed / not a book."

Judge pokes + answers:
1. "WhatsApp / Alfaaz exists" -> demo full loop (faces -> photo -> Telugu narration ->
   story card -> reply spoken back -> call-for-real button); acknowledge competitors honestly.
2. "Elders won't adopt" -> zero elder setup, young imports once; demo Amma tapping live.
3. "Family won't record / dies in a week" -> not a habit product, no streaks to break;
   photo prompts remove awkwardness; show 3-4 real stories from hackathon week.
Privacy pre-empt: private space, consent, original voice, no cloning, export/delete,
no family data in public repo (HereAfter shutdown lesson).

India pitch: joint-family emotion, nuclear-family reality. 14cr+ aged 60+, migration
for work, elderly-only households ~7.7% (up to ~16% in AP), family group becomes
forwards, mother tongue doesn't transfer. Mana Illu = joint-family courtyard rebuilt
as a quiet digital home, in the language of home — exactly Sarvam's stack.

## Usefulness audit — no API for points (Vamshi, 24 Dec 2026)
Rule: every Sarvam product must earn its place. If removing it hurts no real family
member, it is decoration and gets cut, points or not. Hackathon requires only ONE
Sarvam product; we use more only where the problem demands it.

The irreducible problem (what WhatsApp + Google Photos + recorder cannot do together):
an elder who cannot type/read English/find the right chat wants to (1) say something
to a specific person without fear of the wrong group, (2) explain an old photo only
they understand, (3) understand a reply sent in a language/script they cannot read.
Each existing tool solves one piece with typing, searching or English. We remove steps.
Honest limit: if an elder is already fluent on WhatsApp and everyone shares one
language, this product adds little for them. Target = elders who are not, and
families with a real language/script gap. Do not pretend otherwise in the pitch.

API-by-API verdict:
- **Saaras (STT) — KEEP, core.** Transcript makes voice findable/readable later
  (search archive, read in noise, hearing accessibility, young who follow spoken
  Telugu poorly). Without it the archive is unsearchable audio files.
- **Bulbul (TTS) — KEEP, core accessibility.** Elder receives prompts and replies
  spoken in their language; no reading needed. Used only where the person cannot/
  should not have to read — not narrating every screen for show.
- **Mayura (translation) — KEEP ONLY CONDITIONALLY.** Translation runs only when
  sender and receiver languages actually differ (per-person language setting).
  Same language = no translation call, original words untouched. If Vamshi's demo
  family has no real language gap, translation is demo decoration — then cut it
  from the demo flow and say so. Never translate just to show the API.
- **Sarvam LLM — WEAKEST, narrow it or cut.** "AI summary/title of Amma's story"
  is garnish and risks rewriting her words. Only genuine job: extract people/
  places/topics from a narration so memories can be found later ("Amma's village
  story") as the archive grows, and suggest one follow-up question. Original voice
  + full transcript always primary; LLM output is labels, never a replacement.
  If tagging/search is not in the demo, cut the LLM rather than fake a use.
- No chatbot companion, no emotion detection, no AI-generated family content.
  AI never speaks *as* a family member. It only carries their real words across
  language and script.

Validation before building (tonight, 10 minutes with Amma — observation, not survey):
1. Can she send a WhatsApp voice note to one specific person, unaided? Where does she get stuck?
2. Can she read a message in English/Hindi? What does she do when she cannot?
3. Show 3 old family photos: does she naturally start telling the story?
Kill/pivot criteria: if she does 1–2 easily and shows no interest in 3, this product
is not for her — pivot the demo user (Appa? another elder?) or the concept.
Success test during hackathon: elder taps face/photo and talks unaided, and opens
it a second time without being asked. That, not API count, is the proof of usefulness.

## Validation update (Vamshi, 24 Dec 2026): Amma uses WhatsApp voice notes fine
Consequence: do NOT pitch "easier talking than WhatsApp for Amma" — false for the
demo user. Voice letters to a specific person are demoted from core to secondary.
Repositioned core = **talking family album / memory home**: WhatsApp voice notes get
buried, compressed, lost on phone change, and are not attached to photos or people;
family photos are scattered with no story/context. Mana Illu is where faces, photos
and their voices live together permanently, findable by person/photo, visited to
remember — and a visit can end in a real call (Call Family More).
Still to validate: does Amma look at old photos / tell stories from them? Where do
family photos live now and are they scattered? Appa's phone fluency? Any real
language/script gap in the family (who cannot read/understand what)?
If photos/stories also don't move her, pivot demo user or concept before building.

## Validation answered (Vamshi, 24 Dec 2026) — riskiest assumption #1 largely cleared
- Amma loves watching old AND new family photos. Photo-first home matches an
  existing behaviour, not a new habit we must teach.
- Real generational language + CULTURAL gap: younger generation does not speak
  proper Telugu and does not know traditional Telugu things; Amma constantly
  translates for them, and still there is a gap — they do not understand everything.
  It is cultural (words, customs, context), not only vocabulary.
Consequences — every API now earns its place on a real family need:
- Saaras: Amma's Telugu narration -> transcript (findable, readable).
- Mayura: Telugu -> simple Hindi/English the young generation actually understands.
  Translation is no longer conditional decoration; the gap is confirmed.
- Sarvam LLM: genuine job upgraded from tagging to CULTURAL GLOSS — spot traditional
  words/customs/idioms in Amma's narration and explain each in plain words
  (original Telugu word kept, meaning + why it matters), so the young generation
  learns the culture, not just the sentence. Never rewrite her story.
- Bulbul: young reply spoken back in proper Telugu, so Amma stops being the
  family's full-time translator. Burden shifts from mother to app.
Core workflow: Amma watches a family photo -> tells its story in her Telugu ->
young side hears her voice + reads translation + cultural notes -> understands fully,
maybe first time -> replies by voice -> spoken to Amma in Telugu -> call for real.
Measurable: young listener can retell the story and explain the traditional terms
in it; Amma does not need to repeat/translate; >=3 real photo stories in hackathon week.
Pitch line: "Amma already translates our own culture for us. Mana Illu takes that
burden off her — and keeps her voice with the photos she loves."

## Product, not personal (Vamshi, 24 Dec 2026)
"They said build a product, not a personal product. I don't need one for my Telugu
mom — I want one for all the families that are like me, all the moms that are like mine."
Amma = first user and demo proof. Product = every family with a generational
language/cultural gap: Gujarati mom in Surat with Hindi-speaking kids, Tamil paati
with English-speaking grandkids in Bengaluru/Toronto, Punjabi dadi, Bengali thakuma,
Marathi aaji... Same shape everywhere: elder holds language + culture + photo stories;
young generation half-understands; mother/elder translates until she cannot.

What this changes in the build:
- NO hardcoding: not Telugu, not Amma, not Vamshi's family, not his photos.
  Any family creates its own private home: add members (face, name, relation label
  in their own words — Amma/Appa/Dadi/Nani/Aaji/Paati), set each person's language,
  import photos. Young member sets up once; elder only taps and talks.
- Language pair is per-person configuration across Sarvam-supported languages.
  Cultural gloss adapts to whatever tradition the narration contains; explain from
  context, never stereotype a region/religion, keep original word primary.
- Multi-family by design: private space per family, invite-only, consent per member,
  export/delete. Demo family data stays private; public repo gets placeholder data.
- Hackathon scope stays one core workflow (photo -> elder narration -> translation +
  cultural gloss -> reply spoken back -> call for real), but prove generality in demo:
  create a second empty family home live / switch language pair, so judges see a
  product any family can start in minutes, with Vamshi's family as the living example.
- Name: "Mana Illu" (our home, Telugu) can stay as founder-story brand with an
  English tagline, or pick a pan-India name. Decide before repo/post #1. Name must
  not make a Gujarati/Tamil family feel it is not for them.
- Success metrics at product level: family completes setup, elder records first
  story unaided, young listener understands/retells, family returns for a second
  photo without notifications. Not downloads, not screen time.
Pitch: "Built for my Amma. Made for every mother who translates her own culture
for her children — in every language of India."
