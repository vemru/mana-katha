/** Saaras REST accepts container types such as audio/webm and audio/mp4.
 * Browser MediaRecorder often appends codecs (audio/webm;codecs=opus), and
 * IndexedDB can drop Blob.type after reload. Normalize before upload. */

export type AudioContainer = "webm" | "ogg" | "mp4" | "wav" | "aac";

const CONTAINER_MIME: Record<AudioContainer, string> = {
  webm: "audio/webm",
  ogg: "audio/ogg",
  mp4: "audio/mp4",
  wav: "audio/wav",
  aac: "audio/aac",
};

const CONTAINER_EXT: Record<AudioContainer, string> = {
  webm: "webm",
  ogg: "ogg",
  mp4: "mp4",
  wav: "wav",
  aac: "aac",
};

export function stripCodecs(mime: string | undefined | null): string {
  return (mime ?? "").split(";")[0]?.trim().toLowerCase() ?? "";
}

export function containerFromMime(mime: string | undefined | null): AudioContainer | null {
  const base = stripCodecs(mime);
  if (!base) return null;
  if (base.includes("webm")) return "webm";
  if (base.includes("ogg") || base.includes("opus")) return "ogg";
  if (base.includes("mp4") || base.includes("m4a") || base.includes("aac")) {
    return base.includes("aac") && !base.includes("mp4") ? "aac" : "mp4";
  }
  if (base.includes("wav") || base.includes("wave")) return "wav";
  return null;
}

export function sniffAudioContainer(bytes: Uint8Array): AudioContainer | null {
  if (bytes.length >= 4 && bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    return "webm";
  }
  if (bytes.length >= 4 && bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) {
    return "ogg";
  }
  if (
    bytes.length >= 8 &&
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70
  ) {
    return "mp4";
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x41 &&
    bytes[10] === 0x56 &&
    bytes[11] === 0x45
  ) {
    return "wav";
  }
  return null;
}

export function mimeForContainer(container: AudioContainer): string {
  return CONTAINER_MIME[container];
}

export function extForContainer(container: AudioContainer): string {
  return CONTAINER_EXT[container];
}

export function resolveAudioContainer(
  bytes: Uint8Array,
  mimeHint?: string | null,
): AudioContainer {
  return sniffAudioContainer(bytes) ?? containerFromMime(mimeHint) ?? "webm";
}

export async function fileForSaaras(
  blob: Blob,
  filenameStem: string,
  mimeHint?: string | null,
): Promise<File> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const container = resolveAudioContainer(bytes, blob.type || mimeHint);
  const mime = mimeForContainer(container);
  const ext = extForContainer(container);
  return new File([bytes], `${filenameStem}.${ext}`, { type: mime });
}
