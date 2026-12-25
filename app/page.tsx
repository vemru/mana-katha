"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  bg: string;
  silhouette: string;
}

const CARDS: CardDef[] = [
  { id: "elder-1", name: "Elder One", relation: "Family elder", bg: "#f59e0b", silhouette: "#92400e" },
  { id: "elder-2", name: "Elder Two", relation: "Family elder", bg: "#0ea5e9", silhouette: "#075985" },
  { id: "elder-3", name: "Elder Three", relation: "Family elder", bg: "#34d399", silhouette: "#065f46" },
];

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

function extForMime(mime: string): string {
  if (mime.includes("mp4")) return "mp4";
  if (mime.includes("aac")) return "aac";
  if (mime.includes("ogg")) return "ogg";
  return "webm";
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function statusLabel(story: SavedStory): string {
  if (story.status === "ai_failed") return "Transcript failed · recording saved";
  if (story.status === "ai_ready") return "AI transcript ready";
  if (story.mockTranscript) return "Saved · mock transcript (AI not connected yet)";
  return "Saved · waiting for transcript";
}

function PersonPlaceholder({ card }: { card: CardDef }) {
  return (
    <svg viewBox="0 0 300 190" className="h-36 w-full sm:h-44" aria-hidden="true" role="presentation">
      <rect width="300" height="190" fill={card.bg} />
      <circle cx="238" cy="42" r="22" fill="#fef3c7" />
      <circle cx="150" cy="78" r="34" fill={card.silhouette} />
      <path d="M62 190c10-52 44-78 88-78s78 26 88 78z" fill={card.silhouette} />
    </svg>
  );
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

  const panelRef = useRef<HTMLDivElement | null>(null);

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
  const busy = phase !== "idle";
  const language = getLanguage(languageCode);

  const scrollPanelIntoView = useCallback(() => {
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }, []);

  function selectCard(id: string) {
    if (busy) return;
    stopPlayback();
    setSelectedId(id);
    setNotice(null);
    scrollPanelIntoView();
  }

  const speakBrowser = useCallback((text: string, lang: string, awaitEnd: boolean): Promise<void> => {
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
      const fallbackTimer = setTimeout(finish, 8000); // never hang the elder flow on TTS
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

  const playBulbulClip = useCallback((blob: Blob, awaitEnd: boolean): Promise<void> => {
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
      const fallbackTimer = setTimeout(finish, 12000);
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
    playingIdRef.current = null;
    playIndexRef.current = 0;
    setPlayingId(null);
    setIsPlaying(false);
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
    const ext = extForMime(story.mimeType);
    try {
      const parts: string[] = [];
      let sawMock = false;
      for (let i = 0; i < story.chapters.length; i++) {
        const blob = story.chapters[i];
        const file = new File([blob], `chapter-${i + 1}.${ext}`, { type: blob.type || story.mimeType || "audio/webm" });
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
      const updated: SavedStory = {
        ...story,
        // Mock text is identical per chapter; show it once, labelled as mock.
        transcript: sawMock ? (parts[0] ?? null) : parts.join(" ").trim() || null,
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
  const q = search.trim().toLowerCase();
  const visibleCards = CARDS.filter((card) => {
    if (!q) return true;
    const story = stories[card.id];
    if (!story) return false;
    return card.name.toLowerCase().includes(q) || (story.transcript ?? "").toLowerCase().includes(q);
  });

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <header className="text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-amber-900">Mana Katha</h1>
        <p className="mt-3 text-2xl font-semibold text-stone-800">Tap a photo · {language.ui.tapPhoto}</p>
        <p className="mt-1 text-lg text-stone-600">Tap a photo, then tell its story in your own voice.</p>
      </header>

      {loadError && (
        <p role="alert" className="mt-6 rounded-2xl bg-red-700 px-5 py-4 text-xl font-semibold text-white">
          Saved stories could not be loaded on this device/browser.
        </p>
      )}

      {/* Elder home: 3 huge photo cards, no typing / password / menu */}
      <section aria-label="Family photos" className="mt-8 grid gap-5 sm:grid-cols-3">
        {visibleCards.map((card) => {
          const story = stories[card.id];
          const hasStory = !!story && story.chapters.length > 0;
          const isSelected = selectedId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => selectCard(card.id)}
              disabled={busy}
              aria-pressed={isSelected}
              aria-label={`${card.name}${hasStory ? ", has a story" : ""}`}
              className={`min-h-56 overflow-hidden rounded-3xl border-4 bg-white text-left shadow-md transition focus:outline-none focus-visible:ring-8 focus-visible:ring-amber-700 disabled:opacity-60 ${
                isSelected ? "border-amber-800" : "border-stone-300"
              }`}
            >
              <span className="block">
                <PersonPlaceholder card={card} />
              </span>
              <span className="block px-5 pb-5 pt-3">
                <span className="block text-3xl font-extrabold text-stone-900">{card.name}</span>
                <span className="mt-1 block text-xl text-stone-700">{card.relation}</span>
                {hasStory && (
                  <span className="mt-3 inline-block rounded-full bg-green-700 px-4 py-2 text-lg font-bold text-white">
                    ✓ Has a story · {language.ui.hasStory}
                  </span>
                )}
                {story && (
                  <span className="mt-2 block text-base font-medium text-stone-600">{statusLabel(story)}</span>
                )}
              </span>
            </button>
          );
        })}
      </section>

      {q && visibleCards.length === 0 && (
        <p className="mt-6 text-center text-xl font-semibold text-stone-700">
          No story found for “{search.trim()}”.
        </p>
      )}

      {/* Selected card panel: listen / tell / stop — huge targets only */}
      {selected && (
        <section
          ref={panelRef}
          aria-label={`Story for ${selected.name}`}
          className="mt-8 rounded-3xl border-4 border-amber-800 bg-white p-5 shadow-md sm:p-7"
        >
          <h2 className="text-4xl font-extrabold text-stone-900">{selected.name}</h2>

          {notice && selectedId === selected.id && (
            <div
              role="status"
              className={`mt-5 rounded-2xl px-5 py-4 text-xl font-semibold ${
                notice.kind === "saved" ? "bg-green-100 text-green-900" : "bg-red-100 text-red-900"
              }`}
            >
              {notice.text}
              {(notice.kind === "mic_denied" || notice.kind === "silent" || notice.kind === "too_short") && (
                <button
                  type="button"
                  onClick={() => void startRecordFlow(selected)}
                  className="mt-4 block min-h-16 w-full rounded-2xl bg-amber-800 px-6 text-2xl font-bold text-white focus:outline-none focus-visible:ring-8 focus-visible:ring-stone-900"
                >
                  Try again · {language.ui.tryAgain}
                </button>
              )}
            </div>
          )}

          {phase === "prompting" && (
            <div className="mt-6">
              <p className="text-3xl font-bold text-stone-900">Listen… get ready to talk.</p>
              <p className="mt-1 text-xl text-stone-600">
                {language.ui.listenPrompt} {language.ui.getReady}
              </p>
              {promptSource === "bulbul" && (
                <p className="mt-2 text-base font-semibold text-stone-500">AI-generated voice</p>
              )}
              <button
                type="button"
                onClick={skipPrompt}
                className="mt-5 min-h-20 w-full rounded-2xl bg-stone-800 px-6 text-3xl font-bold text-white focus:outline-none focus-visible:ring-8 focus-visible:ring-amber-700"
              >
                Skip listening · {language.ui.skip}
              </button>
            </div>
          )}

          {phase === "recording" && (
            <div className="mt-6">
              <p className="text-3xl font-bold text-red-800" aria-live="polite">
                ● Recording… {fmt(elapsedSec)} <span className="text-xl font-semibold text-stone-600">(part {chapter} of {MAX_CHAPTERS})</span>
              </p>
              <p className="mt-1 text-xl text-stone-700">Tell the story of this photo now.</p>
              <button
                type="button"
                onClick={stopRecording}
                className="mt-5 min-h-24 w-full rounded-2xl bg-red-700 px-6 text-4xl font-extrabold text-white focus:outline-none focus-visible:ring-8 focus-visible:ring-stone-900"
              >
                Stop · {language.ui.stop}
              </button>
            </div>
          )}

          {(phase === "saving" || phase === "transcribing") && (
            <p className="mt-6 text-3xl font-bold text-stone-900" aria-live="polite">
              {phase === "saving" ? "Saving your voice…" : "Writing the words… your voice is already saved."}
            </p>
          )}

          {phase === "idle" && (
            <>
              {selectedStory && selectedStory.chapters.length > 0 && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => togglePlay(selected.id)}
                    className="min-h-24 w-full rounded-2xl bg-green-700 px-6 text-4xl font-extrabold text-white focus:outline-none focus-visible:ring-8 focus-visible:ring-stone-900"
                  >
                    {playingId === selected.id && isPlaying
                      ? `Stop listening · ${language.ui.stop}`
                      : `▶ Listen to story · ${language.ui.listenStory}`}
                  </button>
                  <p className="mt-3 text-lg font-semibold text-stone-700">{statusLabel(selectedStory)}</p>
                  {selectedStory.audioWarning && (
                    <p className="mt-1 text-lg text-red-800">
                      {selectedStory.audioWarning === "silent"
                        ? "This recording sounded very quiet."
                        : "This recording was very short."}
                    </p>
                  )}
                  {selectedStory.transcript && (
                    <div className="mt-4 rounded-2xl bg-amber-100 p-5">
                      <p className="text-base font-bold uppercase tracking-wide text-amber-900">
                        {selectedStory.mockTranscript ? "Mock transcript — AI-generated (prototype, not real)" : "AI-generated transcript"}
                      </p>
                      <p className="mt-2 text-2xl leading-relaxed text-stone-900">{selectedStory.transcript}</p>
                    </div>
                  )}
                  {selectedStory.status === "ai_failed" && (
                    <button
                      type="button"
                      onClick={() => void transcribeStory(selectedStory)}
                      className="mt-4 min-h-16 w-full rounded-2xl bg-stone-800 px-6 text-2xl font-bold text-white focus:outline-none focus-visible:ring-8 focus-visible:ring-amber-700"
                    >
                      Retry transcript · {language.ui.tryAgain}
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => void startRecordFlow(selected)}
                className="mt-6 min-h-24 w-full rounded-2xl bg-amber-700 px-6 text-4xl font-extrabold text-white focus:outline-none focus-visible:ring-8 focus-visible:ring-stone-900"
              >
                🎙 Tell a story · {language.ui.tellStory}
              </button>
              {selectedStory && (
                <p className="mt-2 text-base text-stone-500">Recording again replaces the previous story on this photo (prototype).</p>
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

      {/* Young side: language setup + find a story. Elder home stays tap-and-talk only. */}
      <section aria-label="Young side setup" className="mt-12 border-t-4 border-stone-300 pt-6">
        <p className="text-xl font-bold text-stone-800">Young side · Elder language</p>
        <p className="mt-1 text-base text-stone-600">
          Choose the language for the spoken prompt. Saved on this device. Default is Telugu.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5" role="group" aria-label="Elder language">
          {LANGUAGES.map((lang) => {
            const selectedLang = languageCode === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => chooseLanguage(lang.code)}
                aria-pressed={selectedLang}
                className={`min-h-16 rounded-2xl border-4 px-3 py-3 text-left focus:outline-none focus-visible:ring-8 focus-visible:ring-amber-700 ${
                  selectedLang ? "border-amber-800 bg-amber-100" : "border-stone-300 bg-white"
                }`}
              >
                <span className="block text-xl font-extrabold text-stone-900">{lang.nativeName}</span>
                <span className="block text-sm font-semibold text-stone-600">{lang.englishName}</span>
              </button>
            );
          })}
        </div>

        <label htmlFor="story-search" className="mt-8 block text-xl font-bold text-stone-800">
          Young side · Find a story
        </label>
        <input
          id="story-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a name or a word from a story…"
          className="mt-3 min-h-14 w-full rounded-2xl border-2 border-stone-400 bg-white px-4 text-xl text-stone-900 placeholder:text-stone-500 focus:border-amber-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-700"
        />
        <p className="mt-2 text-base text-stone-600">
          Prototype: recordings stay only on this device (browser storage). No account, no upload of photos.
        </p>
      </section>
    </main>
  );
}
