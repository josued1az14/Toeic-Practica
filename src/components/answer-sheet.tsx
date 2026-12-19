"use client";

import Link from "next/link";

import { Bubble } from "@/components/bubble";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export interface SheetRow {
  part: number;
  name: string;
  ids: string[];
}

const SLOTS = 10;

/**
 * Tu progreso dibujado como la hoja de respuestas del examen: cada fila es una parte y cada
 * burbuja rellena es un 10 % de sus ejercicios de Práctica resueltos bien.
 */
export function AnswerSheet({ rows }: { rows: SheetRow[] }) {
  const { exercises } = useProgress();
  const stats = rows.map((r) => ({ ...r, right: r.ids.filter((id) => exercises[id]).length }));
  const totalRight = stats.reduce((n, r) => n + r.right, 0);
  const total = stats.reduce((n, r) => n + r.ids.length, 0);

  const section = (title: string, list: typeof stats) => (
    <div>
      <p className="border-y bg-muted/40 px-4 py-1.5 text-[13px] font-semibold text-muted-foreground first:border-t-0 sm:px-5">{title}</p>
      <ul className="divide-y divide-dashed">
        {list.map((r) => {
          const filled = r.ids.length ? Math.round((r.right / r.ids.length) * SLOTS) : 0;
          return (
            <li key={r.part}>
              <Link href={`/practica/?parte=${r.part}`} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 px-4 py-2.5 hover:bg-accent/60 sm:grid-cols-[7.5rem_1fr_auto] sm:px-5">
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold">Part {r.part}</span>
                  <span className="hidden text-xs text-muted-foreground sm:block">{r.name}</span>
                </span>
                <span className="flex gap-1 sm:gap-1.5" aria-label={`${r.right} de ${r.ids.length} ejercicios correctos`}>
                  {Array.from({ length: SLOTS }, (_, i) => (
                    <Bubble key={i} letter="" state={i < filled ? "selected" : "empty"} className={cn("size-3.5 border sm:size-4", i >= filled && "border-foreground/25")} />
                  ))}
                </span>
                <span className="w-12 text-right text-xs tabular-nums text-muted-foreground">
                  {r.right}/{r.ids.length}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="flex items-baseline justify-between gap-3 border-b-2 border-primary px-4 py-3 sm:px-5">
        <p className="font-display text-lg font-bold tracking-tight">Tu hoja de respuestas</p>
        <p className="text-sm tabular-nums text-muted-foreground">
          {totalRight} de {total}
        </p>
      </div>
      {section("Listening", stats.filter((r) => r.part <= 4))}
      {section("Reading", stats.filter((r) => r.part >= 5))}
      <p className="border-t bg-muted/50 px-4 py-3 text-sm text-muted-foreground sm:px-5">
        {totalRight === 0
          ? "Cada ejercicio que resuelves bien en Practicar rellena una parte de tu hoja."
          : "Cada burbuja rellena es un 10 % de los ejercicios de esa parte resueltos bien."}
      </p>
    </div>
  );
}
