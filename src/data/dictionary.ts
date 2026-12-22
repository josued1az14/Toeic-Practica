import { verbs, wordFamilies } from "./verbs";
import { vocabTopics } from "./vocabulary";

/**
 * Diccionario contextual: busca una palabra del texto en el vocabulario de la app
 * (3,000 términos, verbos con todas sus formas y familias de palabras). Sin conexión ni servicios externos.
 */
export interface DictEntry {
  term: string;
  pos: string;
  es: string;
  example?: string;
  /** Forma que se buscó, si no es la del diccionario (p. ej. "shipped" → "ship"). */
  from?: string;
  /** La misma palabra con otra función (p. ej. notice: verbo «notar» y sustantivo «aviso»). */
  also?: { pos: string; es: string }[];
}

const POS_ES: Record<string, string> = { noun: "sustantivo", verb: "verbo", adjective: "adjetivo", adverb: "adverbio", phrase: "expresión" };

const index = new Map<string, DictEntry>();
for (const t of vocabTopics)
  for (const w of t.words) {
    const key = w.term.toLowerCase();
    const pos = POS_ES[w.pos] ?? w.pos;
    const prev = index.get(key);
    if (!prev) index.set(key, { term: w.term, pos, es: w.es, example: w.example });
    else if (prev.pos !== pos && !prev.also?.some((a) => a.pos === pos)) prev.also = [...(prev.also ?? []), { pos, es: w.es }];
  }
/** Formas de los verbos → forma base. */
const forms = new Map<string, string>();
for (const v of verbs) {
  if (!index.has(v.base)) index.set(v.base, { term: v.base, pos: "verbo", es: v.es });
  for (const f of [v.s3, ...v.past.split("/"), v.pp, v.ing]) if (f && f !== v.base) forms.set(f.toLowerCase(), v.base);
}
for (const fam of wordFamilies)
  for (const [pos, word] of [["sustantivo", fam.noun], ["verbo", fam.verb], ["adjetivo", fam.adjective], ["adverbio", fam.adverb]] as const)
    if (word && word !== "—" && !index.has(word.toLowerCase())) index.set(word.toLowerCase(), { term: word, pos, es: `familia de «${fam.es}»` });

/** Posibles formas base de una palabra con terminación (-s, -ed, -ing, -ly…). */
function stems(w: string): string[] {
  const out: string[] = [];
  const add = (s: string) => s.length > 1 && out.push(s);
  if (w.endsWith("ies")) add(w.slice(0, -3) + "y");
  if (w.endsWith("es")) add(w.slice(0, -2));
  if (w.endsWith("s")) add(w.slice(0, -1));
  if (w.endsWith("ied")) add(w.slice(0, -3) + "y");
  if (w.endsWith("ed")) {
    add(w.slice(0, -2));
    add(w.slice(0, -1));
    if (/(.)\1ed$/.test(w)) add(w.slice(0, -3));
  }
  if (w.endsWith("ing")) {
    add(w.slice(0, -3));
    add(w.slice(0, -3) + "e");
    if (/(.)\1ing$/.test(w)) add(w.slice(0, -4));
  }
  if (w.endsWith("ily")) add(w.slice(0, -3) + "y");
  if (w.endsWith("ly")) add(w.slice(0, -2));
  if (w.endsWith("er")) add(w.slice(0, -2));
  if (w.endsWith("est")) add(w.slice(0, -3));
  return out;
}

export function lookup(raw: string): DictEntry | null {
  const w = raw
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/^[^a-z]+|[^a-z]+$/g, "")
    .replace(/'s$/, "");
  if (!w || w.length > 40) return null;
  const direct = index.get(w);
  if (direct) return direct;
  const base = forms.get(w);
  if (base && index.has(base)) return { ...index.get(base)!, from: raw.trim() };
  for (const s of stems(w)) {
    const hit = index.get(s) ?? (forms.get(s) ? index.get(forms.get(s)!) : undefined);
    if (hit) return { ...hit, from: raw.trim() };
  }
  return null;
}

export const dictionarySize = index.size;
