"use client";

import { cardId } from "@/data/vocabulary";
import { listTopicSlug, type WordList } from "@/data/word-lists";
import { statusOf, useSrs } from "@/lib/srs";

/** Cuántas palabras de la lista ya dominas en el repaso diario. */
export function ListProgress({ list }: { list: WordList }) {
  const cards = useSrs();
  const topic = listTopicSlug(list.slug);
  const seen = list.words.filter((w) => cards[cardId(topic, w.term)]).length;
  const mastered = list.words.filter((w) => statusOf(cards[cardId(topic, w.term)]) === "dominada").length;
  const pct = Math.round((seen / list.words.length) * 100);
  // Sin empezar no hay nada que mostrar
  if (seen === 0) return null;
  return (
    <div className="space-y-1">
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs text-muted-foreground">
        {seen} vistas en el repaso · {mastered} dominadas
      </p>
    </div>
  );
}
