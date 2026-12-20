import type { Section } from "./types";

/**
 * Estimación NO oficial. ETS no publica una tabla fija: cada versión del examen
 * se "equipara" estadísticamente. Esta curva se aproxima a las tablas de
 * referencia que circulan en materiales de preparación: Listening suele dar
 * un poco más de puntos que Reading con el mismo número de aciertos.
 */
/** Versión del método de estimación: la calculadora y los informes usan la misma (EV-04). */
export const SCORING_VERSION = "v2 (dic 2026)";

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

/**
 * Mínimos de ETS por habilidad para cada nivel del Marco Común Europeo (MCER).
 * El nivel se da por habilidad; la suma de mínimos del total es solo orientativa.
 */
export const CEFR_MINIMUMS: Record<Section, [string, number][]> = {
  listening: [["C1", 490], ["B2", 400], ["B1", 275], ["A2", 110], ["A1", 60]],
  reading: [["C1", 455], ["B2", 385], ["B1", 275], ["A2", 115], ["A1", 60]],
};

/** Nivel MCER de una sección (5–495). Por debajo de 60: "Por debajo del umbral A1". */
export function cefrForSection(section: Section, score: number): { code: string; label: string } {
  const hit = CEFR_MINIMUMS[section].find(([, min]) => score >= min);
  return hit ? { code: hit[0], label: hit[0] } : { code: "<A1", label: "Por debajo del umbral A1" };
}

/** Rangos orientativos para el total (10–990): suma de los mínimos de cada habilidad. */
export const levels: Level[] = [
  { min: 945, name: "Experto", cefr: "C1", description: "Te comunicas con fluidez en casi cualquier situación de trabajo." },
  { min: 785, name: "Avanzado", cefr: "B2", description: "Manejas reuniones, correos y documentos complejos con pocos errores." },
  { min: 550, name: "Intermedio alto", cefr: "B1", description: "Entiendes la mayoría de textos y conversaciones de trabajo cotidianas." },
  { min: 225, name: "Intermedio bajo", cefr: "A2", description: "Entiendes mensajes sencillos y frases frecuentes del trabajo." },
  { min: 120, name: "Básico", cefr: "A1", description: "Reconoces palabras y frases muy básicas." },
  { min: 10, name: "Inicial", cefr: "<A1", description: "Por debajo del umbral A1: empieza por el vocabulario y la Part 1 y 2." },
];

export function levelFor(total: number): Level {
  return levels.find((l) => total >= l.min) ?? levels[levels.length - 1];
}
