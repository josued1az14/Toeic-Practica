import type { Exercise } from "@/lib/types";

/**
 * Ayudas para escribir lotes de ejercicios: la opción correcta se escribe primero y la función
 * la coloca en una posición que depende del id (estable entre compilaciones), para que la clave
 * quede repartida sin depender de quien escribe.
 */
type Level = 600 | 785 | 900;

function hash(s: string): number {
  // FNV-1a + mezcla final (murmur3 fmix32): ids consecutivos no producen una clave cíclica.
  let h = 0x811c9dc5;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0;
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return h >>> 0;
}

function place(id: string, options: string[]): { options: string[]; answer: number } {
  const n = options.length;
  const answer = hash(id) % n;
  const others = options.slice(1);
  const out = [...others.slice(0, answer), options[0], ...others.slice(answer)];
  return { options: out, answer };
}

const L3 = ["A", "B", "C"];

/** Part 2: pregunta + [correcta, distractor, distractor]. */
export function p2(id: string, question: string, opts: [string, string, string], explanation: string, skill: string, level: Level = 600): Exercise {
  const { options, answer } = place(id, opts);
  const audio = `${question} A. ${options[0]} B. ${options[1]} C. ${options[2]}`;
  return { id, prompt: "Escucha y elige la mejor respuesta.", options: L3, answer, explanation, audio, skill, level };
}

/** Part 3 y 4: guion + pregunta en español + [correcta, …3 distractores]. */
export function p34(id: string, audio: string, question: string, opts: [string, string, string, string], explanation: string, skill: string, level: Level = 785): Exercise {
  const { options, answer } = place(id, opts);
  return { id, prompt: question, options, answer, explanation, audio, skill, level };
}

/** Part 5, 6 y 7: enunciado (oración, texto o texto + pregunta) + [correcta, …]. */
export function pr(id: string, prompt: string, opts: string[], explanation: string, skill: string, level: Level = 600): Exercise {
  const { options, answer } = place(id, opts);
  return { id, prompt, options, answer, explanation, skill, level };
}

const L4 = ["A", "B", "C", "D"];

/**
 * Part 1: foto (public/photos/<image>.jpg) + [frase correcta, …3 distractores].
 * Las frases se escuchan ("A. … B. …") y no se imprimen, como en el examen.
 */
export function p1(id: string, image: string, alt: string, opts: [string, string, string, string], explanation: string, level: Level = 600, at?: number): Exercise {
  // «at» fija la letra correcta cuando el reparto automático deja una letra con muy pocas respuestas
  const placed = place(id, opts);
  const { options, answer } = at === undefined ? placed : { options: [...opts.slice(1, at + 1), opts[0], ...opts.slice(at + 1)], answer: at };
  const audio = options.map((o, i) => `${L4[i]}. ${o}`).join(" ");
  const skill = /No hay personas/.test(alt) ? "fotografía: estado" : "fotografía: acción";
  return { id, prompt: "Mira la foto y escucha las cuatro frases. ¿Cuál la describe mejor?", options: L4, answer, explanation, audio, image: `/photos/${image}.jpg`, imageAlt: alt, skill, level };
}
