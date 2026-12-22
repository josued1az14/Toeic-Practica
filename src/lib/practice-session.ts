"use client";

import { useSyncExternalStore } from "react";

/**
 * Sesiones cortas de práctica (10, 20, 30 o 50 preguntas), una por parte.
 * Se guardan en el navegador para que puedas salir a mitad y retomar con tus respuestas.
 */
export interface PracticeSession {
  id: string;
  part: number;
  /** Cómo se armó: "nuevas", "falladas", "aleatorias", "habilidad", "enlace". */
  kind: string;
  /** Texto corto para el encabezado, p. ej. "10 nuevas · meta 785". */
  label: string;
  ids: string[];
  answers: Record<string, number>;
  created: string;
}

type Store = Record<string, PracticeSession>;

const KEY = "toeic-prep:practice-sessions:v1";
let store: Store = {};
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    store = JSON.parse(window.localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    store = {};
  }
}

function write(next: Store) {
  store = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* sin almacenamiento: la sesión vive en memoria */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

const EMPTY: Store = {};
function snapshot() {
  load();
  return store;
}

export function useSessions(): Store {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export const practiceSessions = {
  start(part: number, kind: string, label: string, ids: string[]) {
    load();
    const s: PracticeSession = { id: `${part}-${Date.now().toString(36)}`, part, kind, label, ids, answers: {}, created: new Date().toISOString() };
    write({ ...store, [part]: s });
    return s;
  },
  answer(part: number, id: string, choice: number) {
    load();
    const s = store[part];
    if (!s) return;
    write({ ...store, [part]: { ...s, answers: { ...s.answers, [id]: choice } } });
  },
  clearAnswer(part: number, id: string) {
    load();
    const s = store[part];
    if (!s) return;
    const answers = { ...s.answers };
    delete answers[id];
    write({ ...store, [part]: { ...s, answers } });
  },
  end(part: number) {
    load();
    const next = { ...store };
    delete next[part];
    write(next);
  },
};

/** Mezcla estable para una semilla (misma sesión, mismo orden). */
export function shuffle<T>(items: T[], seed: number): T[] {
  const a = [...items];
  let x = seed >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    const j = (x >>> 0) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
