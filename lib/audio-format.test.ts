import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  containerFromMime,
  fileForSaaras,
  resolveAudioContainer,
  sniffAudioContainer,
  stripCodecs,
} from "./audio-format.ts";

describe("Saaras upload audio format", () => {
  it("strips MediaRecorder codec parameters", () => {
    assert.equal(stripCodecs("audio/webm;codecs=opus"), "audio/webm");
    assert.equal(containerFromMime("audio/webm;codecs=opus"), "webm");
    assert.equal(containerFromMime("audio/mp4"), "mp4");
  });

  it("sniffs WebM, Ogg, MP4, and WAV magic bytes", () => {
    assert.equal(sniffAudioContainer(Uint8Array.of(0x1a, 0x45, 0xdf, 0xa3, 0x00)), "webm");
    assert.equal(sniffAudioContainer(Uint8Array.of(0x4f, 0x67, 0x67, 0x53)), "ogg");
    const mp4 = new Uint8Array(12);
    mp4.set([0x66, 0x74, 0x79, 0x70], 4);
    assert.equal(sniffAudioContainer(mp4), "mp4");
    const wav = new Uint8Array(12);
    wav.set([0x52, 0x49, 0x46, 0x46], 0);
    wav.set([0x57, 0x41, 0x56, 0x45], 8);
    assert.equal(sniffAudioContainer(wav), "wav");
  });

  it("prefers sniffed bytes when IndexedDB drops the MIME type", () => {
    const mp4 = new Uint8Array(12);
    mp4.set([0x66, 0x74, 0x79, 0x70], 4);
    assert.equal(resolveAudioContainer(mp4, ""), "mp4");
    assert.equal(resolveAudioContainer(mp4, "audio/webm"), "mp4");
  });

  it("builds a Saaras file with a plain container MIME and matching extension", async () => {
    const bytes = Uint8Array.of(0x1a, 0x45, 0xdf, 0xa3, 1, 2, 3);
    const blob = new Blob([bytes], { type: "audio/webm;codecs=opus" });
    const file = await fileForSaaras(blob, "chapter-1", "audio/webm;codecs=opus");
    assert.equal(file.name, "chapter-1.webm");
    assert.equal(file.type, "audio/webm");
    assert.equal(file.size, bytes.length);
  });
});
