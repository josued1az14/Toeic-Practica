import { allTests, fullExams, getTest, randomTest } from "@/data/tests";
import type { Attempt } from "./progress";
import type { Test } from "./types";

const ids = (t: Test) => t.sets.flatMap((s) => s.questions.map((q) => q.id));

/** "full:1" → [Listening, Reading]; un id normal → [esa sección]. */
export function testsForSelection(value: string): Test[] {
  const r = /^random:(\d+):(full|listening|reading)$/.exec(value);
  if (r) {
    const seed = Number(r[1]);
    if (r[2] === "full") return [randomTest(seed, "listening"), randomTest(seed, "reading")];
    return [randomTest(seed, r[2] as "listening" | "reading")];
  }
  if (value.startsWith("full:")) {
    const f = fullExams.find((e) => e.id === value.slice(5));
    return f ? [f.listening, f.reading] : [];
  }
  const t = getTest(value);
  return t ? [t] : [];
}

/**
 * EX-03: fracción de las preguntas elegidas que ya viste en intentos anteriores.
 * Se compara por id de pregunta, así se detecta también el material repetido entre
 * simulacros y las prácticas completas A y B.
 */
export function exposureOf(selected: Test[], attempts: Attempt[]): number {
  const seen = new Set<string>();
  const attempted = new Set(attempts.map((a) => a.testId));
  for (const t of allTests) if (attempted.has(t.id)) for (const id of ids(t)) seen.add(id);
  // Exámenes aleatorios ya hechos: se rearman con su semilla
  for (const id of attempted) if (id.startsWith("random-")) for (const q of ids(getTest(id) ?? { sets: [] } as unknown as Test)) seen.add(q);
  const mine = selected.flatMap(ids);
  if (!mine.length) return 0;
  return mine.filter((id) => seen.has(id)).length / mine.length;
}
