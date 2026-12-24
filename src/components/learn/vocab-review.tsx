"use client";

import { useMemo, useState } from "react";
import { Check, Info, RotateCcw, Sparkles, Volume2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { POS_ES } from "@/components/learn/flashcards";
import { VocabIcon } from "@/components/learn/vocab-icons";
import { cardId } from "@/data/vocabulary";
import { NARRATOR, playScript } from "@/lib/speech";
import { INTERVALS, srs, statusOf, today, useSrs, type CardStatus } from "@/lib/srs";
import type { VocabTopic, VocabWord } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Item {
  id: string;
  topic: VocabTopic;
  word: VocabWord;
}

const NEW_PER_SESSION = 10;

const STATUS: { key: CardStatus; label: string; color: string }[] = [
  { key: "nueva", label: "Nuevas", color: "bg-muted-foreground/40" },
  { key: "aprendiendo", label: "Aprendiendo", color: "bg-highlight" },
  { key: "repasando", label: "Repasando", color: "bg-primary" },
  { key: "dominada", label: "Dominadas", color: "bg-success" },
];

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

export function VocabReview({ topics }: { topics: VocabTopic[] }) {
  const cards = useSrs();
  const [filter, setFilter] = useState<string>("all");
  const [session, setSession] = useState<{ queue: Item[]; words: number; i: number; retried: string[]; knew: number; missed: number; note: string | null } | null>(null);
  const [flipped, setFlipped] = useState(false);

  const items = useMemo<Item[]>(
    () => topics.filter((t) => filter === "all" || t.slug === filter).flatMap((t) => t.words.map((w) => ({ id: cardId(t.slug, w.term), topic: t, word: w }))),
    [topics, filter]
  );
  const now = today();
  const due = items.filter((it) => cards[it.id] && cards[it.id].due <= now);
  const fresh = items.filter((it) => !cards[it.id]);
  const counts = Object.fromEntries(STATUS.map((s) => [s.key, items.filter((it) => statusOf(cards[it.id]) === s.key).length])) as Record<CardStatus, number>;

  const start = (queue: Item[]) => {
    setFlipped(false);
    setSession({ queue, words: queue.length, i: 0, retried: [], knew: 0, missed: 0, note: null });
  };

  if (session && session.i < session.queue.length) {
    const it = session.queue[session.i];
    const answer = (knew: boolean) => {
      srs.answer(it.id, knew);
      setFlipped(false);
      setSession((s) => {
        if (!s) return s;
        const again = !knew && !s.retried.includes(it.id);
        return {
          ...s,
          i: s.i + 1,
          queue: again ? [...s.queue, it] : s.queue,
          retried: again ? [...s.retried, it.id] : s.retried,
          note: again ? `«${it.word.term}» volverá al final de esta sesión para repasarla, y otra vez mañana.` : null,
          knew: s.knew + (knew ? 1 : 0),
          missed: s.missed + (knew ? 0 : 1),
        };
      });
    };
    const repeatsAhead = Math.max(0, session.queue.length - Math.max(session.i + 1, session.words));
    const say = (e: React.MouseEvent) => {
      e.stopPropagation();
      playScript([{ speaker: NARRATOR.id, text: `${it.word.term}. ${it.word.example}` }], [NARRATOR], { rate: 0.9 });
    };
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span className="tabular-nums">
            {session.i < session.words ? (
              <>
                Palabra {session.i + 1} de {session.words}
                {repeatsAhead > 0 && ` · ${repeatsAhead} ${repeatsAhead === 1 ? "repetición pendiente" : "repeticiones pendientes"}`}
              </>
            ) : (
              <>
                Repetición {session.i - session.words + 1} de {session.queue.length - session.words}
              </>
            )}
          </span>
          <Button variant="ghost" size="sm" onClick={() => setSession(null)}>
            Salir
          </Button>
        </div>
        <Progress value={(session.i / session.queue.length) * 100} />
        {session.note && (
          <p role="status" className="rounded-lg bg-muted/60 px-3 py-2 text-sm">
            {session.note}
          </p>
        )}
        <button
          onClick={() => setFlipped((f) => !f)}
          className="relative grid min-h-72 w-full place-items-center rounded-xl border bg-card p-6 text-center"
          aria-label="Voltear tarjeta"
        >
          <span className="absolute top-3 left-4 max-w-[60%] truncate text-xs text-muted-foreground">{it.topic.title}</span>
          <span onClick={say} role="button" tabIndex={0} className="absolute top-2 right-2 rounded-md p-2 text-muted-foreground hover:bg-accent" aria-label="Escuchar">
            <Volume2 className="size-5" />
          </span>
          <div className="space-y-2">
            <span className="mx-auto grid size-16 place-items-center rounded-xl bg-primary/10 text-primary">
              <VocabIcon term={it.word.term} topic={it.topic.slug} className="size-8" />
            </span>
            <p className="text-3xl font-bold break-words">{it.word.term}</p>
            <p className="text-sm text-muted-foreground italic">{POS_ES[it.word.pos]}</p>
            {flipped ? (
              <div className="space-y-2 pt-3">
                <p className="text-xl font-semibold text-primary">{it.word.es}</p>
                <p className="text-sm text-muted-foreground">&ldquo;{it.word.example}&rdquo;</p>
              </div>
            ) : (
              <p className="pt-4 text-xs text-muted-foreground">Piensa el significado y toca para comprobar</p>
            )}
          </div>
        </button>
        {flipped ? (
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="lg" className="border-destructive/40 text-destructive hover:bg-destructive/10" onClick={() => answer(false)}>
              <X /> No la sabía
            </Button>
            <Button size="lg" onClick={() => answer(true)}>
              <Check /> La sabía
            </Button>
          </div>
        ) : (
          <Button size="lg" variant="secondary" className="w-full" onClick={() => setFlipped(true)}>
            Mostrar significado
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {session && (
        <div className="rounded-xl border border-success/40 bg-success/10 p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <Sparkles className="size-4 text-success" /> ¡Sesión terminada!
          </p>
          <p className="mt-1">
            Supiste <strong>{session.knew}</strong> y fallaste <strong>{session.missed}</strong>. Las que fallaste vuelven mañana; las que
            sabías, en unos días.
          </p>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {[{ slug: "all", title: "Todos los temas" }, ...topics].map((t) => (
          <button
            key={t.slug}
            onClick={() => setFilter(t.slug)}
            className={cn(
              "flex-none rounded-full border px-3 py-1.5 text-sm transition-colors",
              filter === t.slug ? "border-primary bg-primary text-primary-foreground" : "hover:bg-accent"
            )}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-4">
        <div className="flex h-3 overflow-hidden rounded-full bg-muted">
          {STATUS.map((s) => (
            <div key={s.key} className={s.color} style={{ width: `${(counts[s.key] / Math.max(items.length, 1)) * 100}%` }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STATUS.map((s) => (
            <div key={s.key} className="flex items-center gap-2 text-sm">
              <span className={cn("size-2.5 shrink-0 rounded-full", s.color)} />
              <span className="text-muted-foreground">{s.label}</span>
              <span className="ml-auto font-semibold tabular-nums sm:ml-0">{counts[s.key]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          size="lg"
          variant={due.length > 0 ? "default" : "outline"}
          className="h-auto flex-col items-start gap-0.5 py-3 text-left"
          disabled={due.length === 0}
          onClick={() => start(shuffle(due))}
        >
          <span className="flex items-center gap-2">
            <RotateCcw /> Repasar las de hoy
          </span>
          <span className="text-xs font-normal opacity-80">{due.length > 0 ? `${due.length} tarjetas te toca repasar` : "Nada pendiente por hoy"}</span>
        </Button>
        <Button
          size="lg"
          variant={due.length > 0 ? "secondary" : "default"}
          className="h-auto flex-col items-start gap-0.5 py-3 text-left"
          disabled={fresh.length === 0}
          onClick={() => start(fresh.slice(0, NEW_PER_SESSION))}
        >
          <span className="flex items-center gap-2">
            <Sparkles /> Aprender {Math.min(NEW_PER_SESSION, fresh.length) || ""} nuevas
          </span>
          <span className="text-xs font-normal opacity-80">{fresh.length} sin ver en {filter === "all" ? "todos los temas" : "este tema"}</span>
        </Button>
      </div>

      <div className="flex gap-3 rounded-xl bg-muted/60 p-4 text-sm leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        <p>
          <strong className="text-foreground">¿Cómo funciona el repaso espaciado?</strong> Cada palabra pasa por 5 cajas. Si la sabes,
          sube de caja y vuelve en {INTERVALS[1]}, {INTERVALS[2]}, {INTERVALS[3]}, {INTERVALS[4]} y {INTERVALS[5]} días. Si no, regresa a
          la caja 1 y la ves mañana. Así repasas más las que te cuestan y menos las que ya dominas. Con 10 minutos al día se avanza
          mucho. Tu progreso se guarda en este navegador.
        </p>
      </div>
    </div>
  );
}
