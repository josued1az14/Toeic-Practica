"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { ExerciseItem } from "@/components/learn/exercise-list";
import { DAILY } from "@/data/daily";
import { dayKey } from "@/lib/activity";
import type { Exercise } from "@/lib/types";

const KEY = "toeic-prep:daily";

/** Una pregunta distinta cada día, para responder sin salir de la portada. */
export function DailyQuestion() {
  const [today, setToday] = useState<{ ex: Exercise; chosen: number | null } | null>(null);

  // La fecha es la del celular: se elige al montar, no al generar el HTML.
  useEffect(() => {
    const d = new Date();
    const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    let chosen: number | null = null;
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { day: string; choice: number } | null;
      if (saved?.day === dayKey(d)) chosen = saved.choice;
    } catch {
      /* sin almacenamiento */
    }
    setToday({ ex: DAILY[n % DAILY.length], chosen });
  }, []);

  const remember = (choice: number | null) => {
    try {
      if (choice === null) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify({ day: dayKey(), choice }));
    } catch {
      /* sin almacenamiento */
    }
  };

  return (
    <section aria-labelledby="pregunta-dia" className="min-h-72 space-y-4 rounded-xl border bg-card p-5">
      <h2 id="pregunta-dia" className="text-xl font-bold">
        <span className="marker">Pregunta del día</span>
      </h2>
      {today && (
        <ExerciseItem
          ex={today.ex}
          index={0}
          bare
          initialChosen={today.chosen}
          onAnswer={(c) => remember(c)}
          onReset={() => remember(null)}
          after={
            <Link href="/practica/?parte=5" className="inline-block text-sm font-semibold text-primary underline underline-offset-4">
              Practicar más como esta
            </Link>
          }
        />
      )}
    </section>
  );
}
