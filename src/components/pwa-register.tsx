"use client";

import { useEffect } from "react";

import { asset } from "@/lib/asset";

/** UX-03 · Registra el service worker: la web abre sin conexión y guarda los audios que ya escuchaste. */
export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register(asset("/sw.js"), { scope: asset("/") }).catch(() => {
      /* sin service worker: la web funciona igual en línea */
    });
  }, []);
  return null;
}
