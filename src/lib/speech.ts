"use client";

import type { Accent, AudioLine, Speaker } from "./types";

/**
 * Audio con la voz del navegador (Web Speech API). Sin MP3, sin servidor.
 * Cada hablante recibe una voz distinta según su acento y género,
 * como en el TOEIC real (EE. UU., Reino Unido, Australia y Canadá).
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
  "male", "daniel", "alex", "fred", "lee", "oliver", "arthur", "george", "david", "mark",
  "james", "guy", "ryan", "thomas", "william", "brian", "matthew", "russell", "rishi",
  "aaron", "gordon", "google uk english male",
];

function guessGender(v: SpeechSynthesisVoice): "male" | "female" | "unknown" {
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

/** Asigna una voz a cada hablante intentando no repetir la misma voz. */
export function planVoices(speakers: Speaker[], voices: SpeechSynthesisVoice[]): Record<string, VoicePlan> {
  const english = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("en"));
  const used = new Set<string>();
  const plan: Record<string, VoicePlan> = {};

  for (const sp of speakers) {
    const langs = LANG[sp.accent].map((l) => l.toLowerCase());
    const byLang = english.filter((v) => langs.includes(v.lang.toLowerCase().replace("_", "-")));
    const pool = byLang.length ? byLang : english;
    const ranked = [
      ...pool.filter((v) => guessGender(v) === sp.gender),
      ...pool.filter((v) => guessGender(v) === "unknown"),
      ...pool,
    ];
    const voice = ranked.find((v) => !used.has(v.voiceURI)) ?? ranked[0] ?? null;
    if (voice) used.add(voice.voiceURI);
    // Sin voz del género correcto (o sin voces), cambiamos el tono para diferenciar hablantes.
    const matches = voice ? guessGender(voice) === sp.gender : false;
    const pitch = matches ? 1 : sp.gender === "female" ? 1.2 : 0.85;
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
}

export interface PlayOptions {
  rate?: number;
  pauseMs?: number;
  onLine?: (index: number) => void;
  /** Se llama si el navegador no empezó a hablar (bloqueado o sin voces). */
  onBlocked?: () => void;
}

/**
 * Reproduce un guion completo, línea por línea, con pausas naturales.
 * IMPORTANTE: llámala directamente desde el clic, sin "await" antes.
 */
export function playScript(lines: AudioLine[], speakers: Speaker[], opts: PlayOptions = {}): Promise<void> {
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
      u.onend = () => setTimeout(next, endOfLine ? pause : 60);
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
