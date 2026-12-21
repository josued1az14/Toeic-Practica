import type { Part } from "./types";

/**
 * Cada error lleva a su teoría y a una práctica distinta (AP-05).
 * Primero se busca por habilidad (gramática concreta); si no hay, por la parte del examen.
 */
const BY_SKILL: [RegExp, string, string][] = [
  [/tipos de palabra|adjetivos -ed/, "tipos-de-palabra", "Tipos de palabra"],
  [/tiempos verbales|formas verbales|futuro/, "tiempos-verbales", "Tiempos verbales"],
  [/conectores|causa|condición/, "conectores", "Conectores"],
  [/preposiciones|colocaciones/, "preposiciones", "Preposiciones"],
  [/voz pasiva|causativos/, "voz-pasiva", "Voz pasiva"],
  [/comparativos/, "comparativos-superlativos", "Comparativos"],
  [/gerundio/, "gerundio-infinitivo", "Gerundio e infinitivo"],
  [/pronombres relativos/, "pronombres-relativos", "Pronombres relativos"],
  [/pronombres/, "pronombres", "Pronombres"],
  [/concordancia|cuantificadores/, "concordancia-sujeto-verbo", "Concordancia"],
  [/condicionales|inversión|subjuntivo/, "condicionales", "Condicionales"],
  [/vocabulario|sinónimo/, "palabras-que-confunden", "Palabras que se confunden"],
  [/insertar oración/, "part-6-textos", "Part 6: insertar oraciones"],
];

const BY_PART: Record<Part, [string, string]> = {
  1: ["part-1-fotografias", "Part 1: fotografías"],
  2: ["part-2-pregunta-respuesta", "Part 2: pregunta y respuesta"],
  3: ["part-3-4-conversaciones", "Part 3 y 4: conversaciones"],
  4: ["part-3-4-conversaciones", "Part 3 y 4: charlas"],
  5: ["part-5-oraciones", "Part 5: oraciones"],
  6: ["part-6-textos", "Part 6: textos"],
  7: ["part-7-lectura", "Part 7: lectura"],
};

export function lessonFor(skill: string, part: Part): { href: string; title: string } {
  const hit = BY_SKILL.find(([re]) => re.test(skill));
  const [slug, title] = hit ? [hit[1], hit[2]] : BY_PART[part];
  return { href: `/aprender/${slug}/`, title };
}

/** Práctica de la misma parte, con otras preguntas. */
/** Práctica de la parte; con habilidad, primero los ejercicios nuevos de esa habilidad (AP-05). */
export const practiceFor = (part: Part, skill?: string) =>
  `/practica/?parte=${part}${skill ? `&habilidad=${encodeURIComponent(skill)}` : ""}`;

/** Tiempo de referencia por pregunta en Reading (segundos), para separar lentitud de baja precisión. */
export const TARGET_SECONDS: Partial<Record<Part, number>> = { 5: 20, 6: 30, 7: 61 };
