"use client";

import { useSyncExternalStore } from "react";

/** Tus oraciones de práctica con cada palabra (el paso "write down sentences" del profe). Se guardan en el navegador. */
const KEY = "toeic-prep:my-sentences";
const EMPTY: Record<string, string> = {};
let state = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
  } catch {
    state = EMPTY;
  }
}

export function useMySentences() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (load(), state),
    () => EMPTY
  );
}

export function saveSentence(id: string, text: string) {
  load();
  const next = { ...state };
  if (text.trim()) next[id] = text;
  else delete next[id];
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* sin almacenamiento */
  }
  listeners.forEach((l) => l());
}
