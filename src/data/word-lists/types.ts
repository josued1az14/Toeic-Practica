export type ListCategory = "verbos" | "sustantivos" | "adjetivos" | "sufijos";

export interface ListWord {
  term: string;
  /** Tipo de palabra en español (verbo, sustantivo, adjetivo, adverbio, verbo frasal). */
  pos: string;
  es: string;
  example: string;
  syn?: string;
  ant?: string;
  /** Palabra base de la familia (en las listas de sufijos). */
  root?: string;
  /** Aclaración: palabra poco común en TOEIC, ortografía, falso amigo… */
  note?: string;
  /** Letra del grupo (G, H, I…) o "" en las listas de sufijos. */
  letter: string;
}

export interface WordList {
  slug: string;
  number: number;
  title: string;
  category: ListCategory;
  /** Explicación corta de para qué sirve la lista en el TOEIC. */
  intro: string;
  /** Consejo original del profesor (AE TIP), tal cual viene en el documento. */
  tip: string;
  words: ListWord[];
}

/**
 * Formato compacto de cada línea: "término|significado|ejemplo|sinónimo|antónimo|nota|raíz".
 * Las líneas que empiezan con "# X" abren el grupo de la letra X.
 */
export function parseList(block: string, pos: string | ((term: string) => string)): ListWord[] {
  let letter = "";
  const words: ListWord[] = [];
  for (const raw of block.trim().split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      letter = line.slice(1).trim();
      continue;
    }
    const [term, es, example, syn, ant, note, root] = line.split("|").map((s) => s.trim());
    words.push({
      term,
      pos: typeof pos === "function" ? pos(term) : pos,
      es,
      example,
      letter,
      ...(syn ? { syn } : {}),
      ...(ant ? { ant } : {}),
      ...(note ? { note } : {}),
      ...(root ? { root } : {}),
    });
  }
  return words;
}

/** Los verbos frasales (dos palabras) se marcan aparte: en el TOEIC salen mucho en Part 2 y 3. */
export const verbPos = (term: string) => (term.includes(" ") ? "verbo frasal" : "verbo");
