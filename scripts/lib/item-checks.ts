/**
 * Controles de calidad por ítem, compartidos por check-content (bloquea la publicación)
 * y audit-exams (llena las fichas de revisión).
 */
import type { Exercise, Question, QuestionSet } from "../../src/lib/types";

export const norm = (t: string) => t.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();

/** Texto que el estudiante oye o lee en el set: sirve para comprobar las citas de la explicación. */
export const contextOf = (set: QuestionSet) =>
  norm([...(set.script ?? []).map((l) => l.text), ...(set.passages ?? []).map((p) => p.body)].join(" "));

/** Pista por longitud: la correcta es claramente la más larga (los estudiantes aprenden a buscarla). */
export function lengthCue(options: string[], correct: string, part?: number): boolean {
  if (options.length !== 4 || part === 5 || part === 6) return false;
  const others = options.filter((t) => t !== correct).map((t) => t.length);
  return correct.length > Math.max(...others) * 1.35;
}

/** Citas en inglés de la explicación ('...') que no aparecen en el audio, el texto ni las opciones. */
const ES = /\b(de|la|el|para|que|en|esta|este|los|las|una|un|con|por|del|al|es|se|no|y|o)\b/;
const EN = /\b(the|a|an|to|of|is|are|you|we|i|it|in|on|for|and|will|be)\b/;
const looksSpanish = (t: string) => ES.test(t) && !EN.test(t);

export function missingQuotes(explanation: string, context: string, options: string[]): string[] {
  const out: string[] = [];
  for (const m of explanation.matchAll(/'([^']{6,})'/g)) {
    const quote = norm(m[1]).replace(/[.,!?]+$/, "");
    if (/[a-z]/.test(quote) && /^[\x20-\x7e]+$/.test(quote) && !looksSpanish(quote) && context && !context.includes(quote) && !options.some((o) => norm(o).includes(quote)))
      out.push(m[1]);
  }
  return out;
}

export const citesLetter = (explanation: string) => /\b(opción|la|letra) [ABCD]\b/.test(explanation);

/** Señales de una pregunta de examen. */
export function questionSignals(q: Question, set: QuestionSet): string[] {
  const opts = q.options.map((o) => o.text);
  const correct = q.options.find((o) => o.id === q.answer)?.text ?? "";
  const s: string[] = [];
  if (lengthCue(opts, correct, set.part)) s.push("correcta mucho más larga");
  if (new Set(opts.map(norm)).size !== opts.length) s.push("opciones repetidas");
  if (!q.explanation || q.explanation.length < 15) s.push("explicación corta");
  if (citesLetter(q.explanation ?? "")) s.push("explicación cita una letra");
  for (const m of missingQuotes(q.explanation ?? "", contextOf(set), opts)) s.push(`cita no encontrada: "${m}"`);
  return s;
}

/** Señales de un ejercicio de práctica. */
export function exerciseSignals(ex: Exercise): string[] {
  const s: string[] = [];
  const correct = ex.options[ex.answer] ?? "";
  if (lengthCue(ex.options, correct)) s.push("correcta mucho más larga");
  if (new Set(ex.options.map(norm)).size !== ex.options.length) s.push("opciones repetidas");
  if (ex.explanation.length < 15) s.push("explicación corta");
  if (citesLetter(ex.explanation)) s.push("explicación cita una letra");
  return s;
}

/** ¿El ejemplo usa la palabra (o una forma suya)? */
export function exampleUsesTerm(term: string, example: string): boolean {
  const ex = norm(example);
  const words = norm(term).replace(/^to /, "").split(" ");
  return words.every((w) => {
    if (w.length <= 3) return ex.includes(w);
    const root = w.length > 5 ? w.slice(0, w.length - 2) : w.slice(0, w.length - 1);
    return ex.includes(root);
  });
}
