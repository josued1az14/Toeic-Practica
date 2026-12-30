"use client";

import { Flame } from "lucide-react";

import { dayKey, streakOf, useActivity } from "@/lib/activity";
import { cn } from "@/lib/utils";

const NAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const SHORT = ["D", "L", "M", "X", "J", "V", "S"];

/** Los últimos 7 días como una fila de la hoja de respuestas: burbuja rellena = día con estudio. */
export function WeekStrip() {
  const act = useActivity();
  if (Object.keys(act).length === 0) return null;
  const streak = streakOf(act);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { key: dayKey(d), wd: d.getDay(), on: !!act[dayKey(d)], today: i === 6 };
  });
  const studied = days.filter((d) => d.on).length;
  const doneToday = days[6].on;

  return (
    <section aria-label="Tus últimos 7 días" className="space-y-4 rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{streak > 1 ? `${streak} días seguidos` : `${studied} de 7 días`}</h2>
        <Flame className={cn("size-7", streak > 0 ? "fill-[var(--highlight)] text-warning" : "text-muted-foreground")} aria-hidden />
      </div>
      <ol className="flex justify-between">
        {days.map((d) => (
          <li key={d.key} className="flex flex-col items-center gap-1">
            <span
              className={cn(
                "grid size-9 place-items-center rounded-full border-[1.5px] font-display text-sm font-bold",
                d.on ? "border-primary bg-primary text-primary-foreground" : "border-foreground/30 text-foreground/60",
                d.today && "ring-2 ring-[var(--highlight)] ring-offset-2 ring-offset-card"
              )}
              aria-hidden
            >
              {SHORT[d.wd]}
            </span>
            <span className="sr-only">
              {d.today ? "Hoy" : NAMES[d.wd]}: {d.on ? "estudiaste" : "sin estudio"}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted-foreground">
        {doneToday ? "Hoy ya cuenta. Vuelve mañana para seguir la racha." : "Responde una pregunta y hoy también cuenta."}
      </p>
    </section>
  );
}
