# Mana Illu — research before starting

**Date of research:** 24 Dec 2026 (evening IST, before 25 Dec 12:00 AM kickoff)
**Rule followed:** problem first, tech stack last. No project code written. No signups, payments, posts, or contact. No personal/family data used.
**Concept:** quiet digital family home / talking family album — faces + photos imported once by a young member; elder taps a face/photo and talks by voice in Telugu; story lives permanently on that photo/person with a findable transcript; visit to remember, then close; "call them for real" button. Track: Call Family More.
**Known constraint:** Amma uses WhatsApp voice notes fine → "easier talking than WhatsApp" is FALSE for the demo user. Core = memory preservation + photo context.
**Evidence key:** *Found* = stated in a source. *Inference* = our reading. *Unverified* = not confirmed in a primary source. Every finding ends with what it means for this project.

---

## 1. Problem — who experiences it, how often?

**Short answer (inference from findings below):** Three people in one family: (1) the elder, often living alone/with spouse after children migrate, who alone knows who is in the photo; (2) the young adult archivist who discovers too late nobody recorded the explanation; (3) the next generation, especially diaspora grandchildren, who cannot get the story from a photo or a buried WhatsApp thread. Frequency is **episodic, then irreversible** — wedding photo dump, festival, phone change, death — not daily. That supports a quiet place visited to remember, not a notification stream.

**Source-type honesty:** Reddit — three `site:reddit.com` queries returned no results in this search tool; no citable Reddit evidence retrieved (does not prove none exists). GitHub — relevant Immich issues found. Job listings — no genuine elder-tech/family-memory listing; one Indic voice-AI listing as weak signal only. Several WhatsApp/photo sources are vendor pages selling alternatives; marked as such, numbers not treated as verified.

1. **Left-behind elders miss togetherness.** *Found:* IJERPH/PMC qualitative study, 18 Nov 2025 — 20 adults 65+ in Kerala living alone/with spouse after children out-migrated; distance → anxiety, loneliness, missing family togetherness; cites 36–43% of older adults as empty nesters. https://pmc.ncbi.nlm.nih.gov/articles/PMC12652767/
   *Means:* elder is not a data source; visiting faces/photos must feel like remembering/company, with a real-call escape hatch, not a task queue.
2. **India's elder population is huge and growing.** *Found (secondary summary, verify primary before pitching numbers):* 149M aged 60+ in 2022 (10.5%), projected 347M (20.8%) by 2050; LASI: 8.6% of older women, 2.5% of older men live alone. https://eternalimpactfoundation.org/csr/insights/india-ageing-decades
   *Means:* storyteller generation is large now; capture window is this decade.
3. **Loneliness predicts distress in empty-nest parents.** *Found:* BMC Research Notes, 18 Sep 2026 — 64 Indian empty-nest parents of emigrated children; loneliness explained 55% of distress variance. https://link.springer.com/article/10.1186/s13104-026-08030-y
   *Means:* do NOT pitch "fixes loneliness." Pitch the narrow honest thing: calm family place + call-for-real.
4. **Regret over not recording voices is mainstream.** *Found (US data, vendor summary of YouGov, 31 May–1 Jun 2022, n=6,090):* only 33% ever recorded a close conversation to preserve it; 47% regret not recording someone now dead; among those who had recorded, regret 77%. https://getlifescribeapp.com/blog/wished-they-had-recorded-more
   *Means:* design for many small voice stories on faces/photos, not one formal life-history interview. Do not present as Indian data.
5. **Family-history desire vs already-lost knowledge.** *Found (vendor aggregation, unverified):* Ancestry survey cited — 78% of Americans want more family history, half can name ≤1 great-grandparent; oral detail thins in 2–3 generations. https://memoracy.com/posts/family-history-statistics
   *Means:* young member's motivation is real but starts late; import must prompt the elder while they can still identify faces.
6. **Unlabelled photos become strangers.** *Found (guide/SEO, undated):* scarce resource is the few people who can say who is in the photo; sorting first yields "a tidy box of unlabeled strangers" — interview first, label, then sort. https://www.telljoan.com/journal/how-to-organize-old-family-photos
   *Means:* core workflow in one line: tap face/photo → elder talks → story stays attached. Organisation is secondary to identification.
7. **WhatsApp groups bury photos; people mute.** *Found (vendor page):* March photo "impossible to find in June"; notification floods → muting → missing what mattered; late joiners see no history. https://memolys.com/en/blog/family-whatsapp-group-alternative
   *Means:* don't compete with WhatsApp for chat; Mana Illu only takes what must last and be findable by person.
8. **Indian WhatsApp photo loss pattern.** *Found (vendor comparison, Jun 2026, numbers unverified):* grandmother's Diwali photo buried under forwards, no organisation by person/event, lost on phone switch/chat clear. https://www.memorias.in/guides/private-photo-sharing-vs-whatsapp
   *Means:* demo story should be recognisably Indian (reception/festival photos) without repeating vendor stats as facts.
