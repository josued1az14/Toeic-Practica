import type { Speaker } from "./types";

/**
 * Voces naturales de Kokoro (modelo abierto de texto a voz) para los MP3 que se generan en
 * GitHub Actions. El navegador y el script usan esta misma tabla, así que los nombres de archivo coinciden.
 * Prefijo: a = inglés de EE. UU., b = inglés británico; f = mujer, m = hombre.
 * Kokoro no tiene acento australiano ni canadiense: se usan voces británicas y estadounidenses.
 */
export const NARRATOR_VOICE = "af_heart";

const POOLS: Record<Speaker["accent"], Record<Speaker["gender"], string[]>> = {
  US: { female: ["af_bella", "af_sarah", "af_nova", "af_kore", "af_aoede"], male: ["am_michael", "am_fenrir", "am_puck", "am_echo"] },
  GB: { female: ["bf_emma", "bf_isabella", "bf_alice", "bf_lily"], male: ["bm_fable", "bm_daniel", "bm_george"] },
  AU: { female: ["bf_isabella", "bf_emma", "bf_lily", "bf_alice"], male: ["bm_daniel", "bm_fable"] },
  CA: { female: ["af_sarah", "af_nova", "af_bella", "af_aoede", "af_kore"], male: ["am_puck", "am_michael", "am_fenrir", "am_echo"] },
};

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

/**
 * Da una voz distinta a cada hablante según la conversación (seed): así cada audio suena con
 * otras personas, y dos hablantes de la misma conversación nunca comparten voz.
 */
export function assignVoices(speakers: Speaker[], seed: string): Speaker[] {
  const used = new Set<string>([NARRATOR_VOICE]);
  return speakers.map((s) => {
    const all = POOLS[s.accent]?.[s.gender] ?? POOLS.US[s.gender];
    const free = all.filter((v) => !used.has(v));
    const pool = free.length ? free : all;
    const voice = pool[cyrb53(`${seed}|${s.id}`) % pool.length];
    used.add(voice);
    return { ...s, voice };
  });
}

export function voiceFor(speaker: Speaker): string {
  if (speaker.voice) return speaker.voice;
  if (speaker.id === "narrator") return NARRATOR_VOICE;
  return (POOLS[speaker.accent]?.[speaker.gender] ?? POOLS.US[speaker.gender])[0];
}

/** Nombre del archivo MP3 de una línea: depende de la voz y del texto. */
export const clipKey = (voice: string, text: string) => cyrb53(`${voice}|${text.trim()}`).toString(36);

/**
 * Acento que de verdad suena en la grabación. Los hablantes marcados AU y CA se graban con voces
 * británicas y estadounidenses de Kokoro, así que la etiqueta visible dice lo que se escucha.
 */
export function recordedAccent(accent: Speaker["accent"]): "EE. UU." | "Reino Unido" {
  return accent === "GB" || accent === "AU" ? "Reino Unido" : "EE. UU.";
}
