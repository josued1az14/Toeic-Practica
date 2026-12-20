"use client";

import { clipUrls } from "./audio-clips";
import type { Accent, AudioLine, Speaker } from "./types";

/**
 * Audio con la voz del navegador (Web Speech API). Sin MP3, sin servidor.
 * Cada hablante recibe una voz distinta según su acento y género,
 * como en el TOEIC real (el examen usa EE. UU., Reino Unido, Australia y Canadá; aquí depende de las voces del dispositivo).
 *
 * Notas de compatibilidad (importantes en celulares):
 * - iPhone/Safari y varios navegadores de Android solo permiten hablar si la primera
 *   llamada a speak() ocurre DENTRO del toque del usuario, sin esperas antes.
 *   Por eso playScript() habla la primera frase de forma síncrona.
 * - Chrome corta los textos largos (~15 s), así que dividimos en oraciones.
 * - Si el navegador no reproduce nada, avisamos con onBlocked para mostrar ayuda.
 */

const LANG: Record<Accent, string[]> = {
  US: ["en-US"],
  GB: ["en-GB"],
  AU: ["en-AU"],
  CA: ["en-CA", "en-US"],
};

// Nombres comunes de voces femeninas en Windows, macOS, iOS, Android y Chrome.
const FEMALE_HINTS = [
  "female", "woman", "samantha", "karen", "moira", "tessa", "serena", "victoria", "zira",
  "hazel", "susan", "libby", "sonia", "natasha", "jenny", "aria", "catherine", "allison",
  "ava", "kate", "fiona", "emma", "olivia", "amy", "joanna", "salli", "kimberly", "linda",
  "heather", "clara", "nicky", "martha", "google uk english female", "google us english",
];
const MALE_HINTS = [
  "male", "daniel", "alex", "lee", "oliver", "arthur", "george", "david", "mark",
  "james", "guy", "ryan", "thomas", "william", "brian", "matthew", "russell", "rishi",
  "aaron", "gordon", "liam", "davis", "tony", "jason", "andrew", "christopher", "eric",
  "roger", "steffan", "evan", "nathan", "tom", "google uk english male",
];

/** Voces "de juguete" o muy antiguas que suenan robóticas: nunca se eligen. */
const NOVELTY = [
  "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "good news", "jester",
  "organ", "superstar", "trinoids", "whisper", "wobble", "zarvox", "fred", "junior", "ralph",
  "kathy", "princess", "deranged", "hysterical", "espeak", "compact",
];

/** Voces "Eloquence" del iPhone: entendibles pero muy robóticas. Se usan solo si no hay otra. */
const ELOQUENCE = ["eddy", "flo", "grandma", "grandpa", "reed", "rocko", "sandy", "shelley"];

/** Puntaje de naturalidad: las voces "Natural", "Premium", "Enhanced" o de Google suenan mucho mejor. */
export function voiceQuality(v: SpeechSynthesisVoice): number {
  const n = v.name.toLowerCase();
  let q = 0;
  if (/natural|neural/.test(n)) q += 50;
  if (/premium/.test(n)) q += 45;
  if (/siri/.test(n)) q += 40;
  if (/enhanced|mejorada|mejorado/.test(n)) q += 35;
  if (/^google/.test(n)) q += 25;
  if (/online/.test(n)) q += 20;
  if (!v.localService) q += 5;
  if (ELOQUENCE.some((x) => n.startsWith(x) || n.includes(`eloquence`))) q -= 30;
  if (/^(samantha|daniel|karen|moira|tessa|rishi|serena|alex|ava|allison|tom|susan)\b/.test(n)) q += 10;
  if (NOVELTY.some((x) => n.includes(x))) q -= 100;
  return q;
}

export function isNovelty(v: SpeechSynthesisVoice) {
  return voiceQuality(v) < -50;
}

/* ---------- Voces preferidas (las elige el usuario en /voces) ---------- */
const PREF_KEY = "toeic-prep:voices";
export interface VoicePrefs {
  female?: string; // voiceURI
  male?: string;
}
export function getVoicePrefs(): VoicePrefs {
  try {
    return JSON.parse(window.localStorage.getItem(PREF_KEY) ?? "{}");
  } catch {
    return {};
  }
}
export function setVoicePrefs(prefs: VoicePrefs) {
  try {
    window.localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  } catch {
    /* sin almacenamiento: se usa la elección automática */
  }
}

export function guessGender(v: SpeechSynthesisVoice): "male" | "female" | "unknown" {
  const name = v.name.toLowerCase();
  if (FEMALE_HINTS.some((h) => name.includes(h)) && !name.includes("male ")) return "female";
  if (MALE_HINTS.some((h) => name.includes(h))) return "male";
  return "unknown";
}

