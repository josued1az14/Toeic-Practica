"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { CircleCheck, RotateCcw, CircleX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AudioPlayer } from "@/components/audio-player";
import { RichText } from "@/components/rich-text";
import { progress, useProgress } from "@/lib/progress";
import type { Exercise } from "@/lib/types";
import { exerciseLines, exerciseSpeakers } from "@/lib/exercise-audio";
import { Bubble, LETTERS } from "@/components/bubble";
import { asset } from "@/lib/asset";
import { isScene, sceneAlt } from "@/data/scene-alts";
import { cn } from "@/lib/utils";


export interface ExerciseItemProps {
  ex: Exercise;
  index: number;
  /** Respuesta guardada (sesión de práctica). Si se pasa, el componente la usa como valor inicial. */
  initialChosen?: number | null;
  onAnswer?: (choice: number, correct: boolean) => void;
  onReset?: () => void;
  /** Contenido extra al responder (enlaces a la regla y a un ejercicio parecido). */
  after?: ReactNode;
  /** Sin tarjeta ni número: para mostrarlo dentro de otra tarjeta. */
  bare?: boolean;
  /** El intento de aquí falló, pero después se acertó en «Mis errores». */
  fixedLater?: boolean;
  /** Responder con el teclado (A–D o 1–4) cuando solo hay una pregunta en pantalla. */
  hotkeys?: boolean;
}

export function ExerciseItem({ ex, index, initialChosen = null, onAnswer, onReset, after, bare, fixedLater, hotkeys }: ExerciseItemProps) {
  const [chosen, setChosen] = useState<number | null>(initialChosen);
  // Solo se anima lo que acabas de tocar, no lo que ya estaba respondido
  const [touched, setTouched] = useState(false);
  const done = chosen !== null;
  const correct = chosen === ex.answer;
  const lines = useMemo(() => (ex.audio ? exerciseLines(ex.audio) : null), [ex.audio]);

  function choose(i: number) {
    if (done) return;
    setChosen(i);
    setTouched(true);
    navigator.vibrate?.(i === ex.answer ? 12 : [20, 40, 20]);
    progress.markExercise(ex.id, i === ex.answer);
    onAnswer?.(i, i === ex.answer);
  }

  useEffect(() => {
    if (!hotkeys || done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      const k = e.key.toLowerCase();
      const i = k.length === 1 ? Math.max("abcd".indexOf(k), "1234".indexOf(k)) : -1;
      if (i >= 0 && i < ex.options.length) choose(i);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const body = (
    <>
        <div className="flex gap-2">
          {!bare && <span className="min-w-6 font-display font-bold tabular-nums text-primary">{index + 1}</span>}
          <div className="min-w-0 space-y-1">
            {ex.level && ex.level > 600 && (
              <span
                className={cn(
                  "inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold",
                  ex.level === 900 ? "bg-foreground text-background" : "bg-secondary text-foreground"
                )}
              >
                Meta {ex.level === 900 ? "900+" : ex.level}
              </span>
            )}
            <p className="font-medium">
              <RichText text={ex.prompt} />
            </p>
          </div>
        </div>
        {ex.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(ex.image)} alt={isScene(ex.image) ? sceneAlt(ex.image) : (ex.imageAlt ?? "")} className="mx-auto w-full max-w-md rounded-xl border" />
        )}
        {lines && <AudioPlayer lines={lines} speakers={exerciseSpeakers(ex.id)} compact />}
        {(() => {
          // Opciones que solo son una letra (A, B, C…): se muestran solo como burbujas, como en la hoja de respuestas.
          const lettersOnly = ex.options.every((o) => /^[A-D]$/.test(o));
          return (
            <div className={cn("grid gap-2", lettersOnly ? "grid-cols-4" : ex.options.every((o) => o.length <= 4) ? "grid-cols-2 sm:grid-cols-4" : "sm:grid-cols-2")}>
              {ex.options.map((o, i) => {
                const state = done && i === ex.answer ? (i === chosen ? "correct" : "answer") : done && i === chosen ? "wrong" : "empty";
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    disabled={done}
                    aria-label={lettersOnly ? `Opción ${o}` : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border bg-card px-3 py-2.5 text-left text-[15px] leading-snug transition-colors enabled:hover:border-foreground/40",
                      lettersOnly && "justify-center",
                      state === "correct" || state === "answer" ? "border-success bg-success/8" : state === "wrong" ? "border-destructive bg-destructive/8" : ""
                    )}
                  >
                    <Bubble
                      letter={lettersOnly ? o : LETTERS[i]}
                      state={state}
                      className={touched && i === chosen ? (state === "correct" ? "bubble-pop" : state === "wrong" ? "bubble-shake" : undefined) : undefined}
                    />
                    {!lettersOnly && <span className="flex-1">{o}</span>}
                  </button>
                );
              })}
            </div>
          );
        })()}
        {done && (
          <div className={cn("flex gap-2 rounded-lg p-3 text-sm", correct ? "bg-success/10" : "bg-destructive/10")}>
            {correct ? <CircleCheck className="size-4 shrink-0 text-success" /> : <CircleX className="size-4 shrink-0 text-destructive" />}
            <div>
              <p className="font-semibold">{correct ? "¡Bien!" : "Casi."}</p>
              {!correct && fixedLater && (
                <p className="mb-1 flex items-center gap-1.5 font-semibold text-success">
                  <CircleCheck className="size-4" /> Corregido en repaso: la acertaste después en «Mis errores».
                </p>
              )}
              <RichText text={ex.explanation} />
              {ex.audio && <p className="mt-2 text-xs text-muted-foreground">Audio: {ex.audio}</p>}
            </div>
          </div>
        )}
        {done && ex.notes && <OptionNotes ex={ex} chosen={chosen} />}
        {done && after}
        {done && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setChosen(null);
              onReset?.();
            }}
          >
            <RotateCcw /> Intentar de nuevo
          </Button>
        )}
    </>
  );
  if (bare) return <div className="space-y-3">{body}</div>;
  return (
    <Card>
      <CardContent className="space-y-3">{body}</CardContent>
    </Card>
  );
}

