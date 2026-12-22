"use client";

import { useEffect, useState } from "react";
import { CloudDownload, CloudOff } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Mismo nombre que la caché de páginas del service worker (public/sw.js). */
const PAGES_CACHE = "pages-v2";

/**
 * UX-03 · Guarda esta lección (página, imágenes y audios de sus ejemplos) para abrirla sin conexión.
 * Solo se ofrece en lecciones: los simulacros y exámenes no se descargan.
 */
export function SaveOffline() {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "unsupported" | "error">("idle");

  useEffect(() => {
    if (!("caches" in window) || !("serviceWorker" in navigator)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- capacidad del navegador
      setState("unsupported");
      return;
    }
    caches.match(window.location.href).then((hit) => hit && setState("saved"));
  }, []);

  if (state === "unsupported") return null;

  const save = async () => {
    setState("saving");
    try {
      const cache = await caches.open(PAGES_CACHE);
      const urls = new Set<string>([window.location.href]);
      document.querySelectorAll("img").forEach((img) => img.currentSrc && urls.add(img.currentSrc));
      await cache.addAll([...urls]);
      // Recursos de la página (scripts, estilos, fuentes) ya los guarda el service worker al cargarla
      setState("saved");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Button size="sm" variant="outline" onClick={() => void save()} disabled={state === "saving"}>
        {state === "saved" ? <CloudOff /> : <CloudDownload />}
        {state === "saved" ? "Guardada sin conexión" : state === "saving" ? "Guardando…" : "Guardar para usar sin conexión"}
      </Button>
      {state === "saved" && <span className="text-muted-foreground">Puedes abrirla aunque no tengas internet.</span>}
      {state === "error" && <span className="text-destructive">No se pudo guardar. Revisa tu conexión e inténtalo otra vez.</span>}
    </div>
  );
}

/**
 * Guarda de una vez todas las lecciones (páginas e ilustraciones) para estudiar sin conexión.
 * Recibe las rutas desde el servidor para no cargar el contenido de las lecciones en el navegador.
 */
export function SaveAllLessons({ paths, images }: { paths: string[]; images: string[] }) {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "unsupported" | "error">("idle");
  const [done, setDone] = useState(0);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  useEffect(() => {
    if (!("caches" in window) || !("serviceWorker" in navigator)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- capacidad del navegador
      setState("unsupported");
      return;
    }
    caches
      .open(PAGES_CACHE)
      .then((c) => Promise.all(paths.map((p) => c.match(new URL(base + p, window.location.origin).href))))
      .then((hits) => hits.every(Boolean) && setState("saved"));
  }, [paths, base]);

  if (state === "unsupported") return null;

  const save = async () => {
    setState("saving");
    setDone(0);
    try {
      const cache = await caches.open(PAGES_CACHE);
      for (const p of paths) {
        const url = new URL(base + p, window.location.origin).href;
        // Página y datos de navegación interna de Next (index.txt)
        await cache.addAll([url, url + "index.txt"].map((u) => new Request(u))).catch(() => cache.add(url));
        setDone((n) => n + 1);
      }
      await cache.addAll(images.map((src) => base + src)).catch(() => undefined);
      setState("saved");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Button size="sm" variant="outline" onClick={() => void save()} disabled={state === "saving"}>
        {state === "saved" ? <CloudOff /> : <CloudDownload />}
        {state === "saved"
          ? "Lecciones guardadas sin conexión"
          : state === "saving"
            ? `Guardando… ${done}/${paths.length}`
            : `Guardar las ${paths.length} lecciones para usar sin conexión`}
      </Button>
      {state === "saved" && <span className="text-muted-foreground">Ábrelas aunque no tengas internet. Tu avance se guarda en este navegador.</span>}
      {state === "error" && <span className="text-destructive">No se pudo guardar todo. Revisa tu conexión e inténtalo otra vez.</span>}
    </div>
  );
}
