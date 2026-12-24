"use client";

import { useSyncExternalStore } from "react";

import { activity } from "./activity";
import type { Part, Section } from "./types";

/**
 * Progreso guardado en el navegador (localStorage). Sin cuentas ni base de datos.
 * Si el navegador bloquea el almacenamiento, la app sigue funcionando en memoria.
 */

export interface Attempt {
  id: string;
  testId: string;
  testTitle: string;
  section: Section;
  mode: "examen" | "practica";
  date: string; // ISO
  correct: number;
  total: number;
  estimated: number; // puntaje estimado de la sección (5–495) escalado a 100 preguntas
  byPart: Partial<Record<Part, { correct: number; total: number }>>;
  /** Desglose EV-01 (los intentos antiguos no lo tienen). */
  wrong?: number;
  omitted?: number;
  seconds?: number;
  /** Mismo id en Listening y Reading del examen completo: solo así se suma un total. */
  sessionId?: string;
  /** Ya habías visto estas preguntas: no cuenta para la tendencia de material nuevo (EX-03). */
  repeat?: boolean;
  interrupted?: boolean;
  scoringVersion?: string;
}

export interface Mistake {
  questionId: string;
  testId: string;
  part: Part;
  skill: string;
  chosen: string | null;
  date: string;
}

export interface Goal {
  target: number;
  examDate?: string;
}

export interface ProgressState {
  attempts: Attempt[];
  mistakes: Mistake[];
  /** ejercicios de Aprender completados: id → acertado */
  exercises: Record<string, boolean>;
  goal: Goal | null;
  /** 1 = las letras elegidas ya siguen el orden de opciones de dic 2026 (ver key-migration). */
  keyFix?: number;
}

const KEY = "toeic-prep:v1";
const EMPTY: ProgressState = { attempts: [], mistakes: [], exercises: {}, goal: null, keyFix: 1 };

/** Las opciones de los exámenes cambiaron de lugar: la letra que elegiste se traduce a la nueva. */
function normalize(raw: Partial<ProgressState>): ProgressState {
  const next = { ...EMPTY, ...raw };
  if (!raw.keyFix && raw.mistakes?.some((m) => m.chosen)) {
    next.keyFix = 0;
    void import("@/data/key-migration").then(({ KEY_MOVES }) =>
      update((s) =>
        s.keyFix
          ? s
          : {
              ...s,
              keyFix: 1,
              mistakes: s.mistakes.map((m) => {
                const move = KEY_MOVES[m.questionId];
                return move && m.chosen ? { ...m, chosen: move["ABCD".indexOf(m.chosen)] ?? m.chosen } : m;
              }),
            }
      )
    );
  }
  return next;
}

let state: ProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = normalize(JSON.parse(raw));
  } catch {
    state = EMPTY;
  }
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* almacenamiento no disponible: seguimos en memoria */
  }
}

function update(fn: (s: ProgressState) => ProgressState) {
  load();
  state = fn(state);
  save();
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

function getSnapshot() {
  load();
  return state;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export const progress = {
  get(): ProgressState {
    return getSnapshot();
  },
  /** Reemplaza todo el estado (importar respaldo). */
  replace(next: ProgressState) {
    update(() => normalize(next));
  },
  addAttempt(attempt: Attempt, mistakes: Mistake[], correctIds: string[]) {
    activity.add(attempt.seconds ?? 0, 0);
    update((s) => {
      // Quitamos de "errores" las preguntas que ahora contestaste bien y agregamos las nuevas.
      const fixed = new Set(correctIds);
      const newIds = new Set(mistakes.map((m) => m.questionId));
      const kept = s.mistakes.filter((m) => !fixed.has(m.questionId) && !newIds.has(m.questionId));
      return { ...s, attempts: [attempt, ...s.attempts].slice(0, 200), mistakes: [...mistakes, ...kept] };
    });
  },
  resolveMistake(questionId: string) {
    update((s) => ({ ...s, mistakes: s.mistakes.filter((m) => m.questionId !== questionId) }));
  },
  markExercise(id: string, correct: boolean) {
    activity.add(0, 1);
    update((s) => ({ ...s, exercises: { ...s.exercises, [id]: correct } }));
  },
  /** Resultado sin sumar actividad (el laboratorio ya la registra con su propio reloj). */
  markResult(id: string, correct: boolean) {
    update((s) => ({ ...s, exercises: { ...s.exercises, [id]: correct } }));
  },
  setGoal(goal: Goal | null) {
    update((s) => ({ ...s, goal }));
  },
  reset() {
    update(() => EMPTY);
  },
};

/**
 * Errores pendientes de todas las secciones, como los cuenta «Mis errores»: preguntas de simulacro
 * y diagnóstico más ejercicios de práctica, lecciones y laboratorio cuyo último intento falló.
 * Cada pregunta cuenta una vez.
 */
export function pendingMistakeIds(state: Pick<ProgressState, "mistakes" | "exercises">): Set<string> {
  const ids = new Set(state.mistakes.map((m) => m.questionId));
  for (const [id, ok] of Object.entries(state.exercises)) if (ok === false) ids.add(id);
  return ids;
}
