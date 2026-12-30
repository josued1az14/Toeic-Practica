"use client";

import { useState } from "react";

import { progress } from "@/lib/progress";

interface Props {
  score: number;
  max: 495 | 990;
  label: string;
  note: string;
  sessionId: string;
  /** Material ya visto: no se compara con intentos anteriores. */
  repeat: boolean;
}

/** Total del examen completo anterior hecho con material nuevo (Listening + Reading de la misma sesión). */
function previousTotal(sessionId: string): number | null {
  const bySession = new Map<string, number[]>();
  for (const a of progress.get().attempts) {
    if (!a.sessionId || a.sessionId === sessionId || a.repeat || a.total !== 100) continue;
    bySession.set(a.sessionId, [...(bySession.get(a.sessionId) ?? []), a.estimated]);
  }
  // Los intentos se guardan del más nuevo al más viejo
  for (const parts of bySession.values()) if (parts.length === 2) return parts[0] + parts[1];
  return null;
}

/** El puntaje en grande, sobre su escala, con tu meta marcada y el cambio desde el examen anterior. */
export function ScoreHero({ score, max, label, note, sessionId, repeat }: Props) {
  const [prev] = useState(() => (max === 990 && !repeat ? previousTotal(sessionId) : null));
  const [goal] = useState(() => (max === 990 ? (progress.get().goal?.target ?? null) : null));
  const min = max === 990 ? 10 : 5;
  const pos = (v: number) => Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));
  const diff = prev === null ? null : score - prev;

  return (
    <section className="space-y-5 rounded-2xl bg-[#1e5b4f] p-6 text-white sm:p-8" aria-label={label}>
      <div>
        <p className="text-white/85">{label}</p>
        <p className="font-display text-7xl leading-none font-extrabold tracking-tight tabular-nums sm:text-8xl">
          {score}
          <span className="text-2xl font-semibold tracking-normal text-white/70"> / {max}</span>
        </p>
      </div>
      <div aria-hidden className="space-y-1.5">
        <div className="relative h-3 rounded-full bg-white/20">
          <div className="score-grow h-full min-w-3 rounded-full bg-[#f3d250]" style={{ width: `${pos(score)}%` }} />
          {goal !== null && <span className="absolute -inset-y-1.5 w-0.5 bg-white" style={{ left: `${pos(goal)}%` }} />}
        </div>
        <div className="flex justify-between text-xs text-white/75 tabular-nums">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
      <div className="space-y-1">
        {goal !== null && (
          <p className="font-semibold">
            {score >= goal ? `Llegaste a tu meta de ${goal}.` : `Te faltan ${goal - score} puntos para tu meta de ${goal}.`}
          </p>
        )}
        {diff !== null && (
          <p>
            {diff === 0 ? "Igual que en tu examen anterior." : `${Math.abs(diff)} puntos ${diff > 0 ? "más" : "menos"} que en tu examen anterior (${prev}).`}
          </p>
        )}
        <p className="text-sm text-white/85">{note}</p>
      </div>
    </section>
  );
}
