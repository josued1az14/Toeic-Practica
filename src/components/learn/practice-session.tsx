"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CirclePlay, ListChecks, RotateCcw, Shuffle, Sparkles, Square, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DictionaryZone } from "@/components/dictionary-zone";
import { ExerciseItem } from "@/components/learn/exercise-list";
import { useProgress } from "@/lib/progress";
import { practiceSessions, shuffle, useSessions } from "@/lib/practice-session";
import type { Exercise } from "@/lib/types";
import { cn } from "@/lib/utils";

const SIZES = [10, 20, 30, 50] as const;
type Kind = "nuevas" | "falladas" | "aleatorias";

const KINDS: { v: Kind; t: string; icon: typeof Sparkles }[] = [
  { v: "nuevas", t: "Nuevas", icon: Sparkles },
  { v: "falladas", t: "Falladas", icon: TriangleAlert },
  { v: "aleatorias", t: "Aleatorias", icon: Shuffle },
];

interface Props {
  part: number;
  /** Ejercicios de la parte con el filtro de nivel aplicado. */
  pool: Exercise[];
  /** Todos los ejercicios de la parte (para encontrar los de una sesión guardada). */
  all: Exercise[];
  levelLabel: string;
  /** Enlace con ?habilidad=: arma una sesión de esa habilidad. */
  skill: string | null;
  /** Enlace con ?ej=: arma una sesión que empieza por ese ejercicio. */
  focusId: string | null;
  onClearSkill: () => void;
}