/** Por qué cada opción es correcta o no: la regla aplicada a cada alternativa. */
function OptionNotes({ ex, chosen }: { ex: Exercise; chosen: number | null }) {
  return (
    <div className="rounded-lg border p-3 text-sm">
      <p className="mb-2 font-semibold">Por qué sí y por qué no</p>
      <ul className="space-y-1.5">
        {ex.options.map((o, i) => {
          const note = ex.notes?.[i];
          return note ? (
            <li key={i} className={cn("leading-snug", i === chosen && i !== ex.answer && "rounded bg-destructive/8 px-1.5 py-1")}>
              <span className={cn("font-semibold", i === ex.answer ? "text-success" : "text-foreground")}>
                {LETTERS[i]}. {o}
                {i === ex.answer ? " ✓" : i === chosen ? " (tu respuesta)" : ""}:
              </span>{" "}
              <span className="text-muted-foreground">
                <RichText text={note} />
              </span>
            </li>
          ) : null;
        })}
      </ul>
    </div>
  );
}

export function ExerciseList({ exercises, title = "Practica lo que aprendiste" }: { exercises: Exercise[]; title?: string }) {
  const state = useProgress();
  const done = exercises.filter((e) => e.id in state.exercises).length;
  const right = exercises.filter((e) => state.exercises[e.id]).length;
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-2">
        <h2 className="text-xl font-semibold">{title}</h2>
        <span className="text-sm text-muted-foreground tabular-nums">
          {right}/{exercises.length} correctos{done > right ? ` · ${done - right} por repasar` : ""}
        </span>
      </div>
      {exercises.map((ex, i) => (
        <ExerciseItem key={ex.id} ex={ex} index={i} />
      ))}
    </section>
  );
}
