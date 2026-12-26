"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FamilyPortrait, type PortraitId } from "@/components/family-portrait";
import { fileForSaaras } from "@/lib/audio-format";
import {
  DEMO_STORY,
  cardHasVisibleStory,
  demoSearchText,
  demoStoryForCard,
  personStoryView,
  textMatchesQuery,
} from "@/lib/demo-story";
import { getAllStories, saveStory, type SavedStory } from "@/lib/db";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  getLanguage,
  promptText,
  readStoredLanguage,
  storeLanguage,
  type PromptKind,
} from "@/lib/languages";

/* ------------------------------------------------------------------ */
/* Prototype placeholder cards — CSS/SVG only. No real family photos,  */
/* names, or voices anywhere in this build. Replace with configurable  */
/* young-side setup in a later step.                                   */
/* ------------------------------------------------------------------ */

interface CardDef {
  id: string;
  name: string;
  relation: string;
  wash: string;
  portrait: PortraitId;
}

const CARDS: CardDef[] = [
  { id: "elder-1", name: "Amma", relation: "అమ్మ", wash: "#E8CDB4", portrait: "amma" },
  { id: "elder-2", name: "Thatha", relation: "తాత", wash: "#D5DCC8", portrait: "thatha" },
  { id: "elder-3", name: "Nani & Nana", relation: "నానమ్మ, తాతయ్య", wash: "#E4D0C8", portrait: "nani-nana" },
];

const btnPrimary =
  "flex min-h-[4.5rem] w-full items-center justify-center rounded-lg bg-pine px-6 text-center text-2xl font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-ink disabled:opacity-60";
const btnStop =
  "flex min-h-[5.5rem] w-full items-center justify-center rounded-lg bg-stop px-6 text-center text-3xl font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-ink";
const btnQuiet =
  "flex min-h-tap w-full items-center justify-center rounded-lg border-2 border-ink bg-paper px-6 text-center text-xl font-semibold text-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-pine disabled:opacity-60";
const btnCall =
  "flex min-h-[4.5rem] w-full items-center justify-center rounded-lg bg-pine px-6 text-center text-2xl font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-ink";

const CHAPTER_MS = 27_000;
const MAX_CHAPTERS = 2; // <=60s total, safely under Saaras 30s/request cap
const MIME_CANDIDATES = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/aac", "audio/ogg;codecs=opus"];
const SILENT_PEAK = 0.015;

type Phase = "idle" | "prompting" | "recording" | "saving" | "transcribing";

interface Notice {
  kind: "mic_denied" | "silent" | "too_short" | "saved" | "error";
  text: string;
}

function pickMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  for (const m of MIME_CANDIDATES) {
    try {
      if (MediaRecorder.isTypeSupported(m)) return m;
    } catch {
      /* try next */
    }
  }
  return "";
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function personStatusLabel(story: SavedStory): string {
  if (story.status === "ai_failed") return "The words could not be written. Your voice is saved.";
  if (story.status === "ai_ready") return "The words are ready.";
  if (story.mockTranscript) return "Your voice is saved. Practice words are shown below.";
  return "Your voice is saved. The words are not ready yet.";
}

function PersonPortrait({
  card,
  large,
  pulse,
}: {
  card: CardDef;
  large?: boolean;
  pulse?: boolean;
}) {
  return <FamilyPortrait portrait={card.portrait} wash={card.wash} large={large} pulse={pulse} />;
}

