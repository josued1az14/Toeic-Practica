"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenText, ChevronDown, Headphones, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PracticeSessionPanel } from "@/components/learn/practice-session";
import { PartGuide } from "@/components/learn/part-guide";
import { LEVELS, practiceParts } from "@/data/practice";
import { useSessions } from "@/lib/practice-session";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

const PART_NAMES: Record<number, string> = {
  1: "Fotografías",
  2: "Pregunta y respuesta",
  3: "Conversaciones",
  4: "Charlas",
  5: "Oraciones incompletas",
  6: "Completar textos",
  7: "Comprensión de lectura",
};

export function PracticeView() {
  const [part, setPart] = useState(practiceParts[0].part);
  const state = useProgress();
  const [level, setLevel] = useState<"all" | 600 | 785 | 900>("all");
  const [skill, setSkill] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  // Enlace directo: /practica/?parte=5 (hoja de respuestas) o /practica/?parte=5&habilidad=conectores (tras un error)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const n = Number(params.get("parte"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única de la URL
    if (practiceParts.some((p) => p.part === n)) setPart(n as typeof part);
    const h = params.get("habilidad");
    if (h) setSkill(h);
    const ej = params.get("ej");
    if (ej) setFocusId(ej);
  }, []);
  const current = practiceParts.find((p) => p.part === part) ?? practiceParts[0];
  const pool = current.exercises.filter((e) => level === "all" || e.level === level);
  const levelInfo = LEVELS.find((l) => l.value === level);
  const inSession = !!useSessions()[current.part];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {practiceParts.map((p) => {
          const Icon = p.part <= 4 ? Headphones : BookOpenText;
          const answered = p.exercises.filter((e) => e.id in state.exercises).length;
          return (
            <button
              key={p.part}
              aria-pressed={part === p.part}
              onClick={() => {
                setPart(p.part);
                setSkill(null);
                setFocusId(null);
              }}
              className={cn(
                "flex flex-col items-start gap-0.5 rounded-lg border bg-card px-3 py-2 text-left text-sm transition-colors hover:border-foreground/40",
                part === p.part && "border-primary bg-primary text-primary-foreground hover:border-primary [&_svg]:text-primary-foreground [&_span]:text-primary-foreground/80"
              )}
            >
              <span className="flex items-center gap-1.5 font-semibold !text-current">
                <Icon className="size-4 text-primary" /> Part {p.part}
              </span>
              <span className="text-xs leading-tight text-muted-foreground">{PART_NAMES[p.part]}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {answered} de {p.exercises.length} respondidas
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl font-bold">{current.title}</h2>
        <p className="text-muted-foreground">{current.summary}</p>
      </div>

      {/* El nivel solo hace falta al armar una sesión nueva */}
      {!inSession && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">Nivel</p>
          <div className="grid grid-cols-4 gap-2">
            {([{ value: "all", short: "Todos" }, ...LEVELS] as const).map((l) => (
              <button
                key={l.value}
                type="button"
                aria-pressed={level === l.value}
                onClick={() => setLevel(l.value)}
                className={cn(
                  "rounded-lg border py-2 text-sm font-semibold transition-colors hover:bg-accent",
                  level === l.value && "border-primary bg-primary text-primary-foreground hover:bg-primary"
                )}
              >
                {l.short}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">{levelInfo ? levelInfo.description : "600: directas · 785: con trampas · 900+: las más difíciles."}</p>
        </div>
      )}

      <PracticeSessionPanel
        part={current.part}
        pool={pool}
        all={current.exercises}
        levelLabel={levelInfo ? levelInfo.label.toLowerCase() : "todos los niveles"}
        skill={skill}
        focusId={focusId}
        onClearSkill={() => {
          setSkill(null);
          setFocusId(null);
        }}
      />

      <details className="group rounded-xl border p-4">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 font-semibold">
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" /> Cómo resolver Part {current.part}
        </summary>
        <div className="mt-4 space-y-4">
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
      </details>
    </div>
  );
}
