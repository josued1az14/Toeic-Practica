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
