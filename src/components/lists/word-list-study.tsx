"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Info, Mic, PenLine, Search, Sparkles, TriangleAlert, Volume2 } from "lucide-react";

import { Recorder } from "@/components/lists/recorder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { findInExample, STUDY_STEPS, type ListWord, type WordList } from "@/data/word-lists";
import { saveSentence, useMySentences } from "@/lib/my-sentences";
import { NARRATOR, playScript } from "@/lib/speech";
import { cn } from "@/lib/utils";

const say = (text: string) => playScript([{ speaker: NARRATOR.id, text }], [NARRATOR], { rate: 0.9 });

/** El ejemplo con la palabra resaltada. */
function Example({ word }: { word: ListWord }) {
  const hit = findInExample(word);
  if (!hit) return <>{word.example}</>;
  const i = word.example.indexOf(hit);
  return (
    <>
      {word.example.slice(0, i)}
      <strong className="font-semibold text-foreground">{hit}</strong>
      {word.example.slice(i + hit.length)}
    </>
  );
}

function WordCard({ word, listSlug, hideMeaning }: { word: ListWord; listSlug: string; hideMeaning: boolean }) {
  const [revealed, setRevealed] = useState(false);
  const [tool, setTool] = useState<"none" | "record" | "write">("none");
  const sentences = useMySentences();
  const id = `${listSlug}:${word.term}`;
  const mine = sentences[id] ?? "";
  const showMeaning = !hideMeaning || revealed;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xl font-bold break-words">{word.term}</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <Badge variant="secondary">{word.pos}</Badge>
            {word.root && <Badge variant="outline">de {word.root}</Badge>}
          </div>
        </div>
        <Button size="icon" variant="outline" aria-label={`Escuchar ${word.term}`} onClick={() => say(`${word.term}. ${word.example}`)}>
          <Volume2 />
        </Button>
      </div>

      {showMeaning ? (
        <p className="font-semibold text-primary">{word.es}</p>
      ) : (
        <button onClick={() => setRevealed(true)} className="rounded-lg border border-dashed py-2 text-sm text-muted-foreground hover:bg-accent">
          Toca para ver el significado
        </button>
      )}

      <p className="text-sm leading-relaxed text-muted-foreground">
        <Example word={word} />
      </p>

      {(word.syn || word.ant) && (
        <div className="flex flex-wrap gap-2 text-xs">
          {word.syn && (
            <span className="rounded-full bg-success/10 px-2.5 py-1 text-success">
              <span className="font-semibold">Sinónimo:</span> {word.syn}
            </span>
          )}
          {word.ant && (
            <span className="rounded-full bg-destructive/10 px-2.5 py-1 text-destructive">
              <span className="font-semibold">Antónimo:</span> {word.ant}
            </span>
          )}
        </div>
      )}

      {word.note && (
        <p className="flex gap-2 rounded-lg bg-orange-500/10 p-2.5 text-xs leading-relaxed text-orange-800 dark:text-orange-200">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0" /> {word.note}
        </p>
      )}

      <div className="mt-auto grid grid-cols-2 gap-2 border-t pt-3">
        <Button size="sm" variant={tool === "record" ? "secondary" : "ghost"} onClick={() => setTool((t) => (t === "record" ? "none" : "record"))}>
          <Mic /> Grabarme
        </Button>
        <Button size="sm" variant={tool === "write" ? "secondary" : "ghost"} onClick={() => setTool((t) => (t === "write" ? "none" : "write"))}>
          <PenLine /> {mine ? "Mi oración ✓" : "Mi oración"}
        </Button>
      </div>
      {tool === "record" && <Recorder />}
      {tool === "write" && (
        <div className="space-y-1.5">
          <textarea
            value={mine}
            onChange={(e) => saveSentence(id, e.target.value)}
            rows={2}
            placeholder={`Escribe una oración con "${word.term}"…`}
            className="w-full resize-none rounded-lg border bg-background p-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <p className="text-[11px] text-muted-foreground">Se guarda sola en este navegador.</p>
        </div>
      )}
    </div>
  );
}

export function WordListStudy({ list }: { list: WordList }) {
  const letters = [...new Set(list.words.map((w) => w.letter).filter(Boolean))];
  const [letter, setLetter] = useState("all");
  const [query, setQuery] = useState("");
  const [hideMeaning, setHideMeaning] = useState(false);
  const [showTip, setShowTip] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.words.filter(
      (w) => (letter === "all" || w.letter === letter) && (!q || w.term.toLowerCase().includes(q) || w.es.toLowerCase().includes(q))
    );
  }, [list.words, letter, query]);

  return (
    <div className="space-y-6">
      {/* Método del profe */}
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
        <p className="flex items-center gap-2 font-semibold">
          <Sparkles className="size-4 text-primary" /> Cómo estudiar esta lista
        </p>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
          {STUDY_STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3 text-sm">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
              <span>
                <strong>{s.title}.</strong> <span className="text-muted-foreground">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <button onClick={() => setShowTip((v) => !v)} className="mt-3 flex items-center gap-1.5 text-sm font-medium text-primary">
          <Info className="size-4" /> {showTip ? "Ocultar" : "Ver"} el consejo original del profesor (AE TIP)
        </button>
        {showTip && <blockquote className="mt-2 border-l-2 border-primary pl-3 text-sm italic leading-relaxed text-muted-foreground">{list.tip}</blockquote>}
      </div>

      {/* Filtros */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar en inglés o en español…" className="pl-9" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {letters.length > 0 &&
            ["all", ...letters].map((l) => (
              <button
                key={l}
                onClick={() => setLetter(l)}
                className={cn(
                  "min-w-10 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
                  letter === l ? "border-primary bg-primary text-primary-foreground" : "hover:bg-accent"
                )}
              >
                {l === "all" ? "Todas" : l}
              </button>
            ))}
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => setHideMeaning((v) => !v)}>
            {hideMeaning ? <Eye /> : <EyeOff />} {hideMeaning ? "Mostrar significados" : "Ocultar significados"}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {visible.length} de {list.words.length} palabras
          {hideMeaning && " · Modo autoevaluación: piensa el significado antes de tocar la tarjeta."}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {visible.map((w) => (
          <WordCard key={w.term} word={w} listSlug={list.slug} hideMeaning={hideMeaning} />
        ))}
      </div>

      <Link
        href={`/practica/listas/${list.slug}/`}
        className="flex items-center justify-between gap-3 rounded-2xl bg-primary p-4 text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
      >
        <span>
          <span className="block font-semibold">¿Ya la estudiaste? Ponte a prueba</span>
          <span className="text-sm opacity-90">Significado, completar oraciones, dictado y sinónimos.</span>
        </span>
        <ArrowRight className="size-5 shrink-0" />
      </Link>
    </div>
  );
}
