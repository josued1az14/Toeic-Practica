"use client";

import { useSyncExternalStore } from "react";

/**
 * Registro diario de estudio (UX-01): segundos medidos (simulacros, diagnóstico, laboratorio)
 * y ejercicios resueltos (práctica, lecciones, repaso). Sirve para la racha y los minutos de la semana.
 */
export type ActivityState = Record<string, { s: number; n: number }>;

const KEY = "toeic-prep:activity";
const EMPTY: ActivityState = {};
let state: ActivityState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

export function dayKey(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = JSON.parse(window.localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    state = EMPTY;
  }
}

function write(next: ActivityState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* sin almacenamiento */
  }
  listeners.forEach((l) => l());
}

export const activity = {
  add(seconds: number, items = 0) {
    load();
    const k = dayKey();
    const cur = state[k] ?? { s: 0, n: 0 };
    write({ ...state, [k]: { s: cur.s + Math.max(0, Math.round(seconds)), n: cur.n + items } });
  },
  get(): ActivityState {
    load();
    return state;
  },
  replace(next: ActivityState) {
    load();
    write(next);
  },
};

export function useActivity(): ActivityState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (load(), state),
    () => EMPTY
  );
}

/** Días seguidos con estudio, contando hoy o, si hoy aún no estudias, desde ayer. */
export function streakOf(a: ActivityState): number {
  const d = new Date();
  if (!a[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (a[dayKey(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** Minutos medidos y ejercicios de los últimos 7 días. */
export function weekOf(a: ActivityState) {
  const d = new Date();
  let s = 0;
  let n = 0;
  for (let i = 0; i < 7; i++) {
    const day = a[dayKey(d)];
    if (day) {
      s += day.s;
      n += day.n;
    }
    d.setDate(d.getDate() - 1);
  }
  return { minutes: Math.round(s / 60), items: n };
}
