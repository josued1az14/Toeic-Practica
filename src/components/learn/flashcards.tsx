"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Shuffle, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NARRATOR, playScript } from "@/lib/speech";
import type { VocabTopic, VocabWord } from "@/lib/types";
import { VocabIcon } from "@/components/learn/vocab-icons";

export const POS_ES: Record<VocabWord["pos"], string> = {
  noun: "sustantivo",
  verb: "verbo",
  adjective: "adjetivo",
  adverb: "adverbio",
  phrase: "expresión",
};

function Deck({ topic }: { topic: VocabTopic }) {
  const [order, setOrder] = useState(() => topic.words.map((_, i) => i));
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const word = topic.words[order[i]];

  const go = (d: number) => {
    setFlipped(false);
    setI((x) => (x + d + order.length) % order.length);
  };

  const say = (e: React.MouseEvent) => {
    e.stopPropagation();
    playScript([{ speaker: NARRATOR.id, text: `${word.term}. ${word.example}` }], [NARRATOR], { rate: 0.9 });
  };

  return (
    <div className="space-y-4">
      <button
        onClick={() => setFlipped((f) => !f)}
        className="relative grid min-h-60 w-full place-items-center rounded-2xl border bg-card p-6 text-center shadow-sm transition-colors hover:bg-accent/40"
        aria-label="Voltear tarjeta"
      >
        <span className="absolute top-3 left-4 text-xs text-muted-foreground tabular-nums">
          {i + 1} / {order.length}
        </span>
        <span onClick={say} role="button" tabIndex={0} className="absolute top-2 right-2 rounded-md p-2 text-muted-foreground hover:bg-accent" aria-label="Escuchar">
          <Volume2 className="size-5" />
        </span>
        {!flipped ? (
          <div className="space-y-2">
            <span className="mx-auto grid size-20 place-items-center rounded-2xl bg-primary/10 text-primary">
              <VocabIcon term={word.term} topic={topic.slug} className="size-10" />
            </span>
            <p className="text-3xl font-bold">{word.term}</p>
            <p className="text-sm text-muted-foreground italic">{POS_ES[word.pos]}</p>
            <p className="pt-4 text-xs text-muted-foreground">Toca para ver el significado</p>
          </div>
        ) : (
          <div className="space-y-3">
            <VocabIcon term={word.term} topic={topic.slug} className="mx-auto size-10 text-primary" />
            <p className="text-2xl font-semibold text-primary">{word.es}</p>
            <p className="text-muted-foreground">&ldquo;{word.example}&rdquo;</p>
          </div>
        )}
      </button>
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => go(-1)}>
          <ArrowLeft /> Anterior
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setOrder((o) => [...o].sort(() => Math.random() - 0.5));
            setI(0);
            setFlipped(false);
          }}
        >
          <Shuffle /> Mezclar
        </Button>
        <Button variant="outline" onClick={() => go(1)}>
          Siguiente <ArrowRight />
        </Button>
      </div>
    </div>
  );
}

export function Flashcards({ topics }: { topics: VocabTopic[] }) {
  return (
    <Tabs defaultValue={topics[0].slug}>
      <TabsList className="flex-nowrap overflow-x-auto [scrollbar-width:none]">
        {topics.map((t) => (
          <TabsTrigger key={t.slug} value={t.slug} className="flex-none">
            {t.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {topics.map((t) => (
        <TabsContent key={t.slug} value={t.slug} className="space-y-6">
          <Deck topic={t} />
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-3 py-2 text-left">Palabra</th>
                  <th className="px-3 py-2 text-left">Tipo</th>
                  <th className="px-3 py-2 text-left">Significado</th>
                  <th className="px-3 py-2 text-left">Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                {t.words.map((w) => (
                  <tr key={w.term} className="border-t">
                    <td className="px-3 py-2 font-medium">
                      <span className="flex items-center gap-2">
                        <VocabIcon term={w.term} topic={t.slug} className="size-4 shrink-0 text-primary" />
                        {w.term}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">{POS_ES[w.pos]}</td>
                    <td className="px-3 py-2">{w.es}</td>
                    <td className="px-3 py-2 text-muted-foreground">{w.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
