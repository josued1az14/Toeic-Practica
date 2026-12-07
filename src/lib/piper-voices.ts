import type { Speaker } from "./types";

/**
 * Voces naturales de Piper (https://github.com/rhasspy/piper) que se usan para generar los MP3
 * en GitHub Actions. El navegador y el script de generación usan esta misma tabla, así que el
 * nombre de cada archivo coincide en los dos lados.
 * Piper no tiene voces de Australia ni de Canadá: se usan voces británicas y estadounidenses distintas.
 */
export const NARRATOR_VOICE = "en_US-lessac-medium";

const PIPER: Record<Speaker["accent"], Record<Speaker["gender"], [string, string]>> = {
  US: { female: ["en_US-amy-medium", "en_US-kristin-medium"], male: ["en_US-ryan-medium", "en_US-joe-medium"] },
  GB: { female: ["en_GB-jenny_dioco-medium", "en_GB-cori-medium"], male: ["en_GB-alan-medium", "en_GB-northern_english_male-medium"] },
  AU: { female: ["en_GB-cori-medium", "en_GB-jenny_dioco-medium"], male: ["en_GB-northern_english_male-medium", "en_GB-northern_english_male-medium"] },
  CA: { female: ["en_US-hfc_female-medium", "en_US-kristin-medium"], male: ["en_US-hfc_male-medium", "en_US-joe-medium"] },
};

export function piperVoiceFor(speaker: Speaker): string {
  if (speaker.id === "narrator") return NARRATOR_VOICE;
  // "m2", "w2", "q2", "r2": segunda voz del mismo acento y género, para que no suenen igual.
  const second = /2$/.test(speaker.id) ? 1 : 0;
  return PIPER[speaker.accent]?.[speaker.gender]?.[second] ?? NARRATOR_VOICE;
}

/** Hash cyrb53: rápido, estable y sin dependencias. */
function cyrb53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/** Nombre del archivo MP3 de una línea: depende de la voz y del texto. */
export const clipKey = (voice: string, text: string) => cyrb53(`${voice}|${text.trim()}`).toString(36);
