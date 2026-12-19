"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Bubble } from "@/components/bubble";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

const KEY = "toeic-prep:plan7";

export interface PlanDay {
  title: string;
  task: string;
  links: { href: string; label: string }[];
}

function daysUntil(date?: string) {
  if (!date) return null;
  const diff = new Date(date + "T00:00:00").getTime() - new Date().setHours(0, 0, 0, 0);
  return Math.round(diff / 86_400_000);
}

/** Plan de la última semana: cada día se marca como una burbuja de la hoja de respuestas. */
export function SevenDayPlan({ days }: { days: PlanDay[] }) {
  const { goal } = useProgress();
  const [done, setDone] = useState<boolean[]>([]);

  useEffect(() => {
    try {
      setDone(JSON.parse(window.localStorage.getItem(KEY) ?? "[]"));
    } catch {
      setDone([]);
    }
  }, []);

  const toggle = (i: number) =>
    setDone((d) => {
      const next = [...d];
      next[i] = !next[i];
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* sin almacenamiento */
      }
      return next;
    });

  const left = daysUntil(goal?.examDate);
  const today = left !== null && left >= 1 && left <= 7 ? 8 - left : null;
  const count = done.filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-card p-4 text-[15px]">
        {left === null ? (
          <p>
            Pon la fecha de tu examen en{" "}
            <Link href="/" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">
              Tu meta
            </Link>{" "}
            y aquí verás qué día te toca.
          </p>
        ) : left > 7 ? (
          <p>
            Tu examen es en <strong>{left} días</strong>. Empieza este plan cuando falte una semana; mientras tanto sigue el plan de 4
            semanas.
          </p>
        ) : left === 0 ? (
          <p>
            <strong>Hoy es tu examen.</strong> Repasa la lista del día del examen y confía en lo que practicaste.
          </p>
        ) : left < 0 ? (
          <p>La fecha de tu examen ya pasó. Si tienes una nueva, cámbiala en Tu meta.</p>
        ) : (
          <p>
            Tu examen es en <strong>{left} {left === 1 ? "día" : "días"}</strong>: hoy te toca el <strong>día {today}</strong>.
          </p>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          {count} de {days.length} días completados
        </p>
      </div>

      <ol className="divide-y overflow-hidden rounded-xl border bg-card">
        {days.map((d, i) => {
          const isToday = today === i + 1;
          return (
            <li key={d.title} className={cn("flex gap-4 p-4 sm:p-5", isToday && "bg-highlight/15")}>
              <button
                onClick={() => toggle(i)}
                aria-pressed={!!done[i]}
                aria-label={`${done[i] ? "Desmarcar" : "Marcar"} el día ${i + 1} como hecho`}
                className="mt-0.5 shrink-0 rounded-full"
              >
                <Bubble letter={String(i + 1)} state={done[i] ? "correct" : "empty"} className="size-9 text-sm" />
              </button>
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="flex flex-wrap items-center gap-2">
                  <span className={cn("font-display text-[17px] font-bold tracking-tight", done[i] && "text-muted-foreground line-through")}>
                    Día {i + 1}: {d.title}
                  </span>
                  {isToday && <span className="rounded bg-highlight px-1.5 py-px text-xs font-semibold text-[#22302a]">Hoy</span>}
                </p>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{d.task}</p>
                <p className="flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
                  {d.links.map((l) => (
                    <Link key={l.label} href={l.href} className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                      {l.label}
                    </Link>
                  ))}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
