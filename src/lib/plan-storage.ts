"use client";

import { useEffect, useState } from "react";

import { dayKey } from "@/lib/activity";

/** Minutos por día y tareas marcadas del plan semanal (las comparten Inicio y Mi preparación). */
export const MINUTES_KEY = "toeic-prep:plan-minutes";
export const DONE_KEY = "toeic-prep:plan-done";
export const taskKey = (d: Date, title: string) => `${dayKey(d)}|${title}`;

export function useStored<T>(key: string, fallback: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única del almacenamiento local
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* sin almacenamiento */
    }
  }, [key]);
  const set = (v: T) => {
    setValue(v);
    try {
      window.localStorage.setItem(key, JSON.stringify(v));
    } catch {
      /* sin almacenamiento */
    }
  };
  return [value, set];
}
