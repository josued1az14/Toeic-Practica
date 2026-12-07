import type { Test } from "@/lib/types";
import { INTRO } from "./helpers";

const STANDARD_INTROS = new Set<string>(Object.values(INTRO));

/**
 * Une dos simulacros de 50 preguntas en un examen completo de 100, ordenado por partes
 * como el TOEIC real (Part 1 → 4 o Part 5 → 7). Solo se conserva la instrucción del primer
 * bloque de cada parte; los ids no cambian, así que los errores se guardan igual.
 */
export function mergeTests(id: string, title: string, a: Test, b: Test, minutes: number, description: string): Test {
  const sets = [...a.sets, ...b.sets]
    .map((set, order) => ({ set, order }))
    .sort((x, y) => x.set.part - y.set.part || x.order - y.order)
    .map(({ set }) => set);
  const seen = new Set<number>();
  return {
    id,
    title,
    section: a.section,
    variant: "full",
    description,
    minutes,
    sets: sets.map((set) => {
      // La instrucción general de cada parte va una sola vez; las propias (Part 7, "three speakers") se quedan.
      if (!set.intro || !STANDARD_INTROS.has(set.intro)) return set;
      if (seen.has(set.part)) {
        const { intro: _intro, ...rest } = set;
        return rest;
      }
      seen.add(set.part);
      return set;
    }),
  };
}
