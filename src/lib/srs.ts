"use client";

import { useSyncExternalStore } from "react";

import { activity } from "./activity";

/**
 * Repaso espaciado con cajas de Leitner, guardado en el navegador.
 * Cada acierto sube la tarjeta de caja y la aleja en el tiempo; un fallo la regresa a la caja 1.
 */
export interface CardState {
  box: number; // 1–5
  due: number; // día (número de días desde 1970, hora local) en que toca repasar
}

export type SrsState = Record<string, CardState>;

/** Días hasta el siguiente repaso según la caja a la que sube la tarjeta. */
export const INTERVALS: Record<number, number> = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 15 };
export const MAX_BOX = 5;

const KEY = "toeic-prep:srs";
const EMPTY: SrsState = {};
let state: SrsState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

export function today(): number {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60_000) / 86_400_000);
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = JSON.parse(raw);
  } catch {
    state = EMPTY;
  }
}

function update(fn: (s: SrsState) => SrsState) {
  load();
  state = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* sin almacenamiento: seguimos en memoria */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useSrs(): SrsState {
  return useSyncExternalStore(subscribe, () => (load(), state), () => EMPTY);
}

export const srs = {
  /** "La sabía": sube de caja. "No la sabía": vuelve a la caja 1 y toca otra vez mañana. */
  answer(id: string, knew: boolean) {
    activity.add(0, 1);
    update((s) => {
      const prev = s[id]?.box ?? 0;
      const box = knew ? Math.min(prev + 1, MAX_BOX) : 1;
      return { ...s, [id]: { box, due: today() + (knew ? INTERVALS[box] : 1) } };
    });
  },
  reset() {
    update(() => ({}));
  },
};

export type CardStatus = "nueva" | "aprendiendo" | "repasando" | "dominada";

export function statusOf(card: CardState | undefined): CardStatus {
  if (!card) return "nueva";
  if (card.box >= MAX_BOX) return "dominada";
  if (card.box >= 3) return "repasando";
  return "aprendiendo";
}
