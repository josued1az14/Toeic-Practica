"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Headphones, BookOpenText, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ExerciseList } from "@/components/learn/exercise-list";
import { PartGuide } from "@/components/learn/part-guide";
import { LEVELS, practiceParts } from "@/data/practice";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function PracticeView() {
  const [part, setPart] = useState(practiceParts[0].part);
  const state = useProgress();
  const [level, setLevel] = useState<"all" | 600 | 785 | 900>("all");
  const [skill, setSkill] = useState<string | null>(null);
  // Enlace directo: /practica/?parte=5 (hoja de respuestas) o /practica/?parte=5&habilidad=conectores (tras un error)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const n = Number(params.get("parte"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única de la URL
    if (practiceParts.some((p) => p.part === n)) setPart(n as typeof part);
    const h = params.get("habilidad");
    if (h) setSkill(h);
  }, []);
  const current = practiceParts.find((p) => p.part === part) ?? practiceParts[0];
  const bySkill = skill ? current.exercises.filter((e) => e.skill === skill) : [];
  // AP-05: primero los ejercicios de esa habilidad que aún no has resuelto
  const freshBySkill = [...bySkill.filter((e) => !state.exercises[e.id]), ...bySkill.filter((e) => state.exercises[e.id])];
  const visible = freshBySkill.length ? freshBySkill : current.exercises.filter((e) => level === "all" || e.level === level);
  const levelInfo = LEVELS.find((l) => l.value === level);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {practiceParts.map((p) => {
          const Icon = p.part <= 4 ? Headphones : BookOpenText;
          const right = p.exercises.filter((e) => state.exercises[e.id]).length;
          return (
            <button
              key={p.part}
              onClick={() => setPart(p.part)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg border bg-card p-2 text-sm transition-colors hover:border-foreground/40",
                part === p.part && "border-primary bg-primary text-primary-foreground hover:border-primary [&_svg]:text-primary-foreground [&_span]:text-primary-foreground/80"
              )}
            >
              <Icon className="size-4 text-primary" />
              Part {p.part}
              <span className="text-xs font-normal text-muted-foreground tabular-nums">
                {right}/{p.exercises.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold">{current.title}</h2>
        <p className="text-muted-foreground">{current.summary}</p>
        <PartGuide part={current.part} />
        <div className="flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
          <div className="space-y-2">
            <p>{current.tip}</p>
            <Button asChild variant="link" className="h-auto p-0">
              <Link href={`/aprender/${current.lesson}/`}>
                Ver la lección completa <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold">Elige tu puntaje meta</p>
        <div className="grid grid-cols-4 gap-2">
          {([{ value: "all", short: "Todos" }, ...LEVELS] as const).map((l) => {
            const count = current.exercises.filter((e) => l.value === "all" || e.level === l.value).length;
            return (
              <button
                key={l.value}
                onClick={() => setLevel(l.value)}
                className={cn(
                  "flex flex-col items-center rounded-xl border px-1 py-2 text-sm font-semibold transition-colors hover:bg-accent",
                  level === l.value && "border-primary bg-primary text-primary-foreground hover:bg-primary"
                )}
              >
                {l.short}
                <span className={cn("text-[11px] font-normal", level === l.value ? "text-primary-foreground/80" : "text-muted-foreground")}>
                  {count} ej.
                </span>
              </button>
            );
          })}
        </div>
        <p className="rounded-xl bg-muted/60 p-3 text-sm leading-relaxed text-muted-foreground">
          {levelInfo ? (
            <>
              <strong className="text-foreground">{levelInfo.label}:</strong> {levelInfo.description}
            </>
          ) : (
            <>
              Todo es nivel TOEIC real. El examen mezcla preguntas directas y difíciles: <strong className="text-foreground">600</strong>{" "}
              son las directas, <strong className="text-foreground">785</strong> traen paráfrasis y trampas, y{" "}
              <strong className="text-foreground">900+</strong> son las que separan a los puntajes más altos.
            </>
          )}
        </p>
      </div>

      {freshBySkill.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
          <p>
            Ejercicios nuevos de <strong>{skill}</strong>, la habilidad que fallaste: {freshBySkill.length}.
          </p>
          <Button size="sm" variant="outline" onClick={() => setSkill(null)}>
            Ver toda la Part {current.part}
          </Button>
        </div>
      )}

      <ExerciseList key={`${current.part}-${level}-${skill ?? ""}`} exercises={visible} title={`${visible.length} ejercicios`} />
    </div>
  );
}
