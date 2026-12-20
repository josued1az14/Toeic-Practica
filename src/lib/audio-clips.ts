import { asset } from "./asset";
import { clipKey, voiceFor } from "./tts-voices";
import type { AudioLine, Speaker } from "./types";

/**
 * MP3 con voces naturales generados en GitHub Actions (scripts/generate-audio.py).
 * public/audio/manifest.json lista los que existen; si falta alguno, se usa la voz del navegador.
 */
const PREF_KEY = "toeic-prep:clips";
let manifest: Set<string> | null = null;
let loading: Promise<void> | null = null;

export function loadClipManifest(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  loading ??= fetch(asset("/audio/manifest.json"))
    .then((r) => (r.ok ? r.json() : []))
    .then((keys: string[]) => {
      manifest = new Set(keys);
    })
    .catch(() => {
      manifest = new Set();
    });
  return loading;
}

/** Vuelve a pedir la lista de audios (botón "Reintentar" antes del Listening). */
export function reloadClipManifest(): Promise<void> {
  loading = null;
  return loadClipManifest();
}

// Se carga apenas se abre la página, para que esté listo antes del primer toque.
if (typeof window !== "undefined") void loadClipManifest();

export function clipsAvailable() {
  return (manifest?.size ?? 0) > 0;
}

export function clipsEnabled() {
  try {
    return window.localStorage.getItem(PREF_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setClipsEnabled(on: boolean) {
  try {
    window.localStorage.setItem(PREF_KEY, on ? "on" : "off");
  } catch {
    /* sin almacenamiento */
  }
}

/** URLs de los MP3 de cada línea, o null si falta alguno (entonces se usa la voz del navegador). */
export function clipUrls(lines: AudioLine[], speakers: Speaker[]): string[] | null {
  if (!manifest || manifest.size === 0 || !clipsEnabled()) return null;
  const urls: string[] = [];
  for (const line of lines) {
    const speaker = speakers.find((s) => s.id === line.speaker);
    if (!speaker) return null;
    const key = clipKey(voiceFor(speaker), line.text);
    if (!manifest.has(key)) return null;
    urls.push(asset(`/audio/${key}.mp3`));
  }
  return urls;
}
