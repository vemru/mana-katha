import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { saarasLanguageHint } from "./languages.ts";

describe("Saaras language hint", () => {
  it("passes the chosen Bulbul/Saaras REST code, defaulting to Telugu", () => {
    assert.equal(saarasLanguageHint("hi-IN"), "hi-IN");
    assert.equal(saarasLanguageHint("od-IN"), "od-IN");
    assert.equal(saarasLanguageHint("or-IN"), "te-IN");
    assert.equal(saarasLanguageHint(undefined), "te-IN");
  });
});
