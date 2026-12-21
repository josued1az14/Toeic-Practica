import type { Exercise, Part } from "@/lib/types";
import { ejercicios1 } from "./lote-1";
import { ejercicios2 } from "./lote-2";

/**
 * Banco de ejercicios ampliado (pasos 15–19). Cada lote es un archivo con ejercicios por parte.
 * Todos llevan `skill` (la misma etiqueta que usan las preguntas de examen) para que, cuando fallas
 * una pregunta en un simulacro, la web te ofrezca un ejercicio nuevo de esa misma habilidad (AP-05).
 */
export type ExerciseBatch = { id: string; exercises: Partial<Record<Part, Exercise[]>> };

const BATCHES: ExerciseBatch[] = [ejercicios1, ejercicios2];

export function bankFor(part: Part): Exercise[] {
  return BATCHES.flatMap((b) => b.exercises[part] ?? []);
}

export const exerciseBatches = BATCHES;