export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

let voicesPromise: Promise<SpeechSynthesisVoice[]> | null = null;

/** Precarga las voces (en algunos navegadores la lista llega tarde). */
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechSupported()) return Promise.resolve([]);
  if (voicesPromise) return voicesPromise;
  voicesPromise = new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const now = synth.getVoices();
    if (now.length) return resolve(now);
    const done = () => resolve(synth.getVoices());
    synth.addEventListener?.("voiceschanged", done, { once: true });
    setTimeout(done, 1500); // algunos navegadores nunca disparan el evento
  });
  return voicesPromise;
}

interface VoicePlan {
  voice: SpeechSynthesisVoice | null;
  pitch: number;
}

/** Lista de voces en inglés ordenadas de la más natural a la menos natural (sin voces de juguete). */
export function englishVoices(voices: SpeechSynthesisVoice[]) {
  return voices
    .filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("en") && !isNovelty(v))
    .sort((a, b) => voiceQuality(b) - voiceQuality(a));
}

/**
 * Asigna una voz a cada hablante: primero la preferida del usuario, luego la más natural
 * del acento y género correctos, sin repetir voces. El tono solo se ajusta un poco
 * cuando no hay suficientes voces distintas (cambiar mucho el tono suena robótico).
 */
export function planVoices(speakers: Speaker[], voices: SpeechSynthesisVoice[]): Record<string, VoicePlan> {
  const english = englishVoices(voices);
  const prefs = typeof window !== "undefined" ? getVoicePrefs() : {};
  const used = new Set<string>();
  const plan: Record<string, VoicePlan> = {};

  for (const sp of speakers) {
    const langs = LANG[sp.accent].map((l) => l.toLowerCase());
    const sameLang = (v: SpeechSynthesisVoice) => langs.includes(v.lang.toLowerCase().replace("_", "-"));
    const sameGender = (v: SpeechSynthesisVoice) => guessGender(v) === sp.gender;
    const preferred = english.find((v) => v.voiceURI === prefs[sp.gender]);
    const ranked = [
      ...(preferred ? [preferred] : []),
      ...english.filter((v) => sameLang(v) && sameGender(v)),
      ...english.filter((v) => sameGender(v)),
      ...english.filter((v) => sameLang(v) && guessGender(v) === "unknown"),
      ...english.filter((v) => guessGender(v) === "unknown"),
      ...english,
    ];
    const fresh = ranked.find((v) => !used.has(v.voiceURI));
    const voice = fresh ?? ranked[0] ?? null;
    if (voice) used.add(voice.voiceURI);
    const genderOk = voice ? guessGender(voice) === sp.gender : false;
    // Solo un ajuste leve si tuvimos que repetir voz o usar una del otro género.
    const pitch = fresh && genderOk ? 1 : sp.gender === "female" ? 1.1 : 0.9;
    plan[sp.id] = { voice, pitch };
  }
  return plan;
}

const ABBREVIATION = /\b(Mr|Ms|Mrs|Dr|St|Jr|vs|etc|[A-Z])\.$|\b[AP]\.M\.$/;

