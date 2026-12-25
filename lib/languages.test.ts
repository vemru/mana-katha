import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LANGUAGES,
  getLanguage,
  isSupportedLanguage,
  promptText,
  resolveLanguage,
} from "./languages.ts";

describe("language catalog", () => {
  it("defaults to Telugu te-IN", () => {
    assert.equal(DEFAULT_LANGUAGE, "te-IN");
    assert.equal(resolveLanguage(undefined), "te-IN");
    assert.equal(resolveLanguage(""), "te-IN");
    assert.equal(resolveLanguage("not-a-language"), "te-IN");
  });

  it("includes only the 10 Bulbul Indian languages from Sarvam docs", () => {
    const codes = LANGUAGES.map((l) => l.code).sort();
    assert.deepEqual(codes, [
      "bn-IN",
      "gu-IN",
      "hi-IN",
      "kn-IN",
      "ml-IN",
      "mr-IN",
      "od-IN",
      "pa-IN",
      "ta-IN",
      "te-IN",
    ]);
    assert.equal(LANGUAGES.length, 10);
    assert.equal(isSupportedLanguage("en-IN"), false);
    assert.equal(isSupportedLanguage("as-IN"), false);
    assert.equal(isSupportedLanguage("or-IN"), false);
  });

  it("accepts a supported language and keeps Odia as od-IN for Bulbul and Saaras REST", () => {
    assert.equal(isSupportedLanguage("hi-IN"), true);
    assert.equal(resolveLanguage("hi-IN"), "hi-IN");
    assert.equal(getLanguage("od-IN").code, "od-IN");
    assert.equal(getLanguage("od-IN").speechLang, "or-IN");
  });

  it("returns a native-script story prompt for every supported language", () => {
    for (const lang of LANGUAGES) {
      const text = promptText(lang.code, "story");
      assert.ok(text.length > 8, `${lang.code} story prompt too short`);
      assert.ok(text.length <= 2500, `${lang.code} story prompt exceeds Bulbul 2500 char cap`);
    }
    const unique = new Set(LANGUAGES.map((lang) => promptText(lang.code, "story")));
    assert.equal(unique.size, 10);
    assert.equal(promptText("te-IN", "story"), "నమస్తే! ఈ ఫోటో గురించి మీ కథ చెప్పండి.");
    assert.notEqual(promptText("hi-IN", "story"), promptText("te-IN", "story"));
  });

  it("uses a stable localStorage key for the young-side language choice", () => {
    assert.equal(LANGUAGE_STORAGE_KEY, "mana-katha-language");
  });
});
