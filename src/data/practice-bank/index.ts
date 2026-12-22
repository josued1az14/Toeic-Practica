import type { Exercise, Part } from "@/lib/types";
import { ejercicios1 } from "./lote-1";
import { ejercicios2 } from "./lote-2";
import { ejercicios3 } from "./lote-3";
import { ejercicios4 } from "./lote-4";
import { ejercicios5 } from "./lote-5";
import { ejercicios6 } from "./lote-6";
import { ejercicios7 } from "./lote-7";
import { ejercicios8 } from "./lote-8";

/**
 * Banco de ejercicios ampliado (pasos 15–19). Cada lote es un archivo con ejercicios por parte.
 * Todos llevan `skill` (la misma etiqueta que usan las preguntas de examen) para que, cuando fallas
 * una pregunta en un simulacro, la web te ofrezca un ejercicio nuevo de esa misma habilidad (AP-05).
 */
export type ExerciseBatch = { id: string; exercises: Partial<Record<Part, Exercise[]>> };

const BATCHES: ExerciseBatch[] = [ejercicios1, ejercicios2, ejercicios3, ejercicios4, ejercicios5, ejercicios6, ejercicios7, ejercicios8];

export function bankFor(part: Part): Exercise[] {
  return BATCHES.flatMap((b) => b.exercises[part] ?? []);
}

export const exerciseBatches = BATCHES;
