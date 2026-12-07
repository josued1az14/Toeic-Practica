"use client";

import { useMemo, useState } from "react";
import { CircleCheck, RotateCcw, CircleX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AudioPlayer } from "@/components/audio-player";
import { RichText } from "@/components/rich-text";
import { progress, useProgress } from "@/lib/progress";
import { ALT_VOICE } from "@/lib/speech";
import type { AudioLine, Exercise } from "@/lib/types";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

/** Convierte "Woman: ... Man: ..." o "A. ... B. ..." en líneas con voces distintas. */
function toLines(audio: string): AudioLine[] {
  const parts = audio.split(/(?=\b(?:Woman|Man):)|(?=\s[A-D]\.\s)/g).map((s) => s.trim()).filter(Boolean);
  return parts.map((p) => {
    const isWoman = p.startsWith("Woman:");
    const isMan = p.startsWith("Man:");
    const text = p.replace(/^(Woman|Man):\s*/, "");
    // Mujer y preguntas → narradora; hombre y opciones (A. B. C.) → segunda voz
    const speaker = isWoman ? "narrator" : isMan ? "alt" : /^[A-D]\.\s/.test(text) ? "alt" : "narrator";
    return { speaker, text };
  });
}

function ExerciseItem({ ex, index }: { ex: Exercise; index: number }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const done = chosen !== null;
  const correct = chosen === ex.answer;
  const lines = useMemo(() => (ex.audio ? toLines(ex.audio) : null), [ex.audio]);

  function choose(i: number) {
    if (done) return;
    setChosen(i);
    progress.markExercise(ex.id, i === ex.answer);
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">{index + 1}</span>
          <div className="min-w-0 space-y-1">
            {ex.level && ex.level > 600 && (
              <span
                className={cn(
                  "inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold",
                  ex.level === 900 ? "bg-orange-500/15 text-orange-700 dark:text-orange-300" : "bg-primary/10 text-primary"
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
          <img src={asset(ex.image)} alt={ex.imageAlt ?? ""} className="mx-auto w-full max-w-md rounded-xl border" />
        )}
        {lines && <AudioPlayer lines={lines} speakers={[ALT_VOICE]} compact />}
        <div className={cn("grid gap-2", ex.options.every((o) => o.length <= 2) ? "grid-cols-4" : "sm:grid-cols-2")}>
          {ex.options.map((o, i) => (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={done}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-sm transition-colors enabled:hover:bg-accent",
                done && i === ex.answer && "border-success bg-success/10 font-medium",
                done && i === chosen && !correct && "border-destructive bg-destructive/10"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        {done && (
          <div className={cn("flex gap-2 rounded-lg p-3 text-sm", correct ? "bg-success/10" : "bg-destructive/10")}>
            {correct ? <CircleCheck className="size-4 shrink-0 text-success" /> : <CircleX className="size-4 shrink-0 text-destructive" />}
            <div>
              <p className="font-semibold">{correct ? "¡Bien!" : "Casi."}</p>
              <RichText text={ex.explanation} />
              {ex.audio && <p className="mt-2 text-xs text-muted-foreground">Audio: {ex.audio}</p>}
            </div>
          </div>
        )}
        {done && (
          <Button variant="ghost" size="sm" onClick={() => setChosen(null)}>
            <RotateCcw /> Intentar de nuevo
          </Button>
        )}
      </CardContent>
    </Card>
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
