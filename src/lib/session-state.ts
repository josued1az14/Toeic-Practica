"use client";

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Estado que sobrevive mientras la pestaña del navegador siga abierta (sessionStorage):
 * sirve para no perder un ejercicio a medias al cambiar de actividad o de página.
 * Se lee después de montar para no romper la hidratación del HTML estático.
 */
export function useSessionState<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* sin almacenamiento: se queda en memoria */
    }
    loaded.current = true;
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignorar */
    }
  }, [key, value]);

  return [value, setValue, ready];
}
