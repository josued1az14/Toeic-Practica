"use client";

import { useCallback, useEffect, useState } from "react";
import { CloudDownload, CloudOff } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Mismo nombre que la caché de páginas del service worker (public/sw.js). */
const PAGES_CACHE = "pages-v2";
/** Misma caché que usa public/sw.js para imágenes, audios y programas. */
const ASSETS_CACHE = "assets-v2";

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
 * Guarda de una vez todas las lecciones (páginas, programas, ilustraciones y audios) para estudiar sin conexión.
 * Solo dice «guardadas» si comprobó que cada archivo está en el navegador; si falta alguno, lo dice y ofrece reintentar.
 * Recibe las rutas desde el servidor para no cargar el contenido de las lecciones en el navegador.
 */
export function SaveAllLessons({ paths, images, audio = [] }: { paths: string[]; images: string[]; audio?: string[] }) {
  type State = "checking" | "idle" | "saving" | "saved" | "incomplete" | "unsupported";
  const [state, setState] = useState<State>("checking");
  const [done, setDone] = useState(0);
  const [total, setTotal] = useState(0);
  const [missing, setMissing] = useState<string[]>([]);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const abs = useCallback((p: string) => new URL(base + p, window.location.origin).href, [base]);

  /** Programas de Next que pide cada página guardada (se leen del HTML ya guardado). */
  const assetsOf = (html: string, pageUrl: string) =>
    [...html.matchAll(/(?:src|href)="([^"]*\/_next\/static\/[^"]+)"/g)].map((m) => new URL(m[1], pageUrl).href);

  /** Lista lo que falta: páginas, sus programas, ilustraciones, audios y la lista de audios. */
  const check = useCallback(async () => {
    const pages = await caches.open(PAGES_CACHE);
    const need = new Set<string>([...images, ...audio, "/audio/manifest.json"].map(abs));
    const lack: string[] = [];
    for (const p of paths) {
      const hit = await pages.match(abs(p));
      if (!hit) lack.push(abs(p));
      else for (const a of assetsOf(await hit.text(), abs(p))) need.add(a);
    }
    for (const f of need) if (!(await caches.match(f))) lack.push(f);
    return { lack, total: paths.length + need.size };
  }, [paths, images, audio, abs]);

  useEffect(() => {
    if (!("caches" in window) || !("serviceWorker" in navigator)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- capacidad del navegador
      setState("unsupported");
      return;
    }
    // Al volver a la página: ¿sigue todo guardado?
    void check().then(({ lack, total }) => {
      setTotal(total);
      setMissing(lack);
      const anything = lack.length < total;
      setState(lack.length === 0 ? "saved" : anything ? "incomplete" : "idle");
    });
  }, [check]);

  if (state === "unsupported") return null;

  const save = async () => {
    setState("saving");
    setDone(0);
    const pages = await caches.open(PAGES_CACHE);
    const store = await caches.open(ASSETS_CACHE);
    const assets = new Set<string>();
    for (const p of paths) {
      const url = abs(p);
      try {
        // Página y datos de navegación interna de Next (index.txt)
        const res = await fetch(url, { cache: "no-cache" });
        if (res.ok) {
          await pages.put(url, res.clone());
          for (const a of assetsOf(await res.text(), url)) assets.add(a);
          await pages.add(url + "index.txt").catch(() => undefined);
        }
      } catch {
        /* sin red: queda en la lista de faltantes */
      }
      setDone((n) => n + 1);
    }
    const files = [...assets, ...[...images, ...audio, "/audio/manifest.json"].map(abs)];
    for (let i = 0; i < files.length; i += 8) {
      await Promise.all(files.slice(i, i + 8).map((f) => store.add(f).catch(() => undefined)));
      setDone(paths.length + Math.min(i + 8, files.length));
    }
    const { lack, total } = await check();
    setTotal(total);
    setMissing(lack);
    setState(lack.length === 0 ? "saved" : "incomplete");
  };

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm" role="status">
      {state === "incomplete" ? (
        <>
          <span className="font-semibold text-destructive">
            Descarga incompleta. {missing.length === 1 ? "Falta 1 archivo" : `Faltan ${missing.length} archivos`} de {total}.
          </span>
          <Button size="sm" variant="outline" onClick={() => void save()}>
            <CloudDownload /> Reintentar
          </Button>
          <span className="text-muted-foreground">Sin esos archivos, alguna lección, imagen o audio no abrirá sin internet.</span>
        </>
      ) : (
        <Button size="sm" variant="outline" onClick={() => void save()} disabled={state === "saving" || state === "checking"}>
          {state === "saved" ? <CloudOff /> : <CloudDownload />}
          {state === "saved"
            ? "Lecciones guardadas sin conexión"
            : state === "saving"
              ? `Guardando… ${done}/${total || paths.length}`
              : `Guardar las ${paths.length} lecciones para usar sin conexión`}
        </Button>
      )}
      {state === "saved" && (
        <span className="text-muted-foreground">
          Comprobado: los {total} archivos (páginas, programas, ilustraciones y audios) están en este navegador. Tu avance también se guarda
          aquí.
        </span>
      )}
    </div>
  );
}