export function PracticeSessionPanel({ part, pool, all, levelLabel, skill, focusId, onClearSkill }: Props) {
  const state = useProgress();
  const sessions = useSessions();
  const session = sessions[part];
  const [size, setSize] = useState<(typeof SIZES)[number]>(10);
  const [kind, setKind] = useState<Kind>("nuevas");
  const byId = useMemo(() => new Map(all.map((e) => [e.id, e])), [all]);

  const fresh = pool.filter((e) => !(e.id in state.exercises));
  const failed = pool.filter((e) => state.exercises[e.id] === false);
  const counts: Record<Kind, number> = { nuevas: fresh.length, falladas: failed.length, aleatorias: pool.length };

  function start(k: Kind, n: number) {
    const source = k === "nuevas" ? fresh : k === "falladas" ? failed : shuffle(pool, Date.now());
    const ids = source.slice(0, n).map((e) => e.id);
    if (!ids.length) return;
    const what = k === "nuevas" ? "nuevas" : k === "falladas" ? "falladas" : "aleatorias";
    practiceSessions.start(part, k, `${ids.length} ${what} · ${levelLabel}`, ids);
  }

  // Enlaces directos: una sola vez por visita.
  const handled = useRef<string | null>(null);
  useEffect(() => {
    const key = `${part}|${skill ?? ""}|${focusId ?? ""}`;
    if (handled.current === key || (!skill && !focusId)) return;
    handled.current = key;
    if (focusId && byId.has(focusId)) {
      const target = byId.get(focusId)!;
      const sameSkill = all.filter((e) => e.id !== focusId && e.skill && e.skill === target.skill);
      const rest = [...sameSkill.filter((e) => !(e.id in state.exercises)), ...sameSkill.filter((e) => e.id in state.exercises)];
      practiceSessions.start(part, "enlace", target.skill ? `Repaso de ${target.skill}` : "Repaso", [focusId, ...rest.slice(0, 9).map((e) => e.id)]);
    } else if (skill) {
      const bySkill = all.filter((e) => e.skill === skill);
      const ordered = [...bySkill.filter((e) => !state.exercises[e.id]), ...bySkill.filter((e) => state.exercises[e.id])];
      if (ordered.length) practiceSessions.start(part, "habilidad", `${Math.min(10, ordered.length)} de ${skill}`, ordered.slice(0, 10).map((e) => e.id));
    }
  }, [part, skill, focusId, byId, all, state.exercises]);

  if (session) {
    const items = session.ids.map((id) => byId.get(id)).filter((e): e is Exercise => !!e);
    const answered = items.filter((e) => e.id in session.answers);
    const right = answered.filter((e) => session.answers[e.id] === e.answer);
    // Fallada aquí pero acertada después en «Mis errores»: se conserva el intento y se marca como corregida
    const isFixed = (e: Exercise) => session.answers[e.id] !== e.answer && state.exercises[e.id] === true;
    const fixed = answered.filter((e) => session.answers[e.id] !== e.answer && isFixed(e));
    const missed = answered.filter((e) => session.answers[e.id] !== e.answer && !isFixed(e));
    const finished = items.length > 0 && answered.length === items.length;
    const pct = items.length ? Math.round((answered.length / items.length) * 100) : 0;

    return (
      <section className="space-y-4" aria-label="Sesión de práctica">
        <p className="text-xs text-muted-foreground">Tus respuestas se guardan: puedes salir y volver a esta sesión cuando quieras.</p>
        <div className="sticky top-14 z-10 space-y-2 rounded-xl border bg-card/95 px-3 py-2 backdrop-blur">
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 text-sm leading-tight">
              <strong className="block truncate">{session.label}</strong>
              <span className="text-xs text-muted-foreground tabular-nums">
                {answered.length}/{items.length} respondidas · {right.length} correctas
                {fixed.length > 0 && ` · ${fixed.length} corregidas en repaso`}
              </span>
            </p>
            <Button
              size="sm"
              variant="ghost"
              className="shrink-0"
              onClick={() => {
                practiceSessions.end(part);
                onClearSkill();
              }}
            >
              <Square /> Terminar
            </Button>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Sesión: ${answered.length} de ${items.length} respondidas, ${right.length} correctas`}>
            <div className="h-full bg-primary transition-[width]" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <DictionaryZone>
        <div className="space-y-4">
        {items.map((ex, i) => (
          <ExerciseItem
            key={`${session.id}-${ex.id}`}
            ex={ex}
            index={i}
            initialChosen={session.answers[ex.id] ?? null}
            onAnswer={(choice) => practiceSessions.answer(part, ex.id, choice)}
            onReset={() => practiceSessions.clearAnswer(part, ex.id)}
            fixedLater={ex.id in session.answers && isFixed(ex)}
          />
        ))}
        </div>
        </DictionaryZone>

        {finished && (
          <div className="space-y-3 rounded-xl border border-primary/40 bg-primary/5 p-4" role="status">
            <p className="text-lg font-bold">
              Terminaste: {right.length} de {items.length} correctas.
            </p>
            {fixed.length > 0 && (
              <p className="text-sm">
                Además corregiste {fixed.length} en «Mis errores». El resultado de esta sesión no cambia, pero ya no están pendientes.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {missed.length > 0 && (
                <Button onClick={() => practiceSessions.start(part, "falladas", `${missed.length} que fallaste`, missed.map((e) => e.id))}>
                  <RotateCcw /> Repetir las {missed.length} que fallé
                </Button>
              )}
              {fresh.length > 0 && (
                <Button variant="outline" onClick={() => start("nuevas", size)}>
                  <CirclePlay /> Otras {Math.min(size, fresh.length)} nuevas
                </Button>
              )}
              <Button variant="ghost" onClick={() => practiceSessions.end(part)}>
                <ListChecks /> Elegir otra sesión
              </Button>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-4 rounded-xl border p-4" aria-label="Nueva sesión de práctica">
      {skill && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/60 p-3 text-sm">
          <p>No quedan ejercicios de «{skill}» en esta parte.</p>
          <Button size="sm" variant="outline" onClick={onClearSkill}>
            Ver toda la parte
          </Button>
        </div>
      )}
      <div className="space-y-2">
        <p className="text-sm font-semibold">¿Cuántas preguntas?</p>
        <div className="grid grid-cols-4 gap-2">
          {SIZES.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={size === n}
              onClick={() => setSize(n)}
              className={cn(
                "rounded-lg border py-2 text-sm font-semibold tabular-nums transition-colors hover:bg-accent",
                size === n && "border-primary bg-primary text-primary-foreground hover:bg-primary"
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold">¿Cuáles?</p>
        <div className="grid grid-cols-3 gap-2">
          {KINDS.map(({ v, t, icon: Icon }) => (
            <button
              key={v}
              type="button"
              aria-pressed={kind === v}
              disabled={counts[v] === 0}
              onClick={() => setKind(v)}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg border px-1 py-2 text-sm font-semibold transition-colors enabled:hover:bg-accent disabled:opacity-50",
                kind === v && "border-primary bg-primary text-primary-foreground enabled:hover:bg-primary"
              )}
            >
              <Icon className="size-4" />
              {t}
              <span className={cn("text-[11px] font-normal tabular-nums", kind === v ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {counts[v]} disponibles
              </span>
            </button>
          ))}
        </div>
      </div>
      <Button size="lg" className="w-full sm:w-auto" disabled={counts[kind] === 0} onClick={() => start(kind, size)}>
        <CirclePlay /> Empezar {Math.min(size, counts[kind])} {kind}
      </Button>
      {counts[kind] === 0 && (
        <p className="text-sm text-muted-foreground">
          {kind === "falladas" ? "No tienes ejercicios fallados en esta parte y nivel." : "Ya respondiste todos los ejercicios de esta parte y nivel. Prueba con «Aleatorias»."}
        </p>
      )}
    </section>
  );
}