9. **Old WhatsApp media can become un-downloadable thumbnails.** *Found (vendor help page):* WhatsApp holds media for delivery, not archive; sender changed phone/cleared storage → re-download fails, blurry thumbnail remains; originals scattered across relatives' phones. https://www.kunbaa.com/help/do-whatsapp-photos-expire
   *Means:* "unfindable and lost feel the same" is the problem statement; import-once into one home answers scattered-phones failure.
10. **WhatsApp strips photo metadata.** *Found (engineering reference, updated 11 Dec 2026):* standard photo path recompresses and strips EXIF/GPS/C2PA; document mode preserves originals. https://exifzero.com/guides/social-media-metadata-stripping/
    *Means:* even surviving photos lose when/where; capture context by voice, don't assume metadata saves it.
11. **Telugu is a major diaspora language.** *Found:* Pew fact sheet (ACS 2021–23) — Indian Americans 5+: 28% English-only at home; Hindi 18%, Telugu 11%, Gujarati 10%; English proficiency 96% US-born vs 79% immigrants. https://www.pewresearch.org/social-trends/fact-sheet/asian-americans-indians-in-the-u-s/
    *Means:* Telugu-first demo is not parochial; transcript/translation matters for the later grandchild listener.
12. **Heritage language collapses by generation 3.** *Found (magazine feature citing Pew):* only 14% of US-born Asians converse well in ancestral language; "in one generation, you can lose the language." https://khabar.com/coverstory/when-the-mother-tongue-is-lost/
    *Means:* elder speaks natural Telugu; bridging burden falls on transcript/translation, not on Amma switching to English.
13. **Language shift starts parent→child.** *Found:* Int. J. Culture & History, 21 Oct 2025 — 176 first-gen Indian migrants in Sydney; ~50% use English with children. https://www.macrothink.org/journal/index.php/ijch/article/download/23165/17823
    *Means:* preserving elder's own voice in her language preserves what translation alone flattens.
14. **GitHub: face-naming duplicated per account.** *Found:* immich #30579, 5 Aug 2026 — face recognition not shared; each family user re-names same people; favourites/albums fragment. https://github.com/immich-app/immich/issues/30579
    *Means:* even good photo tools treat people as per-account metadata; our differentiator is one shared home where named face + story is common property.
15. **GitHub: relatives know context, only owner can edit.** *Found:* immich discussion #1633 — ~40k scanned family slides, ~20 relatives know who/when/where, only asset owner can edit metadata/assign faces: "in practice I am the only one editing 40k photos." https://github.com/immich-app/immich/discussions/1633
    *Means:* exact bottleneck to remove — young imports once, elder/relatives add context by tapping and talking, never as editors/admins.
16. **Job listings: weak signal only.** *Found:* Adzuna, 18 Dec 2026 — Eloelo hiring Applied AI Engineer, Voice & TTS (Hinglish/Hindi/Tamil/Telugu/Bengali/Punjabi/Gujarati/Odia companions). Entertainment AI, not elder-memory. https://www.adzuna.in/details/6009975299
    *Means:* Indic voice is a live product surface; do NOT claim listings validate this problem.
