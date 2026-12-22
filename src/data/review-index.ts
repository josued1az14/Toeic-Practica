import type { Exercise, Part } from "@/lib/types";
import { lessons } from "./lessons";
import { accentPairs, connected, dictation, minimalPairs, numbers, type ChoiceItem, type DictationItem } from "./listening-lab";
import { practiceParts } from "./practice";

/**
 * Índice para «Mis errores»: todo lo que se puede fallar fuera de los simulacros
 * (práctica por parte, ejercicios de lecciones y laboratorio), con su origen y su parte.
 */
export type Origin = "simulacro" | "diagnostico" | "practica" | "leccion" | "laboratorio";

export const ORIGIN_LABEL: Record<Origin, string> = {
  simulacro: "Simulacros y exámenes",
  diagnostico: "Diagnóstico",
  practica: "Práctica por parte",
  leccion: "Lecciones",
  laboratorio: "Laboratorio",
};

export type AccentPair = (typeof accentPairs)[number];

export type IndexedItem =
  | { kind: "exercise"; origin: "practica"; ex: Exercise; part: Part }
  | { kind: "exercise"; origin: "leccion"; ex: Exercise; part?: Part; lesson: { slug: string; title: string } }
  | { kind: "lab-choice"; origin: "laboratorio"; item: ChoiceItem; drill: string }
  | { kind: "lab-dictation"; origin: "laboratorio"; item: DictationItem }
  | { kind: "lab-accent"; origin: "laboratorio"; item: AccentPair };

export const reviewIndex = new Map<string, IndexedItem>();

for (const p of practiceParts) for (const ex of p.exercises) reviewIndex.set(ex.id, { kind: "exercise", origin: "practica", ex, part: p.part });
for (const l of lessons)
  for (const ex of l.exercises)
    if (!reviewIndex.has(ex.id)) reviewIndex.set(ex.id, { kind: "exercise", origin: "leccion", ex, part: l.parts?.[0], lesson: { slug: l.slug, title: l.title } });
for (const [drill, items] of [
  ["Números y fechas", numbers],
  ["Sonidos parecidos", minimalPairs],
  ["Habla enlazada", connected],
] as const)
  for (const item of items) reviewIndex.set(item.id, { kind: "lab-choice", origin: "laboratorio", item, drill });
for (const item of dictation) reviewIndex.set(item.id, { kind: "lab-dictation", origin: "laboratorio", item });
for (const item of accentPairs) reviewIndex.set(item.id, { kind: "lab-accent", origin: "laboratorio", item });

/** Ejercicios de práctica por habilidad: para ofrecer uno parecido después de un error. */
const bySkill = new Map<string, { ex: Exercise; part: Part }[]>();
for (const p of practiceParts)
  for (const ex of p.exercises)
    if (ex.skill) {
      const list = bySkill.get(ex.skill) ?? [];
      list.push({ ex, part: p.part });
      bySkill.set(ex.skill, list);
    }

/**
 * Un ejercicio parecido: misma habilidad (de la misma parte si se puede), distinto del que fallaste
 * y que todavía no hayas acertado. Sin habilidad, uno nuevo de la misma parte.
 */
export function similarExercise(skill: string | undefined, part: Part | undefined, excludeId: string, done: Record<string, boolean>): { ex: Exercise; part: Part } | null {
  const pool = (skill && bySkill.get(skill)) || (part ? practiceParts.find((p) => p.part === part)?.exercises.map((ex) => ({ ex, part })) : undefined) || [];
  const candidates = pool.filter((c) => c.ex.id !== excludeId && !done[c.ex.id]);
  const samePart = candidates.filter((c) => c.part === part);
  const list = samePart.length ? samePart : candidates;
  if (!list.length) return null;
  // Estable para el mismo error: no cambia en cada render.
  let h = 0;
  for (const ch of excludeId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}
