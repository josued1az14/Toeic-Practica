"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CirclePlay, ListChecks, LogOut, RotateCcw, Shuffle, Sparkles, Square, TriangleAlert } from "lucide-react";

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
  const [size, setSize] = useState<number>(10);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [summary, setSummary] = useState<{ part: number; right: number; answered: number; total: number; missed: string[] } | null>(null);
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
            {!finished && (
              <Button size="sm" variant="ghost" className="shrink-0" onClick={() => setConfirmEnd(true)}>
                <Square /> Finalizar sesión
              </Button>
            )}
          </div>
          {confirmEnd && !finished && (
            <div role="alertdialog" aria-label="Finalizar sesión" className="space-y-2 rounded-lg border bg-background p-3 text-sm">
              <p>
                {answered.length === 0
                  ? `Aún no respondes ninguna de las ${items.length}.`
                  : `Llevas ${answered.length} de ${items.length}. Tus respuestas ya están guardadas.`}{" "}
                Si finalizas, verás el resumen y las que no respondiste quedan como nuevas.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    setSummary({ part, right: right.length, answered: answered.length, total: items.length, missed: missed.map((e) => e.id) });
                    setConfirmEnd(false);
                    practiceSessions.end(part);
                    onClearSkill();
                  }}
                >
                  Finalizar y ver resumen
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/">
                    <LogOut /> Salir y continuar luego
                  </Link>
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirmEnd(false)}>
                  Seguir respondiendo
                </Button>
              </div>
            </div>
          )}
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

  const avail = counts[kind];
  const max = SIZES[SIZES.length - 1];
  const sizeOptions: number[] = avail === 0 || avail > max ? [...SIZES] : [...SIZES.filter((n) => n < avail), avail];
  const effective = avail > 0 ? Math.min(size, avail) : size;
  const shown = summary && summary.part === part ? summary : null;

  return (
    <section className="space-y-4 rounded-xl border p-4" aria-label="Nueva sesión de práctica">
      {shown && (
        <div role="status" className="space-y-2 rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm">
          <p className="font-semibold">
            {shown.answered === 0
              ? "Sesión finalizada sin respuestas."
              : `Sesión finalizada: ${shown.right} de ${shown.answered} correctas${shown.answered < shown.total ? ` (respondiste ${shown.answered} de ${shown.total})` : ""}.`}
          </p>
          {shown.missed.length > 0 ? (
            <Link href="/errores/" className="font-semibold text-primary underline underline-offset-4">
              Repasar {shown.missed.length === 1 ? "la que fallaste" : `las ${shown.missed.length} que fallaste`} en Mis errores
            </Link>
          ) : (
            shown.answered > 0 && <p className="text-muted-foreground">No tienes errores pendientes de esta sesión.</p>
          )}
        </div>
      )}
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
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((n) => {
            const all = n === avail && !(SIZES as readonly number[]).includes(n);
            return (
              <button
                key={n}
                type="button"
                aria-pressed={effective === n}
                onClick={() => setSize(n)}
                className={cn(
                  "min-w-14 rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums transition-colors hover:bg-accent",
                  effective === n && "border-primary bg-primary text-primary-foreground hover:bg-primary"
                )}
              >
                {all ? `Todas las disponibles (${n})` : n}
              </button>
            );
          })}
        </div>
        {avail > 0 && avail < max && (
          <p className="text-xs text-muted-foreground">
            Solo quedan {avail} {kind} en {levelLabel === "todos los niveles" ? "esta parte" : "este nivel"}.
          </p>
        )}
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
      <Button size="lg" className="w-full sm:w-auto" disabled={counts[kind] === 0} onClick={() => { setSummary(null); start(kind, effective); }}>
        <CirclePlay /> Empezar {Math.min(effective, counts[kind])} {kind}
      </Button>
      {counts[kind] === 0 && (
        <p className="text-sm text-muted-foreground">
          {kind === "falladas" ? "No tienes ejercicios fallados en esta parte y nivel." : "Ya respondiste todos los ejercicios de esta parte y nivel. Prueba con «Aleatorias»."}
        </p>
      )}
    </section>
  );
}