/** Divide un texto en oraciones cortas (Chrome corta los textos largos). */
export function splitSentences(text: string): string[] {
  const parts = text.split(/(?<=[.!?])\s+/);
  const out: string[] = [];
  for (const p of parts) {
    const prev = out[out.length - 1];
    if (prev !== undefined && ABBREVIATION.test(prev)) out[out.length - 1] = `${prev} ${p}`;
    else out.push(p);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

let session = 0;

export function stopSpeech() {
  session++;
  if (isSpeechSupported()) window.speechSynthesis.cancel();
  if (audioEl) {
    audioEl.onended = null;
    audioEl.pause();
  }
}

export interface PlayOptions {
  /** Usar siempre la voz del dispositivo (para probar voces en /voces). */
  deviceVoice?: boolean;
  rate?: number;
  pauseMs?: number;
  /** Respetar las pausas de cada línea (pauseAfter): tiempo para responder en el simulacro estricto. */
  linePauses?: boolean;
  onLine?: (index: number) => void;
  /** Se llama si el navegador no empezó a hablar (bloqueado o sin voces). */
  onBlocked?: () => void;
}

/**
 * Reproduce un guion completo, línea por línea, con pausas naturales.
 * IMPORTANTE: llámala directamente desde el clic, sin "await" antes.
 */
let audioEl: HTMLAudioElement | null = null;

/** Reproduce los MP3 uno tras otro en un solo elemento <audio> (así el iPhone lo permite tras el primer toque). */
function playClips(urls: string[], opts: PlayOptions, pauses: (number | undefined)[] = []): Promise<void> {
  const my = ++session;
  if (isSpeechSupported()) window.speechSynthesis.cancel();
  audioEl ??= new Audio();
  const el = audioEl;
  // La velocidad "normal" (0.95) equivale a la grabación original.
  const speed = Math.min(1.2, Math.max(0.8, (opts.rate ?? 0.95) / 0.95));
  const pause = opts.pauseMs ?? 450;
  return new Promise<void>((resolve) => {
    let i = 0;
    let started = false;
    const next = () => {
      if (my !== session) return resolve();
      if (i >= urls.length) {
        opts.onLine?.(-1);
        return resolve();
      }
      const idx = i++;
      opts.onLine?.(idx);
      el.src = urls[idx];
      el.playbackRate = speed;
      el.onended = () => setTimeout(next, (opts.linePauses && pauses[idx]) || pause);
      el.onerror = () => setTimeout(next, 0);
      el.play()
        .then(() => {
          started = true;
        })
        .catch((err: DOMException) => {
          if (my !== session) return resolve();
          if (err.name === "NotAllowedError" && !started) {
            opts.onBlocked?.();
            return resolve();
          }
          if (err.name !== "AbortError") setTimeout(next, 0);
        });
    };
    next(); // dentro del toque
  });
}

export function playScript(lines: AudioLine[], speakers: Speaker[], opts: PlayOptions = {}): Promise<void> {
  const urls = opts.deviceVoice ? null : clipUrls(lines, speakers);
  if (urls) return playClips(urls, opts, lines.map((l) => l.pauseAfter));
  if (!isSpeechSupported()) {
    opts.onBlocked?.();
    return Promise.resolve();
  }
  const synth = window.speechSynthesis;
  const my = ++session;
  if (synth.speaking || synth.pending) synth.cancel();

  // Voces disponibles ahora mismo (sin esperar). Si aún no cargan, se usa el idioma por defecto
  // y se precargan para la próxima vez.
  const voices = synth.getVoices();
  if (!voices.length) void loadVoices();
  else voicesPromise ??= Promise.resolve(voices);
  const plan = planVoices(speakers, voices);
  const rate = opts.rate ?? 0.95;
  const pause = opts.pauseMs ?? 450;

  const chunks = lines.flatMap((l, line) => splitSentences(l.text).map((text) => ({ text, speaker: l.speaker, line })));

  return new Promise<void>((resolve) => {
    let i = 0;
    let started = false;

    const finish = () => {
      opts.onLine?.(-1);
      resolve();
    };

    const next = () => {
      if (my !== session) return resolve(); // se detuvo o empezó otro audio
      if (i >= chunks.length) return finish();
      const c = chunks[i++];
      const endOfLine = i >= chunks.length || chunks[i].line !== c.line;
      opts.onLine?.(c.line);

      const u = new SpeechSynthesisUtterance(c.text);
      const p = plan[c.speaker];
      if (p?.voice) {
        u.voice = p.voice;
        u.lang = p.voice.lang;
      } else {
        u.lang = "en-US";
      }
      u.pitch = p?.pitch ?? 1;
      u.rate = rate;
      u.onstart = () => {
        started = true;
      };
      u.onend = () => setTimeout(next, endOfLine ? (opts.linePauses && lines[c.line].pauseAfter) || pause : 60);
      u.onerror = (e) => {
        const err = (e as SpeechSynthesisErrorEvent).error;
        if (err === "interrupted" || err === "canceled") return resolve();
        if (err === "not-allowed" && !started) {
          opts.onBlocked?.();
          return resolve();
        }
        setTimeout(next, 0);
      };
      synth.speak(u);
      if (synth.paused) synth.resume();
    };

    // La primera frase se habla AHORA, dentro del clic (requisito de iPhone y Android).
    next();

    // Si en 3 segundos no empezó a sonar, el navegador lo está bloqueando.
    setTimeout(() => {
      if (my === session && !started && !synth.speaking) {
        opts.onBlocked?.();
        stopSpeech();
        resolve();
      }
    }, 3000);
  });
}

/** Narrador neutral para instrucciones y ejercicios cortos. */
export const NARRATOR: Speaker = { id: "narrator", label: "Narrator", accent: "US", gender: "female" };
export const ALT_VOICE: Speaker = { id: "alt", label: "Speaker", accent: "GB", gender: "male" };