17. **Social sentiment (weak, directional).** *Found:* social search 24 Dec 2026 surfaced high-engagement grandparent-story/ritual posts (e.g. weekly dim-sum with 92-year-old grandfather, 49k likes, 24 Nov 2026 https://www.instagram.com/reel/DgI-oeAyfXS/; Remento family demo, 28 Nov 2026 https://www.facebook.com/reel/3361925307326075/).
    *Means:* emotional resonance is real on social, but this is sentiment, not demand evidence. Pitch must rest on findings 1–15.

**Safe pitch claims:** elder loneliness/missing togetherness in migrant households; large growing 60+ population; voice-recording regret (US data, labelled); photo context depends on shrinking identifiers; WhatsApp is a poor archive; heritage language weakens across generations; family photo tools create single-editor bottleneck.
**Hypotheses (label as ours):** families will visit occasionally; face-tap is lower-friction prompt than abstract questions; buyer/user split (young sets up, elder tells, grandchild listens).
**Do not claim:** Reddit validation; Indian prevalence of 47% regret; job-listing demand proof.

---

## 2. Existing solutions — what already solves it?

Method: public pages opened/searched 24 Dec 2026; no accounts created. *Found* = on product's public page; absence claims = "not on public pages," unverified inside product.

**Headline:** "Elder tells stories in Telugu, transcribed, kept in a quiet family archive" is already occupied by ≥3 products, one WhatsApp-native. Mana Illu is NOT differentiated by voice, Telugu, transcription, or "not a feed." Only defensible gap: **photo/face-anchored storytelling** — story elicited by, and permanently living on, a specific photo/person the elder taps.

### Alfaaz — closest, most dangerous competitor
Links: https://alfaaz.me · https://alfaaz.me/languages · https://alfaaz.me/pricing (pricing reviewed 22 Oct 2026)
- *Found, step by step:* young member signs up on web, adds elder's WhatsApp number + language, sends intro link → elder receives spoken question as WhatsApp voice note (no app/account/typing) → replies by voice note; prompts ~every 4 days, follow-up from previous answer → family gets story same day, children's replies relayed back as voice notes → original audio + transcript organised into summaries/chapters/people/places; printed letters; top plan printed hardcover (English + elder script, QR plays voice) + audiobook.
- *Found:* setup burden on young member; elder near-zero if WhatsApp-fluent. Own study: 144 conversations, 1,347 elder replies, 93% voice notes.
- *Found pricing:* 21 days from elder's first reply free, no card; then one-time $61/4 months (2 invitees) or $171 up to a year (10 invitees); second parent +$40/+$110; archive readable after term, new conversations stop.
- *Found languages:* Hindi/Hinglish, Marathi, Telugu, Bengali, Tamil, Gujarati, Punjabi, Indian English; one primary language per elder.
- *Missing vs Mana Illu (public pages):* no family photo/face import, no tap-a-face/photo start, no story attached to a specific photo/person. Organising unit = interview question → memoir/book. System-initiated cadence vs elder-initiated visit. No call-for-real button mentioned.
- *Means:* never pitch "WhatsApp voice notes in Telugu + transcript + archive" — Alfaaz owns that sentence with data. Start visibly from a face/photo. Price anchor signals paid NRI-distance product; free local same-home framing is a different buyer.

### Dadi–Naani ki Kahaani — free record-button vault
Links: https://www.dadi-naanikikahaani.com/ · https://apps.apple.com/in/app/dadi-naani-ki-kahaani/id6767931310
- *Found:* install free Android/iPhone app, create family circle → press one big record button, elder talks (site says many families record on their own phone during visit/video call) → transcription, suggested title, people/place/festival tags, translation for grandchildren → invite by code or WhatsApp link, listen in browser no install/signup → searchable private "Memory Vault."
- *Found:* burden on phone-holder; elder just talks but someone initiates/is present; independent elder use unverified. Pricing: "free" only claim; paid tiers/limits unverified. Languages claimed: Hindi, Hinglish, Tamil, Bengali, Gujarati, Marathi, Telugu (App Store text narrower; in-app Telugu unverified).
- *Missing:* no photo/face import, tap-a-face entry, or story-on-photo; entry is blank record button + suggested questions. No call button.
- *Means:* "one big button, no typing, Telugu, transcript, private circle" already shipped free. Simplicity claims alone cannot win; the photo must do the prompting.

### Brewlett — closest positioning clone-risk
Links: https://www.brewlett.com/ · https://www.brewlett.com/pricing · https://www.brewlett.com/faq (FAQ updated 3 Aug 2026)
- *Found:* young member creates account (Google/Apple/email), adds storyteller + language → record beside elder (web/iPhone, elder only talks) → transcript in native script, optional English translation, titles/tags/biography, audio never overwritten → invite family by email (own sign-in each), browse by storyteller/theme, export audio/transcripts/PDF, optional ebook/book.
- *Found pricing (India):* 7-day trial (1 storyteller, 3×15min, no card); Memorybook ₹899/yr; Heirloom ₹1,999/yr; Founders Vault ₹29,999 one-time lifetime (closes 31 Jan 2027); ebook ₹199. Auto-renew paid plans.
- *Found languages:* 56+ claimed incl. Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu, Assamese, English; native-script transcript.
- *Missing:* no family photo/face home screen, tap-photo-to-tell, or story bound to photo/person (avatar photos only). No WhatsApp elder channel; every member signs in. No call button.
- *Means:* Brewlett already says "a vault, not a feed… a quiet place… built like a journal, not a network." Lead with mechanic (face/photo → voice → story lives on that photo), never mood/quiet branding.

### FamilyAlbum — photo incumbent, elder-silent
Links: https://blog.family-album.com/blog/the-best-family-photo-sharing-apps-in-2026-free-and-private-options-compared/ (26 Jul 2026) · https://apps.apple.com/in/app/familyalbum-share-baby-photos/id935672069
- *Found:* invite-only album (baby/kid photos), unlimited free storage, month organisation, auto recaps; relatives by role view/comment/react in app or limited browser version (separate account, invitation email); Premium adds longer video, computer upload, per-photo visibility; one payer covers album, grandparents never pay. India Premium ₹90–₹6,900 tiers (periods partly unverified). Interface languages: no Telugu, no Hindi.
- *Missing:* chronological child-growth timeline; no voice story, no elder narration on photo, no Telugu transcript/search; typed comments; elder is viewer, not storyteller.
- *Means:* proves families use private grandparent-friendly albums and that album alone leaves photo's story untold. Borrow "invite once, elder just opens"; flip who speaks.

### Incumbent combo: WhatsApp + Google Photos
- *Found:* WhatsApp = elder's existing habit (voice notes/calls/groups/photos, zero learning; demo Amma fluent). Google Photos = backup, shared albums, face/keyword search (https://support.google.com/photos/answer/6128838).
- *Found friction left:* (1) WhatsApp voice-note transcripts don't include Indian languages per Oct–Dec 2026 secondary sources (Android: English/Portuguese/Spanish/Russian) — primary WhatsApp help page not opened, treat as corroborated secondary, unverified primary. https://matelda.app/blog/whatsapp-transcript-languages/ (9 Dec 2026). (2) Spoken content inside voice notes isn't searchable by word/name/place. https://zap2doc.com/blog/search-whatsapp-voice-messages/ (27 Oct 2026). (3) Photo and its explaining voice note live in different apps, unattached. (4) Google face labels don't travel: "Face groups aren't shared when you share photos." (5) Both default to feed/timeline recency, neither prompts elder with a familiar face in a quiet visit.
- *Means:* don't claim incumbents "can't do family memories" — together they do most of it free. Honest pitch: they split photo from story and make Telugu voice unfindable; Mana Illu joins those halves in one tap.

### The ONE specific gap (inference grounded in absences above)
**Photo/face-anchored, elder-initiated memory capture:** young imports faces/photos once → elder taps familiar face/photo (no question to answer, no blank button, no topic to invent) → talks Telugu → story in original voice + findable transcript lives permanently on that photo/person → family opens same face/photo later and hears it; call-for-real beside it. Alfaaz is question-led, Dadi/Brewlett record-button-led, FamilyAlbum photo-led but elder-silent/non-Telugu, WhatsApp+Photos keep photo/voice apart and Telugu unsearchable.
*Means:* demo must show full loop on ONE real photo under a minute: tap face → Telugu voice → transcript attached to photo → reopen/find by person/word → call button. Missing leg = collapses into competitor territory.

**Clone risk: high on category, low only on mechanic.** Residual: competitors could add photo prompts later; claim is "none publicly does this today," not uncopyable. Elder-side platform friction vs Alfaaz (no install) must be answered head-on: elder should need no new account/password; young sets up, elder opens one link/home-screen icon.

---

## 3. Scope — one user, one workflow, one measurable result

**Primary user (precise, given Amma-WhatsApp fact):** the young adult family archivist (Vamshi-like: 18–35, phone-fluent, holds scattered family photos, fears losing elders' context) who sets up the home; **primary storyteller** is their elder parent (Telugu-speaking, WhatsApp-voice-note fluent, will not type or learn a complex app); **primary listener** is family who later opens a face/photo to remember. If forced to one user for MVP decisions: the elder storyteller's tap-and-talk experience wins every tradeoff, because without her voice there is no archive; setup richness serves the archivist only insofar as it removes elder burden.

**One core workflow:** Young imports 5–10 faces/photos once → elder opens home, taps one familiar photo → hears one spoken Telugu prompt → records ≤60s story → original voice + Telugu transcript attach permanently to that photo/person → anyone in family later taps same photo, hears her voice, reads/finds transcript → optional call-for-real. Everything else is support.

**Measurable result (hackathon):**
- Elder completes tap-photo → record → saved story **unaided** (no typing, no help) in ≤3 taps and ≤2 minutes, observed live.
- Story is **findable in ≤10 seconds** later by tapping the person/photo or searching one spoken word from transcript.
- Stretch proof: elder opens it a **second time unprompted** during hackathon week, or family records ≥3 real stories on ≥3 photos.
- Failure signal: elder needs repeated help, refuses/awkward with photos, or family records zero stories without Vamshi staging each one → pivot demo user/concept, don't add features.

**Must-have:** face/photo home (big, high-contrast); young-side import of faces/photos/names/relations/language; tap photo → spoken prompt → record (≤60s, chunked); original audio preserved; Saaras Telugu transcript attached to photo/person; playback of original voice; find by person/photo + transcript word search; call-for-real button (tel: link); private-by-default, consent before demo use; export/delete story (young side); API key server-side only.
**Nice-to-have:** Mayura translation only where a named family member has a real language gap; reply voice note spoken back via Bulbul; LLM people/place/topic tags if search demo needs it; slow/repeat playback; share one story link with consent; festival/birthday visit entry.
**Explicitly cut:** feed, notifications, streaks, daily prompts, likes/comments, typed chat, live calls in-app, public profiles, voice cloning, AI companion/chatbot, emotion detection, AI summaries replacing elder's words, complex auth for elder, importing entire photo library, book printing, payments.

---

## 4. Feasibility — official Sarvam docs only

Checked 24 Dec 2026, docs.sarvam.ai + Sarvam legal pages linked from docs. No API calls made. Unstated = unverified.
**Bottom line:** Telugu te-IN, Hindi hi-IN, English en-IN, Gujarati gu-IN supported by Saaras, Bulbul, Mayura, Sarvam-105B. Feasible pay-as-you-go, no paid plan. Two constraints: 60s story does not fit one REST STT call (30s cap); never put API key in browser, and opt out of training use before recording elders (legal pages conflict).

### Saaras STT (core)
- *Found:* `saaras:v4` current/default; v3 legacy. Modes transcribe (native script), translate (speech→English), verbatim, translit, codemix; auto-detect via language_code="unknown"; keyterms ≤50×64 chars (v4). https://docs.sarvam.ai/api/getting-started/models (updated 23 Dec 2026); https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/rest-api
  *Means:* pin saaras:v4, mode=transcribe, language_code=te-IN; keep Telugu transcript first, translate second only on gap. Don't use speech-translate mode as archive (loses Telugu original text).
- *Found:* 23 languages; matrix confirms te/hi/en/gu for STT/Realtime/TTS/Mayura. https://docs.sarvam.ai/api/getting-started/supported-languages (22 Dec 2026)
  *Means:* no language gap in our set.
- *Found limits/formats:* REST POST /speech-to-text multipart **max 30s/request**; Batch max 2h/file, 20 files/job, diarization ≤20 speakers, async poll; Realtime WebSocket raw PCM only. REST/Batch auto-detect WAV/MP3/AAC/FLAC/OGG-Opus/M4A/MP4/AIFF/AMR/WMA/WebM/raw PCM; 16kHz recommended. Output transcript, language_code, optional timestamps. https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/overview ; https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/batch-api
  *Means:* prompt in ≤30s chapters (REST, synchronous, simplest) or 60s via Batch (latency unverified). Realtime PCM unnecessary v1. Unverified: max MB, silence billing.
- *Found pricing:* ₹0.49/min pay-as-you-go all transports, billed per second; diarization batch ₹0.59/min. https://docs.sarvam.ai/api/getting-started/pricing (23 Dec 2026)
  *Means:* 2×30s chunks cost same as 60s; skip diarization (single narrator).

### Bulbul TTS (core)
- *Found:* `bulbul:v4-flash` latest/recommended, 200+ persona voices, cheaper; `bulbul:v3` API default, 37 named speakers. Speaker IDs not interchangeable across models (wrong pairing → 400); v4 default is English-Hindi ads persona, not Telugu elder voice. https://docs.sarvam.ai/api/api-guides-tutorials/models/bulbul (23 Dec 2026)
  *Means:* pin model+speaker, test Telugu persona explicitly (specific Telugu persona ID unverified in docs text); v3 named speaker is lower-risk demo fallback.
- *Found:* 11 languages incl. te/hi/en/gu; 2,500 chars/REST request; base64 audios[]; wav/mp3/aac/flac/opus etc.; pace 0.5–2.0, pitch, loudness; no SSML; native script input (romanised degrades). https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/rest-api
  *Means:* ~300-char prompt fits one call; pace slightly <1.0 for elders; feed Telugu script from Saaras transcript.
- *Found pricing:* v4 Flash ₹2.00/1,000 chars; v3 ₹3.00/1,000. https://docs.sarvam.ai/api/getting-started/pricing
  *Means:* choose on voice quality, not price. Billable-char counting (spaces/punctuation) unverified.

### Mayura translation (only on real language gap)
- *Found:* `mayura:v1` default POST /translate; 11 languages incl. te/hi/en/gu; auto source detect; formal/modern-colloquial/classic-colloquial/code-mixed; Indic→Indic direct listed. https://docs.sarvam.ai/api/api-guides-tutorials/models/mayura (22 Dec 2026); https://docs.sarvam.ai/api/api-guides-tutorials/text-processing/translation
  *Means:* te→en/hi/gu in scope without English pivot (pair quality unverified, test before demo); modern-colloquial for family speech.
- *Found limit/pricing:* 1,000 chars/request (sarvam-translate:v1: 2,000, formal); ₹2.00/1,000 chars. https://docs.sarvam.ai/api/api-guides-tutorials/text-processing/overview ; https://docs.sarvam.ai/api/getting-started/pricing
  *Means:* ~800-char transcript = one call; longer needs sentence chunker. Translation is largest loop cost — only on real gap.

### Sarvam LLM (tagging only, or cut)
- *Found:* `sarvam-105b` 128K context, reasoning default low; `sarvam-105b-conversations` 32K, reasoning off; 11 languages incl. te/hi/en/gu; OpenAI-compatible POST /v2/chat/completions; set max_tokens explicitly (reasoning tokens bill as output, can eat small cap). https://docs.sarvam.ai/api/token-factory/models/sarvam-105b (22 Dec 2026)
  *Means:* tagging via conversations model or reasoning off, small max_tokens, structured output; fallback manual chips. Cuttable.
- *Found pricing:* ₹10 input / ₹0.25 cached / ₹25 output per 1M tokens, introductory through end of 2026. https://docs.sarvam.ai/api/getting-started/pricing
  *Means:* covers hackathon window; post-2026 price unverified, don't hard-code pitch claims.

### Auth, SDKs, rate limits, browser mic, hardware
- *Found auth:* header `api-subscription-key` every endpoint (Bearer also accepted on our four); key shown once, irretrievable; "never expose in public repositories or client-side code"; bad key → 403; one key/balance all models. https://docs.sarvam.ai/api-reference/authentication (22 Dec 2026); https://docs.sarvam.ai/api/getting-started/quickstart
  *Means:* tiny backend proxy holding SARVAM_API_KEY mandatory for public demo. Ignore Sarvam FAQ browser example that puts key in client JS — contradicts its auth guidance.
- *Found SDKs:* official sarvamai Python 3.9+ and JS/TS Node 18+ only first-class; retries/backoff 429/5xx. https://docs.sarvam.ai/api/getting-started/sdks
  *Means:* Node backend + JS SDK or plain REST; no exotic dependency. (Stack choice still after research; this is constraint, not decision.)
- *Found rate limits (pay-as-you-go/account):* STT REST/Realtime 150/min, Batch 20/min (poll ≥3s), TTS 150/min, Translate 60/min, LLM 60/min; over → 429, empty credits → 402; no rate-limit headers. https://docs.sarvam.ai/api/getting-started/rate-limits (23 Dec 2026)
  *Means:* demo won't hit limits; respect Batch polling only.
- *Found browser pattern:* getUserMedia + MediaRecorder audio/webm;codecs=opus upload recording.webm multipart model=saaras:v4; WebM accepted. https://docs.sarvam.ai/api/speech-to-text/faq (23 Dec 2026)
  *Means:* no transcoding Chrome/Android. *Inference:* getUserMedia needs HTTPS/localhost; iOS Safari codec may be MP4/AAC (accepted) — test on actual demo phone. Hardware: any modern smartphone mic; quiet room matters more than device.

### Licensing / terms / data
- *Found:* ₹100 free credits every verified user, never expire, all APIs; exhausted → 402. Exported Bulbul audio usable in shipped/sold products on own account, free credits count; output rights assigned/perpetual for exported output (page names Bulbul v3; v4 Flash by name unverified). https://docs.sarvam.ai/api/getting-started/pricing ; https://docs.sarvam.ai/api/getting-started/commercial-licensing (22 Dec 2026)
  *Means:* demo and later paid release licensed on free credits; generate on team account.
- *Found conflict — training/retention:* EULA (22 May 2026): no training without explicit opt-in https://www.sarvam.ai/eula. Privacy Policy (29 Jul 2026) default opt-in: content used to train/improve unless opt out in account settings; content retention user-configurable default 30 days after last access; logs 1 year; US/EU processing disclosed https://www.sarvam.ai/privacy-policy. Terms v2.0 §17.4–17.5: input IP retained, output assigned, must hold consents, don't pass AI output as human https://www.sarvam.ai/terms-of-service.
  *Means:* never claim zero-retention/never-trained. Opt out in settings before recording anyone, get elder consent to record+process, label Bulbul voice AI-generated, keep family archive copy outside Sarvam. Zero-retention only on request/enterprise, unverified pay-as-you-go.
- *Found:* no impersonation/deepfakes without consent; no training competing models on output; keys confidential; under-18 parental consent.
  *Means:* preset Bulbul voices only; no cloning Amma.

### Cost of one demo story loop (pay-as-you-go, ex-GST)
Assumptions: 60s narration, ~800-char transcript, ~300-char Bulbul prompt/reply, LLM 800 in/200 out tokens, Bulbul v4 Flash.
| Step | Arithmetic | Cost |
|---|---|---|
| Saaras 60s | 1 × ₹0.49 | ₹0.490 |
| Mayura te→en 800 chars | 0.8 × ₹2.00 | ₹1.600 |
| Bulbul v4 Flash 300 chars | 0.3 × ₹2.00 | ₹0.600 |
| LLM tagging ~1k tokens | (800×10+200×25)/1e6 | ₹0.013 |
| **Total** | | **≈₹2.70 ex-GST** |
Variants: Bulbul v3 → ≈₹3.00. No translation → ≈₹1.10. Translation ≈59% of cost, LLM <1% — cutting LLM saves nothing, cutting needless translation saves most. ₹100 free credits ≈37 full loops; 100 loops ≈₹270 ex-GST. GST on top-ups unverified. Vamshi's balance was 1,000 credits at last check (unit-to-rupee mapping for his Indus balance unverified here — verify in dashboard before assuming loop count).
*Means:* credits are not the constraint if recordings stay short and translation conditional; cache Bulbul prompts.

### Tiny throwaway prototype (design only — build after midnight kickoff)
Riskiest assumption: elder taps a familiar photo and talks naturally, unaided, and transcript is good enough to find/read later.
Prototype (throwaway, 2–3 hours max): one static page, 3 seeded photos/faces (placeholder/consented), tap photo → play pre-generated Bulbul Telugu prompt (cached) → record ≤30s chapters → backend proxy → Saaras te-IN transcript → show transcript attached to photo + play original audio → search box finds story by one transcript word. No accounts, no translation, no LLM, no polish. Pass: Amma (or demo elder) completes unaided ≤3 taps, transcript recognisably her words, story findable ≤10s. Fail: needs help/awkward/refuses → pivot before building rooms/features.
### No-code test tonight (before kickoff, no building)
10 minutes, observation not survey: show Amma 3 old family photos (printed or phone gallery). Say nothing leading. Note: does she name people/places unprompted? Tell a story? How long? Ask: "If this photo could keep your voice telling this, would you tap and talk, or is WhatsApp enough?" Also check: where do family photos live now (scattered?), Appa phone fluency, who in family cannot read/understand what language/script. Record answers verbatim. If photos don't move her, pivot demo user/concept tomorrow morning, not after building.

**Unverified feasibility list:** STT max MB; silence billing; billable-char counting; Batch latency; Telugu Bulbul v4 persona ID; te→gu quality; pay-as-you-go max_tokens mapping; post-2026 LLM price; v4 Flash in commercial licence; zero-retention pay-as-you-go; GST on credits; Indus credit-unit mapping.

---

## 5. Security & failure modes

| Failure | Impact | Mitigation | Fallback that still demos |
|---|---|---|---|
| Sarvam API down / 5xx | No transcript/TTS live | Save original audio first, queue transcription, retry backoff; cache Bulbul prompts; health-check before demo | Play original voice + pre-recorded consented demo story with cached transcript; show "transcript pending" state honestly |
| Credits exhausted 402 | All AI stops | Check balance daily; short recordings; conditional translation; cache TTS; alert at low balance; keep ₹100-free/loop math in README | Original-audio-only mode: tap photo, record, play, find by person/photo (transcript search degraded, core intact) |
| Rate limit 429 | Requests rejected | Demo volume far below limits; debounce record button; Batch poll ≥3s; exponential backoff | Queue and retry; single-user demo path unaffected |
| Silent/empty/too-short audio | Empty/garbage transcript, elder confusion | Mic level indicator, minimum duration, "we didn't hear you, tap and talk" spoken retry in Telugu; keep audio anyway | Re-record prompt; story saved as voice-only with manual title by young member |
| Too-long audio >30s REST | STT request fails | Record in ≤30s chapters with gentle continue prompt, or Batch for 60s; hard cap with spoken warning | Split client-side and transcribe chunks sequentially, concatenate transcript |
| Wrong transcript (names/places) | Archive misleading, search fails, trust loss | Original voice always primary; transcript labelled machine-made; young member can correct names; keyterms biasing with family names (≤50) | Play original audio as truth; correction UI in demo shows honesty, not perfection claim |
| Wrong translation | Family misunderstanding, elder misrepresented | Translate only on real gap; show original Telugu beside translation; modern-colloquial; label AI translation | Hide translation, show transcript + original voice; call-for-real resolves |
| LLM wrong tags/summary | Misfiled memory, rewritten elder words | LLM only tags, never summary-as-truth; tags editable/removable; cut LLM if tagging not demoed | Manual chips by young member; browse by face/photo |
| API key leak in public repo | Credit theft, account abuse, disqualification risk | Key only in backend env/secret; .gitignore; pre-commit secret scan; never client JS; rotate immediately if exposed | Revoke/regenerate key, redeploy proxy; repo history scrub; demo with new key |
| Family photos/voice in public repo/posts | Privacy breach, consent violation | Placeholder/seed data in repo; real data private storage/local; consent per photo/story for demo/posts; no faces/voices in build-in-public without explicit consent | Demo with consented subset or illustrated placeholders + one consented story |
| Wrong person hears story | Family conflict, sensitive story exposure | Private family space, invite-only, per-story visibility young-side, elder told who can hear before recording; no public links by default | Demo single-family view; delete/hide story live to prove control |
| Elder recorded without clear consent | Ethical/legal breach, trust loss | Spoken consent in her language before first record: who hears, AI processing, opt-out of Sarvam training in settings, delete anytime | Stop, delete recording in front of her; demo with Vamshi's own voice |
| Sarvam training/retention default | Elder voice used to train, retention surprise | Opt out in account settings before recording; disclose processing; keep own archive copy; minimise data sent (short clips) | Voice-only local mode without API for sensitive stories |
| Data loss / service shutdown (HereAfter lesson) | Archive stranded, family grief | Export audio+transcript+photos (zip) young-side; originals outside Sarvam; plain formats (wav/mp3, txt/json) | Demo export file; pitch permanence as exportability, not platform promise |
| Mic permission denied / iOS codec | Elder stuck at first tap | Young member pre-grants permission during setup; test demo phone/browser; accept WebM + MP4/AAC; big spoken instruction | Young member's phone as recording device beside elder (Dadi/Brewlett pattern) |
| No network at demo | Live loop fails | Cache prompts, seed consented demo story + transcript locally, offline playback | Offline demo path + live attempt; never fake live API success |
| Child/under-18 in photos/stories | Consent/legal risk | Parental consent for demo use; avoid minors in public posts | Crop/use elder-only consented photo |

*Means overall:* original voice + photo attachment must survive every AI failure. AI is an index/bridge layer, never the archive itself. That sentence is both security design and pitch honesty.

---

## 6. Hackathon — judging, eligibility, permitted tools, submission

Source: official page https://www.sarvam.ai/year-end-hackathon fetched 24 Dec 2026. FAQ body/final submission format not on fetched page — unknowns flagged.
- *Found:* 5-day online, Dec 25–30; solo or team max 4; open to all; kickoff Dec 25 "start building," build sprint Dec 25–30, submissions close Dec 30, winners after Dec 30 on Discord/email.
  *Means:* research/planning tonight, no project code/commits before midnight; submit night of 29 Dec for safety margin.
- *Found:* 8 tracks (7 New Year resolution + Beta Testers), one winner per track, mystery reward, pick ONE main track at submission. Our track: Call Family More (track name from earlier registration research; fetched official page text did not list track names — verify on Discord/page UI).
  *Means:* frame as reaching/remembering family → real call, not screen time; confirm exact track label before submitting.
- *Found:* every project needs ≥1 Sarvam AI product; mixing more earns points. They check public GitHub repos for which products code actually uses and commit days.
  *Means:* real API calls visible in code, no mocks; Saaras+Bulbul core satisfies requirement alone — Mayura/LLM only if genuinely used in demo flow.
- *Found scoring:* leaderboard 10%, judges' full review 90%, judges pick track winners. Leaderboard points: progress stages, Sarvam products, build streak, posts, product feedback (+10 once).
  *Means:* optimise for judge demo/story (90%), not point-farming APIs — aligns with genuinely-useful rule.
- *Found points mechanics:* public repo + daily commits; build-in-public posts on X/LinkedIn/Instagram (form also accepts Threads/YouTube/Facebook/Bluesky/Reddit/Medium/DEV/Hashnode) tagging @SarvamAI + @SarvamForDevs + #SarvamYearEndHackathon, each post added via form, counts once after review; leaderboard update form with registered Luma email (must be listed first); feedback form +10 once.
  *Means:* daily commit + post + update Dec 25–29; no private family content in posts; use registered email consistently.
- *Found:* leaderboard update form is NOT final submission; final submission details shared on Discord before Dec 30. Join steps: register, join Discord, get API key.
  *Means:* Discord join is critical path — Vamshi not joined yet; without it final submission format unknown. Join tonight (sign-in is his).
- *Unknown/unverified:* full FAQ, judging rubric weights beyond 10/90, permitted non-Sarvam tools/AI coding assistants, pre-existing code rules, demo video format/length, team registration per-member requirement, exact close time/timezone Dec 30, IP/licence of submissions, whether planning/research before kickoff is explicitly allowed (assumed yes, code no).
  *Means:* ask/check Discord FAQ on joining; disclose AI tools used in README/demo if asked; keep repo history clean from kickoff.

---

## Verdict — go / pivot / no-go

**GO, with a pitch pivot (conditional go).** Build Mana Illu only as photo/face-anchored talking album, not as elder messaging, story-interview, or quiet-vault branding — those are occupied (Alfaaz, Dadi–Naani, Brewlett) or false for Amma (WhatsApp). Conditions: (1) tonight's 3-photo no-code test shows Amma naturally tells photo stories, or another demo elder does; (2) Discord joined tonight for submission details; (3) Sarvam training opt-out + elder consent before recording; (4) demo loop shows tap photo → Telugu voice → transcript on photo → find later → call button, with translation/LLM present only if a real named need exists.
**Pivot triggers:** photos don't move Amma → pivot demo user (Appa/other elder) or concept; elder needs help every tap → pivot to young-records-beside-elder (still useful, weaker accessibility claim); transcript quality poor on her Telugu → voice-first archive with manual titles, Saaras as search aid only.
**No-go triggers:** no consented elder/photo for demo; Discord/submission requirements incompatible; credits/key unavailable after kickoff test.

### 3 riskiest assumptions, ranked
1. **Elder behaviour:** Amma will tap a photo and talk naturally, unaided, and care that the story stays attached — despite WhatsApp already serving her talking needs. *Test tonight no-code, then throwaway prototype after kickoff. This kills or validates the concept.*
2. **Differentiation on stage:** judges see photo/face-anchored mechanic as distinct from Alfaaz/Dadi/Brewlett/WhatsApp+Photos, not another Telugu story vault. *Mitigate: name competitors honestly, demo full loop on one photo, lead with mechanic not mood.*
3. **Repeat visit / family pull:** anyone returns after hackathon week without notifications/streaks, and ≥3 real stories get recorded without staging. *Mitigate: festival/birthday/missing-someone moments, call-for-real ending, measure second unprompted visit; accept episodic value, don't fake engagement.*
