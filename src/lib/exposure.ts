import { allTests, fullExams, getTest } from "@/data/tests";
import type { Attempt } from "./progress";
import type { Test } from "./types";

const ids = (t: Test) => t.sets.flatMap((s) => s.questions.map((q) => q.id));

/** "full:1" → [Listening, Reading]; un id normal → [esa sección]. */
export function testsForSelection(value: string): Test[] {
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
  const mine = selected.flatMap(ids);
  if (!mine.length) return 0;
  return mine.filter((id) => seen.has(id)).length / mine.length;
}
