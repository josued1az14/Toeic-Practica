import type { VocabTopic } from "@/lib/types";
import { parseWords } from "../vocabulary-extra";
import { lote1 } from "./lote-1";
import { lote2 } from "./lote-2";
import { lote3 } from "./lote-3";
import { lote4 } from "./lote-4";
import { lote5 } from "./lote-5";

/**
 * Banco de vocabulario ampliado (pasos 10–14). Cada lote es un archivo con temas en formato compacto
 * "término|tipo|significado|ejemplo" (tipos: n, v, adj, adv, ph). Para añadir un lote:
 * 1. Copia docs/plantillas/vocabulario.md en src/data/vocab-bank/lote-N.ts.
 * 2. Impórtalo abajo y súmalo a BATCHES.
 * Si un tema ya existe (mismo slug), las palabras se suman a ese tema.
 */
export interface VocabBatch {
  id: string;
  topics: { slug: string; title: string; words: string }[];
}

const BATCHES: VocabBatch[] = [lote1, lote2, lote3, lote4, lote5];

export function mergeBank(topics: VocabTopic[]): VocabTopic[] {
  const out = topics.map((t) => ({ ...t, words: [...t.words] }));
  for (const batch of BATCHES)
    for (const t of batch.topics) {
      const words = parseWords(t.words);
      const existing = out.find((o) => o.slug === t.slug);
      if (existing) existing.words.push(...words);
      else out.push({ slug: t.slug, title: t.title, words });
    }
  return out;
}

export const vocabBatches = BATCHES;
