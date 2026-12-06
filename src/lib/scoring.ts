import type { Section } from "./types";

/**
 * Estimación NO oficial. ETS no publica una tabla fija: cada versión del examen
 * se "equipara" estadísticamente. Esta curva se aproxima a las tablas de
 * referencia que circulan en materiales de preparación: Listening suele dar
 * un poco más de puntos que Reading con el mismo número de aciertos.
 */
export function estimateSectionScore(section: Section, correct: number, total = 100): number {
  if (total <= 0) return 5;
  const pct = Math.max(0, Math.min(1, correct / total));
  const curve = section === "listening" ? Math.pow(pct, 0.9) : Math.pow(pct, 1.1);
  const raw = 5 + curve * 490;
  return Math.max(5, Math.min(495, Math.round(raw / 5) * 5));
}

export interface Level {
  min: number;
  name: string;
  cefr: string;
  description: string;
}

/** Rangos de referencia para el total (10–990). */
export const levels: Level[] = [
  { min: 945, name: "Experto", cefr: "C1", description: "Te comunicas con fluidez en casi cualquier situación de trabajo." },
  { min: 785, name: "Avanzado", cefr: "B2", description: "Manejas reuniones, correos y documentos complejos con pocos errores." },
  { min: 550, name: "Intermedio alto", cefr: "B1", description: "Entiendes la mayoría de textos y conversaciones de trabajo cotidianas." },
  { min: 225, name: "Intermedio bajo", cefr: "A2", description: "Entiendes mensajes sencillos y frases frecuentes del trabajo." },
  { min: 10, name: "Básico", cefr: "A1", description: "Reconoces palabras y frases muy básicas." },
];

export function levelFor(total: number): Level {
  return levels.find((l) => total >= l.min) ?? levels[levels.length - 1];
}
