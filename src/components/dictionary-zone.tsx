"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { BookA, Volume2, X } from "lucide-react";

import type { DictEntry } from "@/data/dictionary";
import { NARRATOR, playScript, stopSpeech } from "@/lib/speech";

type Found = { entry: DictEntry | null; word: string; x: number; y: number };

/**
 * Diccionario contextual: dentro de esta zona, toca dos veces (o mantén presionada) una palabra
 * para ver su significado. Solo se usa en práctica, entrenamiento y revisión; nunca en el simulacro estricto.
 */
export function DictionaryZone({ children, hint = true, enabled = true }: { children: ReactNode; hint?: boolean; enabled?: boolean }) {
  const zone = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<Found | null>(null);

  const check = useCallback(async () => {
    if (!enabled) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !zone.current) return;
    const node = sel.anchorNode;
    if (!node || !zone.current.contains(node)) return;
    // No interferir con lo que escribes en campos de texto
    if ((node instanceof HTMLElement ? node : node.parentElement)?.closest("input, textarea, button")) return;
    const text = sel.toString().trim();
    if (!text || text.split(/\s+/).length > 3 || !/[a-z]/i.test(text)) return;
    const rect = sel.getRangeAt(0).getBoundingClientRect();
    const { lookup } = await import("@/data/dictionary");
    setFound({ entry: lookup(text), word: text, x: rect.left + rect.width / 2, y: rect.bottom });
  }, [enabled]);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    // En el celular, mantener presionada una palabra la selecciona: esperamos a que termine.
    const onSel = () => {
      clearTimeout(t);
      t = setTimeout(() => void check(), 450);
    };
    document.addEventListener("selectionchange", onSel);
    return () => {
      clearTimeout(t);
      document.removeEventListener("selectionchange", onSel);
    };
  }, [check]);

  useEffect(() => {
    if (!found) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof PointerEvent && card.current?.contains(e.target as Node)) return;
      setFound(null);
    };
    const onScroll = () => setFound(null);
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    window.addEventListener("scroll", onScroll, { passive: true });
    card.current?.focus();
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("scroll", onScroll);
    };
  }, [found]);

  const width = 288;
  const left = found ? Math.min(Math.max(8, found.x - width / 2), (typeof window !== "undefined" ? window.innerWidth : 400) - width - 8) : 0;
  const below = found ? found.y + 10 : 0;
  const top = found && typeof window !== "undefined" && below + 190 > window.innerHeight ? Math.max(8, found.y - 220) : below;

  if (!enabled) return <>{children}</>;

  return (
    <div ref={zone} onDoubleClick={() => void check()}>
      {hint && (
        <p className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <BookA className="size-3.5" /> Toca dos veces o mantén presionada una palabra para ver qué significa.
        </p>
      )}
      {children}
      {found && (
        <div
          ref={card}
          role="dialog"
          aria-label={`Diccionario: ${found.word}`}
          tabIndex={-1}
          style={{ left, top, width }}
          className="fixed z-50 space-y-2 rounded-xl border bg-popover p-3 text-sm text-popover-foreground shadow-lg outline-none"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold">
              {found.entry ? found.entry.term : found.word}
              {found.entry && <span className="ml-1.5 text-xs font-normal text-muted-foreground">{found.entry.pos}</span>}
            </p>
            <button type="button" onClick={() => setFound(null)} className="rounded p-0.5 text-muted-foreground hover:bg-accent" aria-label="Cerrar">
              <X className="size-4" />
            </button>
          </div>
          {found.entry ? (
            <>
              {found.entry.from && found.entry.from.toLowerCase() !== found.entry.term.toLowerCase() && (
                <p className="text-xs text-muted-foreground">«{found.entry.from}» es una forma de «{found.entry.term}».</p>
              )}
              <p className="text-base">{found.entry.es}</p>
              {found.entry.also?.map((a) => (
                <p key={a.pos} className="text-muted-foreground">
                  También {a.pos}: <span className="text-foreground">{a.es}</span>
                </p>
              ))}
              {found.entry.example && <p className="text-muted-foreground italic">{found.entry.example}</p>}
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  void playScript([{ speaker: NARRATOR.id, text: found.entry!.term }], [NARRATOR], { rate: 0.9 });
                }}
                className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium hover:bg-accent"
              >
                <Volume2 className="size-3.5" /> Escuchar
              </button>
            </>
          ) : (
            <p className="text-muted-foreground">Esta palabra no está en el vocabulario de la app. Prueba con otra o búscala en tu diccionario.</p>
          )}
        </div>
      )}
    </div>
  );
}
