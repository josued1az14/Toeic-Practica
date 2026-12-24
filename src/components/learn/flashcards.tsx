"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Shuffle, Volume2, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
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
        className="relative grid min-h-60 w-full place-items-center rounded-xl border bg-card p-6 text-center transition-colors hover:bg-accent/40"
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
            <span className="mx-auto grid size-20 place-items-center rounded-xl bg-primary/10 text-primary">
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
  const [slug, setSlug] = useState(topics[0].slug);
  const [query, setQuery] = useState("");
  const topic = topics.find((t) => t.slug === slug) ?? topics[0];
  const q = query.trim().toLowerCase();
  const rows: { w: VocabWord; t: VocabTopic }[] = q
    ? topics.flatMap((t) =>
        t.words.filter((w) => w.term.toLowerCase().includes(q) || w.es.toLowerCase().includes(q)).map((w) => ({ w, t })),
      )
    : topic.words.map((w) => ({ w, t: topic }));

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium">Tema ({topics.length})</span>
          <select
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            {topics.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title} · {t.words.length}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium">Buscar en todos los temas</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Palabra en inglés o en español"
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </label>
      </div>
      {!q && <Deck key={topic.slug} topic={topic} />}
      {q && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {rows.length === 0 ? "No hay palabras que coincidan." : `${rows.length} palabra${rows.length === 1 ? "" : "s"} encontradas.`}
        </p>
      )}
      {/* Al buscar, la lista es la respuesta; si no, queda plegada debajo de las tarjetas */}
      {rows.length > 0 && q && (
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
              {rows.map(({ w, t }) => (
                <tr key={`${t.slug}:${w.term}`} className="border-t">
                  <td className="px-3 py-2 font-medium">
                    <span className="flex items-center gap-2">
                      <VocabIcon term={w.term} topic={t.slug} className="size-4 shrink-0 text-primary" />
                      {w.term}
                    </span>
                    {q && <span className="block text-xs font-normal text-muted-foreground">{t.title}</span>}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">{POS_ES[w.pos]}</td>
                  <td className="px-3 py-2">{w.es}</td>
                  <td className="px-3 py-2 text-muted-foreground">{w.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {rows.length > 0 && !q && (
        <details className="group rounded-xl border p-4">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 font-semibold">
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" /> Ver las {rows.length} palabras en lista
          </summary>
          <div className="mt-4">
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
              {rows.map(({ w, t }) => (
                <tr key={`${t.slug}:${w.term}`} className="border-t">
                  <td className="px-3 py-2 font-medium">
                    <span className="flex items-center gap-2">
                      <VocabIcon term={w.term} topic={t.slug} className="size-4 shrink-0 text-primary" />
                      {w.term}
                    </span>
                    {q && <span className="block text-xs font-normal text-muted-foreground">{t.title}</span>}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">{POS_ES[w.pos]}</td>
                  <td className="px-3 py-2">{w.es}</td>
                  <td className="px-3 py-2 text-muted-foreground">{w.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
          </div>
        </details>
      )}
    </div>
  );
}