export default function Home() {
  const [stories, setStories] = useState<Record<string, SavedStory>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [chapter, setChapter] = useState(1);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [search, setSearch] = useState("");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [languageCode, setLanguageCode] = useState(DEFAULT_LANGUAGE);
  const [promptSource, setPromptSource] = useState<"bulbul" | "speech" | null>(null);
  const [demoVoiceSource, setDemoVoiceSource] = useState<"bulbul" | "speech" | null>(null);

  // Recording refs (recorder/stream must survive re-renders untouched).
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const finishedChaptersRef = useRef<Blob[]>([]);
  const mimeRef = useRef("");
  const shouldRecordRef = useRef(false);
  const manualStopRef = useRef(false);
  const startedAtRef = useRef(0);
  const peakRef = useRef(0);
  const chapterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const elapsedTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const levelTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const promptResolveRef = useRef<(() => void) | null>(null);
  const promptAudioRef = useRef<HTMLAudioElement | null>(null);
  const languageRef = useRef(DEFAULT_LANGUAGE);

  // Playback refs.
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playUrlsRef = useRef<Map<string, string[]>>(new Map());
  const playIndexRef = useRef(0);
  const playingIdRef = useRef<string | null>(null);

  /* ---------------- load saved stories (survive reload) ---------------- */
  useEffect(() => {
    let alive = true;
    getAllStories()
      .then((all) => {
        if (!alive) return;
        const map: Record<string, SavedStory> = {};
        for (const s of all) map[s.cardId] = s;
        setStories(map);
      })
      .catch(() => alive && setLoadError(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const stored = readStoredLanguage();
    languageRef.current = stored;
    setLanguageCode(stored);
  }, []);

  /* Warm up speech voices (Chrome loads them async) + cleanup. */
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const warm = () => window.speechSynthesis.getVoices();
    warm();
    window.speechSynthesis.addEventListener?.("voiceschanged", warm);
    const urlsMap = playUrlsRef.current;
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", warm);
      window.speechSynthesis.cancel();
      promptAudioRef.current?.pause();
      stopTracksAndTimers();
      for (const urls of urlsMap.values()) urls.forEach((u) => URL.revokeObjectURL(u));
      urlsMap.clear();
    };
  }, []);

  const selected = CARDS.find((c) => c.id === selectedId) ?? null;
  const selectedStory = selectedId ? stories[selectedId] : undefined;
  const selectedView = selectedId ? personStoryView(selectedId, selectedStory) : null;
  const busy = phase !== "idle";
  const language = getLanguage(languageCode);

  function selectCard(id: string) {
    if (busy) return;
    stopPlayback();
    setSelectedId(id);
    setNotice(null);
  }

  function goHome() {
    if (busy) return;
    stopPlayback();
    setSelectedId(null);
    setNotice(null);
  }

  const speakBrowser = useCallback((text: string, lang: string, awaitEnd: boolean, timeoutMs = 8000): Promise<void> => {
    return new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        resolve();
        return;
      }
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(fallbackTimer);
        if (promptResolveRef.current === finish) promptResolveRef.current = null;
        resolve();
      };
      const fallbackTimer = setTimeout(finish, timeoutMs); // never hang the elder flow on TTS
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = 0.9;
        u.onend = finish;
        u.onerror = finish;
        if (awaitEnd) promptResolveRef.current = finish;
        window.speechSynthesis.speak(u);
      } catch {
        finish();
      }
    });
  }, []);

  const playBulbulClip = useCallback((blob: Blob, awaitEnd: boolean, timeoutMs = 12000): Promise<void> => {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      promptAudioRef.current = audio;
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(fallbackTimer);
        audio.pause();
        URL.revokeObjectURL(url);
        if (promptAudioRef.current === audio) promptAudioRef.current = null;
        if (promptResolveRef.current === finish) promptResolveRef.current = null;
        resolve();
      };
      const fallbackTimer = setTimeout(finish, timeoutMs);
      audio.onended = finish;
      audio.onerror = finish;
      if (awaitEnd) promptResolveRef.current = finish;
      void audio.play().catch(finish);
      if (!awaitEnd) {
        /* retry prompts still resolve via onended / timeout */
      }
    });
  }, []);

  /* Bulbul first; browser speechSynthesis if the route is unavailable. Elder flow never blocks. */
  const speakPrompt = useCallback(
    async (kind: PromptKind, awaitEnd: boolean): Promise<void> => {
      const lang = getLanguage(languageRef.current);
      const text = promptText(lang.code, kind);
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);
        try {
          const res = await fetch("/api/prompt", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ language_code: lang.code, kind }),
            signal: ctrl.signal,
          });
          const type = res.headers.get("content-type") ?? "";
          if (res.ok && type.includes("audio")) {
            const blob = await res.blob();
            if (blob.size > 0) {
              setPromptSource("bulbul");
              await playBulbulClip(blob, awaitEnd);
              return;
            }
          }
        } finally {
          clearTimeout(timer);
        }
      } catch {
        /* fall through to browser speech */
      }
      setPromptSource("speech");
      await speakBrowser(text, lang.speechLang, awaitEnd);
    },
    [playBulbulClip, speakBrowser],
  );

  const skipPrompt = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    const clip = promptAudioRef.current;
    if (clip) {
      clip.pause();
      promptAudioRef.current = null;
    }
    promptResolveRef.current?.();
  }, []);

  function chooseLanguage(code: string) {
    const next = storeLanguage(code);
    languageRef.current = next;
    setLanguageCode(next);
  }

  /* ---------------- playback of the ORIGINAL voice ---------------- */
  function stopPlayback() {
    const a = audioRef.current;
    if (a) {
      a.pause();
      a.removeAttribute("src");
      a.load();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    const clip = promptAudioRef.current;
    if (clip) {
      clip.pause();
      promptAudioRef.current = null;
    }
    promptResolveRef.current?.();
    playingIdRef.current = null;
    playIndexRef.current = 0;
    setPlayingId(null);
    setIsPlaying(false);
    setDemoVoiceSource(null);
  }

  function playNextChapter() {
    const id = playingIdRef.current;
    const a = audioRef.current;
    if (!id || !a) return;
    const urls = playUrlsRef.current.get(id) ?? [];
    a.src = urls[playIndexRef.current] ?? "";
    a.play().catch(() => {
      stopPlayback();
      setNotice({ kind: "error", text: "Could not play the recording on this device." });
    });
  }

  function togglePlay(cardId: string) {
    const story = stories[cardId];
    if (!story || story.chapters.length === 0) return;
    if (playingIdRef.current === cardId && isPlaying) {
      stopPlayback();
      return;
    }
    stopPlayback();
    const old = playUrlsRef.current.get(cardId);
    if (old) old.forEach((u) => URL.revokeObjectURL(u));
    const urls = story.chapters.map((b) => URL.createObjectURL(b));
    playUrlsRef.current.set(cardId, urls);
    playingIdRef.current = cardId;
    playIndexRef.current = 0;
    setPlayingId(cardId);
    setIsPlaying(true);
    playNextChapter();
  }

  async function toggleDemoListen() {
    if (playingIdRef.current === "demo-story" && isPlaying) {
      stopPlayback();
      return;
    }
    stopPlayback();
    playingIdRef.current = "demo-story";
    setPlayingId("demo-story");
    setIsPlaying(true);
    setDemoVoiceSource(null);
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch("/api/prompt", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ language_code: DEMO_STORY.languageCode, kind: "demo_story" }),
          signal: ctrl.signal,
        });
        const type = res.headers.get("content-type") ?? "";
        if (res.ok && type.includes("audio")) {
          const blob = await res.blob();
          if (blob.size > 0 && playingIdRef.current === "demo-story") {
            setDemoVoiceSource("bulbul");
            await playBulbulClip(blob, true, 45000);
            if (playingIdRef.current === "demo-story") stopPlayback();
            return;
          }
        }
      } finally {
        clearTimeout(timer);
      }
    } catch {
      /* fall through to browser speech */
    }
    if (playingIdRef.current !== "demo-story") return;
    setDemoVoiceSource("speech");
    await speakBrowser(DEMO_STORY.transcript, DEMO_STORY.speechLang, true, 45000);
    if (playingIdRef.current === "demo-story") stopPlayback();
  }

  /* ---------------- recording ---------------- */
  function stopTracksAndTimers() {
    if (chapterTimerRef.current) clearTimeout(chapterTimerRef.current);
    if (elapsedTimerRef.current) clearInterval(elapsedTimerRef.current);
    if (levelTimerRef.current) clearInterval(levelTimerRef.current);
    chapterTimerRef.current = null;
    elapsedTimerRef.current = null;
    levelTimerRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
  }

  const recordOneChapter = useCallback((): Promise<Blob | null> => {
    return new Promise((resolve) => {
      const stream = streamRef.current;
      if (!stream) {
        resolve(null);
        return;
      }
      chunksRef.current = [];
      let rec: MediaRecorder;
      try {
        rec = mimeRef.current ? new MediaRecorder(stream, { mimeType: mimeRef.current }) : new MediaRecorder(stream);
      } catch {
        resolve(null);
        return;
      }
      recorderRef.current = rec;
      rec.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onerror = () => resolve(null);
      rec.onstop = () => {
        if (chapterTimerRef.current) clearTimeout(chapterTimerRef.current);
        chapterTimerRef.current = null;
        const type = rec.mimeType || mimeRef.current || "audio/webm";
        resolve(chunksRef.current.length ? new Blob(chunksRef.current, { type }) : null);
      };
      rec.start(); // no timeslice: later chunks would lack container headers
      chapterTimerRef.current = setTimeout(() => {
        if (rec.state !== "inactive") rec.stop();
      }, CHAPTER_MS);
    });
  }, []);

  const transcribeStory = useCallback(async (story: SavedStory) => {
    setPhase("transcribing");
    try {
      const parts: string[] = [];
      let sawMock = false;
      for (let i = 0; i < story.chapters.length; i++) {
        const blob = story.chapters[i];
        const file = await fileForSaaras(blob, `chapter-${i + 1}`, story.mimeType);
        const form = new FormData();
        form.append("file", file);
        form.append("language_code", languageRef.current);
        const res = await fetch("/api/transcribe", { method: "POST", body: form });
        const data = (await res.json().catch(() => null)) as
          | { transcript?: string; mock?: boolean; error?: string }
          | null;
        if (!res.ok) throw new Error(data?.error || `Transcription failed (${res.status}).`);
        if (data?.mock) sawMock = true;
        if (typeof data?.transcript === "string" && data.transcript) parts.push(data.transcript);
      }
      const joined = parts.join(" ").trim();
      if (!sawMock && !joined) {
        throw new Error("The words could not be written. Your voice is saved.");
      }
      const updated: SavedStory = {
        ...story,
        // Mock text is identical per chapter; show it once, labelled as mock.
        transcript: sawMock ? (parts[0] ?? null) : joined,
        mockTranscript: sawMock,
        // A mock is NOT a real AI success: keep raw_saved so nothing is faked.
        status: sawMock ? "raw_saved" : "ai_ready",
        error: null,
      };
      await saveStory(updated);
      setStories((prev) => ({ ...prev, [story.cardId]: updated }));
    } catch (e) {
      const updated: SavedStory = {
        ...story,
        status: "ai_failed",
        mockTranscript: false,
        transcript: story.transcript,
        error: e instanceof Error ? e.message : "Transcription failed. Your recording is saved — tap Retry.",
      };
      await saveStory(updated).catch(() => undefined);
      setStories((prev) => ({ ...prev, [story.cardId]: updated }));
    } finally {
      setPhase("idle");
    }
  }, []);

  const startRecordFlow = useCallback(
    async (card: CardDef) => {
      if (busy) return;
      stopPlayback();
      setNotice(null);
      setElapsedSec(0);
      setChapter(1);
      setSelectedId(card.id);
      setPhase("prompting");

      // 1) Ask for the mic on the tap itself. Phones (especially iOS Safari)
      // drop getUserMedia if it runs only after the spoken prompt ends.
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        setPhase("idle");
        setNotice({
          kind: "mic_denied",
          text: `Microphone permission is needed to record. Please allow the microphone, then tap Try again. · ${getLanguage(languageRef.current).ui.tryAgain}`,
        });
        void speakPrompt("retry_mic", false);
        return;
      }
      streamRef.current = stream;

      // Start the level meter while the tap gesture is still fresh (iOS).
      peakRef.current = 0;
      try {
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;
        void ctx.resume().catch(() => undefined);
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        src.connect(analyser);
        const buf = new Uint8Array(analyser.fftSize);
        levelTimerRef.current = setInterval(() => {
          analyser.getByteTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / buf.length);
          if (rms > peakRef.current) peakRef.current = rms;
        }, 120);
      } catch {
        /* level tracking is best-effort */
      }

      // 2) Spoken prompt in the elder's language; recording starts ONLY after it ends or is skipped.
      setPromptSource(null);
      await speakPrompt("story", true);

      mimeRef.current = pickMimeType();
      finishedChaptersRef.current = [];
      shouldRecordRef.current = true;
      manualStopRef.current = false;
      startedAtRef.current = Date.now();

      setPhase("recording");
      elapsedTimerRef.current = setInterval(() => {
        const ms = Date.now() - startedAtRef.current;
        setElapsedSec(Math.floor(ms / 1000));
        setChapter(Math.min(MAX_CHAPTERS, Math.floor(ms / CHAPTER_MS) + 1));
      }, 250);

      // 3) Record in ~27s chapters (auto stop/restart, split for Saaras' 30s cap).
      while (shouldRecordRef.current && finishedChaptersRef.current.length < MAX_CHAPTERS) {
        const blob = await recordOneChapter();
        if (blob && blob.size > 0) finishedChaptersRef.current.push(blob);
        if (manualStopRef.current) break;
      }

      // 4) Save ORIGINAL audio to IndexedDB BEFORE any AI call.
      setPhase("saving");
      const durationMs = Date.now() - startedAtRef.current;
      const chapters = finishedChaptersRef.current;
      const peak = peakRef.current;
      stopTracksAndTimers();

      if (chapters.length === 0) {
        setPhase("idle");
        setNotice({ kind: "error", text: "No audio was captured. Please tap Tell a story and try again." });
        void speakPrompt("retry_silent", false);
        return;
      }

      const warning: SavedStory["audioWarning"] =
        durationMs < 1000 ? "too_short" : peak > 0 && peak < SILENT_PEAK && durationMs >= 2000 ? "silent" : undefined;

      const story: SavedStory = {
        cardId: card.id,
        chapters,
        mimeType: chapters[0].type || mimeRef.current,
        createdAt: Date.now(),
        durationMs,
        audioWarning: warning,
        status: "raw_saved",
        transcript: null,
        mockTranscript: false,
        error: null,
      };
      try {
        await saveStory(story); // original saved first — survives every later failure
      } catch {
        setPhase("idle");
        setNotice({ kind: "error", text: "Could not save on this device. Please try again." });
        return;
      }
      for (const u of playUrlsRef.current.get(card.id) ?? []) URL.revokeObjectURL(u);
      playUrlsRef.current.delete(card.id);
      setStories((prev) => ({ ...prev, [card.id]: story }));

      if (warning === "too_short") {
        setPhase("idle");
        setNotice({
          kind: "too_short",
          text: "Your voice was saved, but it was very short. Please tap Tell a story and speak a little longer.",
        });
        void speakPrompt("retry_silent", false);
        return;
      }
      if (warning === "silent") {
        setNotice({
          kind: "silent",
          text: "Your recording was saved, but it sounded very quiet. Please tap Tell a story and try again, closer to the phone.",
        });
        void speakPrompt("retry_silent", false);
      } else {
        setNotice({ kind: "saved", text: "Saved. Your voice is safe on this photo." });
      }

      // 5) Only now: AI transcript (mock when no server key; real Saaras when key set).
      await transcribeStory(story);
    },
    [busy, recordOneChapter, speakPrompt, transcribeStory],
  );

  const stopRecording = useCallback(() => {
    manualStopRef.current = true;
    shouldRecordRef.current = false;
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") rec.stop();
  }, []);

  /* ---------------- search (young side) ---------------- */
  const q = search.trim();
  const visibleCards = CARDS.filter((card) => {
    if (!q) return true;
    const story = stories[card.id];
    if (!cardHasVisibleStory(card.id, story)) return false;
    const hay = [card.name, card.relation, story?.transcript ?? "", demoStoryForCard(card.id) ? demoSearchText() : ""].join(" ");
    return textMatchesQuery(q, hay);
  });

  return (
    <main className="mx-auto w-full max-w-lg px-5 pb-20 pt-8 sm:max-w-3xl sm:px-8">
      {!selected && (
        <>
          <header>
            <p className="text-xl font-semibold text-pine">Welcome home</p>
            <h1 className="mt-2 font-display text-5xl font-medium tracking-tight text-ink">Mana Katha</h1>
            <p className="mt-5 text-2xl font-semibold text-ink">Tap a face</p>
            <p className="mt-1 text-xl font-semibold text-ink">{language.ui.tapPhoto}</p>
            <p className="mt-3 max-w-md text-lg text-ink">Tap a face, then tell its story in your own voice.</p>
            <p className="mt-5 text-lg font-semibold text-ink">Tell the story in your language</p>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1" aria-label="Languages for the spoken prompt">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.code}
                  className={`text-xl font-semibold ${languageCode === lang.code ? "text-pine" : "text-ink"}`}
                >
                  {lang.nativeName}
                </li>
              ))}
            </ul>
          </header>

          {loadError && (
            <p role="alert" className="mt-8 rounded-lg bg-stop px-5 py-4 text-xl font-semibold text-white">
              Saved stories could not be loaded on this device or browser.
            </p>
          )}

          <section aria-label="Family photos" className="mt-8 grid items-stretch gap-6 sm:grid-cols-3">
            {visibleCards.map((card) => {
              const story = stories[card.id];
              const hasStory = cardHasVisibleStory(card.id, story);
              const demoOnly = hasStory && !(story && story.chapters.length > 0) && !!demoStoryForCard(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => selectCard(card.id)}
                  disabled={busy}
                  aria-label={`${card.name}${hasStory ? ", has a story" : ""}${demoOnly ? ", sample story" : ""}`}
                  className="flex h-full min-h-[4.5rem] flex-col overflow-hidden rounded-2xl border-2 border-rule bg-paper text-left shadow-[0_10px_24px_rgba(28,25,21,0.08)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pine disabled:opacity-60"
                >
                  <span className="block p-3 pb-0">
                    <span className="block overflow-hidden rounded-xl border-[6px] border-[#F7F1E6]">
                      <PersonPortrait card={card} />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <span className="block font-display text-3xl font-medium text-ink">{card.name}</span>
                    <span className="mt-1 block text-xl font-semibold text-ink">{card.relation}</span>
                    <span className="mt-3 block min-h-[3.5rem] text-lg font-semibold text-pine">
                      {hasStory ? `Has a story. ${language.ui.hasStory}` : "\u00a0"}
                      {demoOnly ? <span className="mt-1 block text-lg font-semibold text-ink">Sample story</span> : null}
                    </span>
                  </span>
                </button>
              );
            })}
          </section>

          {q && visibleCards.length === 0 && (
            <p className="mt-8 text-xl font-semibold text-ink">No story found for “{search.trim()}”.</p>
          )}

          <a href="tel:" className={`${btnCall} mt-10`}>
            Call them. {language.ui.callThem}
          </a>

          <section aria-label="Family setup" className="mt-16 rounded-2xl border-2 border-rule bg-[#EFEAE0] px-5 py-8">
            <p className="font-display text-3xl font-medium text-ink">For family</p>
            <p className="mt-4 text-xl font-semibold text-ink">Elder language</p>
            <p className="mt-1 text-lg text-ink">
              Choose the language for the spoken prompt. Saved on this device. Default is Telugu.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5" role="group" aria-label="Elder language">
              {LANGUAGES.map((lang) => {
                const selectedLang = languageCode === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => chooseLanguage(lang.code)}
                    aria-pressed={selectedLang}
                    className={`min-h-tap rounded-lg border-2 px-3 py-3 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-pine ${
                      selectedLang ? "border-pine bg-pine-soft" : "border-rule bg-paper"
                    }`}
                  >
                    <span className="block text-xl font-semibold text-ink">{lang.nativeName}</span>
                    <span className="block text-lg text-ink">{lang.englishName}</span>
                  </button>
                );
              })}
            </div>

            <label htmlFor="story-search" className="mt-10 block text-xl font-semibold text-ink">
              Find a story
            </label>
            <input
              id="story-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search a name or a word from a story"
              className="mt-3 min-h-tap w-full rounded-lg border-2 border-rule bg-paper px-4 text-xl text-ink placeholder:text-mute focus:border-pine focus:outline-none focus-visible:ring-4 focus-visible:ring-pine"
            />
            <p className="mt-3 text-lg text-ink">
              Stories stay on this phone. No account is needed.
            </p>
          </section>
        </>
      )}

      {selected && (
        <section aria-label={`Story for ${selected.name}`}>
          {phase === "idle" && (
            <button type="button" onClick={goHome} className={`${btnQuiet} mb-8`}>
              Back to photos. {language.ui.back}
            </button>
          )}

          <div className="overflow-hidden rounded-2xl border-[8px] border-[#F7F1E6] shadow-[0_10px_24px_rgba(28,25,21,0.08)]">
            <PersonPortrait card={selected} large pulse={phase === "recording"} />
          </div>
          <h2 className="mt-4 font-display text-4xl font-medium text-ink">{selected.name}</h2>
          <p className="mt-1 text-xl font-semibold text-ink">{selected.relation}</p>

          {notice && selectedId === selected.id && (
            <div
              role="status"
              className={`mt-6 rounded-lg px-5 py-4 text-xl font-semibold ${
                notice.kind === "saved" ? "bg-pine-soft text-pine" : "bg-[#F3E4E2] text-stop"
              }`}
            >
              {notice.text}
              {(notice.kind === "mic_denied" || notice.kind === "silent" || notice.kind === "too_short") && (
                <button
                  type="button"
                  onClick={() => void startRecordFlow(selected)}
                  className={`${btnPrimary} mt-4`}
                >
                  Try again. {language.ui.tryAgain}
                </button>
              )}
            </div>
          )}

          {phase === "prompting" && (
            <div className="mt-8">
              <p className="text-3xl font-semibold text-ink">Listen. Get ready to talk.</p>
              <p className="mt-2 text-xl text-ink">
                {language.ui.listenPrompt} {language.ui.getReady}
              </p>
              {promptSource === "bulbul" && (
                <p className="mt-3 text-lg font-semibold text-ink">Computer voice, not a family member.</p>
              )}
              <button type="button" onClick={skipPrompt} className={`${btnQuiet} mt-8`}>
                Skip listening. {language.ui.skip}
              </button>
            </div>
          )}

          {phase === "recording" && (
            <div className="mt-4 text-center">
              <p className="text-xl font-semibold text-stop">Recording</p>
              <p className="mt-1 font-display text-6xl font-medium tabular-nums tracking-tight text-ink" aria-live="polite">
                {fmt(elapsedSec)}
              </p>
              <p className="mt-2 text-xl text-ink">
                Part {chapter} of {MAX_CHAPTERS}. Tell the story of this photo now.
              </p>
              <button type="button" onClick={stopRecording} className={`${btnStop} mt-5 min-h-[5.5rem] text-3xl`}>
                Stop. {language.ui.stop}
              </button>
            </div>
          )}

          {(phase === "saving" || phase === "transcribing") && (
            <p className="mt-8 text-3xl font-semibold text-ink" aria-live="polite">
              {phase === "saving" ? "Saving your voice…" : "Writing the words. Your voice is already saved."}
            </p>
          )}

          {phase === "idle" && (
            <>
              {selectedView?.realFirst && selectedView.real && (
                <div className="mt-8">
                  <button type="button" onClick={() => togglePlay(selected.id)} className={btnPrimary}>
                    {playingId === selected.id && isPlaying
                      ? `Stop listening. ${language.ui.stop}`
                      : `Listen to story. ${language.ui.listenStory}`}
                  </button>
                  <p className="mt-3 text-lg font-semibold text-ink">{personStatusLabel(selectedView.real)}</p>
                  {selectedView.real.audioWarning && (
                    <p className="mt-1 text-lg text-stop">
                      {selectedView.real.audioWarning === "silent"
                        ? "This recording sounded very quiet."
                        : "This recording was very short."}
                    </p>
                  )}
                  {selectedView.real.transcript && (
                    <div className="mt-5 rounded-lg border border-rule px-5 py-4">
                      <p className="text-lg font-semibold text-ink">
                        {selectedView.real.mockTranscript
                          ? "Practice words. These are not from the recording."
                          : "Words from the recording"}
                      </p>
                      <p className="mt-2 text-2xl leading-relaxed text-ink">{selectedView.real.transcript}</p>
                    </div>
                  )}
                  {selectedView.real.status === "ai_failed" && (
                    <button
                      type="button"
                      onClick={() => {
                        const real = selectedView.real;
                        if (real) void transcribeStory(real);
                      }}
                      className={`${btnQuiet} mt-4`}
                    >
                      Try writing the words again. {language.ui.tryAgain}
                    </button>
                  )}
                </div>
              )}

              {selectedView?.demo && (
                <div className="mt-8 rounded-lg border-2 border-rule bg-pine-soft px-5 py-5">
                  <p className="font-display text-3xl font-medium text-ink">{selectedView.demo.label}</p>
                  <p className="mt-2 text-lg text-ink">{selectedView.demo.disclaimer}</p>
                  {selectedView.realFirst && (
                    <p className="mt-2 text-lg text-ink">Your recording is shown first. This sample stays beside it.</p>
                  )}
                  <button type="button" onClick={() => void toggleDemoListen()} className={`${btnPrimary} mt-5`}>
                    {playingId === "demo-story" && isPlaying
                      ? `Stop listening. ${language.ui.stop}`
                      : "Listen to sample story"}
                  </button>
                  {playingId === "demo-story" && demoVoiceSource === "bulbul" && (
                    <p className="mt-3 text-lg font-semibold text-ink">Computer voice, not a family member.</p>
                  )}
                  {playingId === "demo-story" && demoVoiceSource === "speech" && (
                    <p className="mt-3 text-lg font-semibold text-ink">Phone voice. The usual spoken voice was unavailable.</p>
                  )}
                  <div className="mt-5 rounded-lg border border-rule bg-paper px-5 py-4">
                    <p className="text-lg font-semibold text-ink">Words from the sample</p>
                    <p className="mt-2 text-2xl leading-relaxed text-ink">{selectedView.demo.transcript}</p>
                    <p className="mt-3 text-lg text-ink">English word for search: {selectedView.demo.englishGloss}</p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => void startRecordFlow(selected)}
                className={`${btnPrimary} mt-8 min-h-[5.5rem] text-3xl`}
              >
                Tell a story. {language.ui.tellStory}
              </button>
              {selectedView?.real && (
                <p className="mt-3 text-lg text-ink">
                  Recording again replaces the previous story on this photo.
                </p>
              )}
            </>
          )}
        </section>
      )}

      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          const id = playingIdRef.current;
          if (!id) return;
          const urls = playUrlsRef.current.get(id) ?? [];
          playIndexRef.current += 1;
          if (playIndexRef.current < urls.length) {
            playNextChapter();
          } else {
            stopPlayback();
          }
        }}
      />
    </main>
  );
}
