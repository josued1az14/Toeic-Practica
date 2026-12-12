import type { VocabTopic } from "@/lib/types";

import { vocabTopics } from "./vocabulary";
import { listTopicSlug, wordLists } from "./word-lists";

/** Todo lo que entra al repaso diario: temas de negocios + listas del curso. */
export const reviewTopics: VocabTopic[] = [
  ...vocabTopics,
  ...wordLists.map((l) => ({
    slug: listTopicSlug(l.slug),
    title: `Lista: ${l.title}`,
    words: l.words.map((w) => ({
      term: w.term,
      pos: (w.pos.startsWith("verbo") ? "verb" : w.pos === "sustantivo" ? "noun" : w.pos === "adjetivo" ? "adjective" : "adverb") as VocabTopic["words"][number]["pos"],
      es: w.es,
      example: w.example,
    })),
  })),
];
