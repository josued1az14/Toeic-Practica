"use client";

import { KEY_MOVES } from "@/data/key-migration";
import type { Choice } from "./types";

/**
 * Intento en curso, guardado en el navegador para poder recuperarlo si se recarga la página,
 * se cierra la pestaña o se corta la conexión (prueba de integridad del PDR).
 */
export interface SectionDone {
  testId: string;
  answers: Record<string, Choice>;
  seconds: number;
  pageSeconds: Record<string, number>;
}

export interface SavedSession {
  id: string;
  /** Una sección, o Listening y luego Reading en el examen completo. */
  testIds: string[];
  sectionIndex: number;
  mode: "examen" | "practica";
  timer: boolean;
  voiceRate: string;
  /** Fracción de preguntas ya vistas en intentos anteriores (0 = primer intento con material nuevo). */
  exposure: number;
  done: SectionDone[];
  answers: Record<string, Choice>;
  index: number;
  /** Hora límite de Reading (ms desde 1970): el reloj no se detiene al cambiar de pestaña. */
  deadline?: number;
  pageSeconds: Record<string, number>;
  startedAt: number;
  interrupted?: boolean;
  /** Ya se entregó: evita dobles entregas. */
  submitted?: boolean;
  /** 1 = respuestas con el orden de opciones de dic 2026. */
  keyFix?: number;
}

const fix = (answers: Record<string, Choice>) =>
  Object.fromEntries(Object.entries(answers).map(([id, c]) => [id, (KEY_MOVES[id]?.["ABCD".indexOf(c)] as Choice | undefined) ?? c]));

const KEY = "toeic-prep:session";

export const examSession = {
  load(): SavedSession | null {
    try {
      const s = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as SavedSession | null;
      if (!s || s.submitted) return null;
      if (!s.keyFix) return { ...s, keyFix: 1, answers: fix(s.answers), done: s.done.map((d) => ({ ...d, answers: fix(d.answers) })) };
      return s;
    } catch {
      return null;
    }
  },
  save(s: SavedSession) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ ...s, keyFix: 1 }));
    } catch {
      /* sin almacenamiento: el intento sigue en memoria */
    }
  },
  clear() {
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* nada */
    }
  },
};

export const newSessionId = () => `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
