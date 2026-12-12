import { adjectiveLists } from "./adjectives";
import { nounLists } from "./nouns";
import { suffixLists } from "./suffixes";
import type { ListCategory, ListWord, WordList } from "./types";
import { verbLists } from "./verbs";

export type { ListCategory, ListWord, WordList } from "./types";

/** Listas del curso, en el orden de los documentos del profesor. */
export const wordLists: WordList[] = [...verbLists, ...nounLists, ...adjectiveLists, ...suffixLists].sort((a, b) => a.number - b.number);

export const getWordList = (slug: string) => wordLists.find((l) => l.slug === slug);

export const LIST_CATEGORIES: { id: ListCategory; title: string; description: string }[] = [
  { id: "verbos", title: "Verbos", description: "Acciones y verbos frasales, de la G a la O." },
  { id: "sustantivos", title: "Sustantivos", description: "Cosas, personas e ideas, de la J a la O." },
  { id: "adjetivos", title: "Adjetivos", description: "Palabras para describir, G–I y M–O." },
  { id: "sufijos", title: "Sufijos y familias", description: "-y (adjetivos), -ness (sustantivos) y -ly (adverbios)." },
];

/** Id del tema de repaso espaciado para cada lista (se suma al repaso diario). */
export const listTopicSlug = (slug: string) => `lista-${slug}`;

/** Método del profesor, paso a paso, para estudiar cualquier lista. */
export const STUDY_STEPS = [
  { title: "Escucha", text: "Toca el altavoz de cada palabra y fíjate en el acento y la sílaba fuerte." },
  { title: "Repite", text: "Dila en voz alta varias veces, despacio y luego a velocidad normal." },
  { title: "Escribe", text: "Escribe tu propia oración con la palabra, mejor si es de trabajo." },
  { title: "Grábate", text: "Graba la palabra y tu oración, y escúchate." },
  { title: "Conecta", text: "Aprende el sinónimo y el antónimo, y busca palabras de la misma familia." },
  { title: "Compara", text: "Vuelve a escuchar el audio, grábate otra vez y nota cómo mejoras." },
] as const;

/** Formas irregulares que no están en el conjugador. */
const IRREGULAR: Record<string, string[]> = {
  kneel: ["knelt", "kneeled"],
  light: ["lit", "lighted"],
  leap: ["leapt", "leaped"],
  outdo: ["outdid", "outdone"],
  outshine: ["outshone"],
  hold: ["held"],
  lend: ["lent"],
  make: ["made"],
  give: ["gave", "given"],
};

/** Forma de la palabra tal como aparece en el ejemplo (para la práctica de completar), o null. */
export function findInExample(w: ListWord, irregular: string[] = []): string | null {
  const direct = w.example.match(new RegExp(`\\b${w.term.replace(/[-]/g, "\\-")}\\b`, "i"));
  if (direct) return direct[0];
  const head = w.term.split(" ")[0];
  const rest = w.term.split(" ").slice(1).join(" ");
  const base = head.toLowerCase();
  const stems = new Set([base, base.replace(/e$/, ""), base.replace(/y$/, "i"), ...irregular.map((f) => f.toLowerCase()), ...(IRREGULAR[head.toLowerCase()] ?? [])]);
  if (/[^aeiou][aeiou][bdgmnprt]$/.test(base)) stems.add(base + base[base.length - 1]);
  const words = w.example.match(/[A-Za-z']+/g) ?? [];
  for (let i = 0; i < words.length; i++) {
    const token = words[i].toLowerCase();
    const hit = [...stems].some((s) => token === s || (token.startsWith(s) && /^(s|es|d|ed|ing|ies|ied|ly|er)$/.test(token.slice(s.length))));
    if (!hit) continue;
    if (!rest) return words[i];
    // verbos frasales: la partícula puede ir justo después o separada (knock the wall down)
    const restWords = rest.split(" ");
    const tail = words.slice(i + 1, i + 1 + restWords.length).join(" ").toLowerCase();
    if (tail === rest.toLowerCase()) return `${words[i]} ${words.slice(i + 1, i + 1 + restWords.length).join(" ")}`;
  }
  return null;
}
