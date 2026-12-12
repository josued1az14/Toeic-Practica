"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Ear, Languages, PenLine, RotateCcw, Shuffle, Volume2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cardId } from "@/data/vocabulary";
import { findInExample, listTopicSlug, type ListWord, type WordList } from "@/data/word-lists";
import { NARRATOR, playScript } from "@/lib/speech";
import { srs } from "@/lib/srs";
import { cn } from "@/lib/utils";

type Mode = "significado" | "completar" | "dictado" | "sinonimos";

const MODES: { id: Mode; title: string; description: string; icon: typeof Languages }[] = [
  { id: "significado", title: "Significado", description: "Ves la palabra en inglés y eliges qué significa.", icon: Languages },
  { id: "completar", title: "Completa la oración", description: "Eliges la palabra que falta, como en la Part 5.", icon: PenLine },
  { id: "dictado", title: "Escucha y escribe", description: "Oyes la palabra y la escribes: pronunciación y ortografía.", icon: Ear },
  { id: "sinonimos", title: "Sinónimos", description: "Eliges la palabra que significa lo mismo, como en la Part 7.", icon: Shuffle },
];

interface Item {
  word: ListWord;
  list: string;
}

interface Question {
  item: Item;
  prompt: string;
  options: string[];
  answer: string;
  /** Oración completa para mostrar después de responder (completar). */
  reveal?: string;
}

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const say = (text: string, rate = 0.9) => playScript([{ speaker: NARRATOR.id, text }], [NARRATOR], { rate });

const normalize = (s: string) => s.toLowerCase().replace(/[-\s]+/g, " ").replace(/[^a-z ]/g, "").trim();

/** 3 distractores distintos de la respuesta, preferiblemente del mismo tipo de palabra. */
function distractors(pool: Item[], item: Item, pick: (w: ListWord) => string | undefined, avoid: string[]) {
  const bad = new Set(avoid.map((a) => a.toLowerCase()));
  const values = (items: Item[]) =>
    shuffle(items)
      .map((i) => pick(i.word))
      .filter((v): v is string => !!v && !bad.has(v.toLowerCase()));
  const same = values(pool.filter((i) => i.word.pos === item.word.pos && i.word.term !== item.word.term));
  const other = values(pool.filter((i) => i.word.term !== item.word.term));
  return [...new Set([...same, ...other])].slice(0, 3);
}

function buildQuestions(mode: Mode, items: Item[], pool: Item[]): Question[] {
  const out: Question[] = [];
  for (const item of items) {
    const w = item.word;
    if (mode === "significado") {
      out.push({ item, prompt: w.term, answer: w.es, options: shuffle([w.es, ...distractors(pool, item, (x) => x.es, [w.es])]) });
    } else if (mode === "completar") {
      const hit = findInExample(w);
      if (!hit) continue;
      out.push({
        item,
        prompt: w.example.replace(hit, "_______"),
        reveal: w.example,
        answer: w.term,
        options: shuffle([w.term, ...distractors(pool, item, (x) => x.term, [w.term])]),
      });
    } else if (mode === "dictado") {
      out.push({ item, prompt: w.es, answer: w.term, options: [] });
    } else if (w.syn) {
      out.push({
        item,
        prompt: w.term,
        answer: w.syn,
        options: shuffle([w.syn, ...distractors(pool, item, (x) => x.syn, [w.syn, w.term, w.ant ?? ""])]),
      });
    }
  }
  return out;
}

export function ListQuiz({ lists, title }: { lists: WordList[]; title: string }) {
  const pool = useMemo<Item[]>(() => lists.flatMap((l) => l.words.map((word) => ({ word, list: l.slug }))), [lists]);
  const [mode, setMode] = useState<Mode>("significado");
  const [size, setSize] = useState<number>(10);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [missed, setMissed] = useState<Item[]>([]);
  const [hint, setHint] = useState(false);

  const start = (items: Item[]) => {
    const qs = buildQuestions(mode, shuffle(items), pool).slice(0, size || undefined);
    setQuestions(qs);
    setI(0);
    setPicked(null);
    setTyped("");
    setMissed([]);
    setHint(false);
    if (mode === "dictado" && qs[0]) say(qs[0].answer, 0.85);
  };

  const q = questions?.[i];
  const answered = picked !== null;
  const correct = answered && normalize(picked!) === normalize(q!.answer);

  const answer = (value: string) => {
    if (answered || !q) return;
    setPicked(value);
    if (normalize(value) !== normalize(q.answer)) {
      setMissed((m) => [...m, q.item]);
      // Las que fallas se suman al repaso diario para mañana.
      srs.answer(cardId(listTopicSlug(q.item.list), q.item.word.term), false);
    }
  };

  const next = () => {
    const n = i + 1;
    setI(n);
    setPicked(null);
    setTyped("");
    setHint(false);
    if (mode === "dictado" && questions?.[n]) say(questions[n].answer, 0.85);
  };

  // ----- Pantalla de inicio -----
  if (!questions) {
    const available = (m: Mode) => buildQuestions(m, pool, pool).length;
    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold">1. Elige el tipo de práctica</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {MODES.map((m) => {
              const n = available(m.id);
              return (
                <button
                  key={m.id}
                  disabled={n === 0}
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors hover:bg-accent disabled:opacity-50",
                    mode === m.id && "border-primary bg-primary/5 ring-2 ring-primary/30"
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <m.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{m.title}</span>
                    <span className="block text-sm text-muted-foreground">{m.description}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{n} preguntas posibles</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold">2. ¿Cuántas preguntas?</p>
          <div className="grid grid-cols-3 gap-2">
            {[10, 20, 0].map((n) => (
              <button
                key={n}
                onClick={() => setSize(n)}
                className={cn(
                  "rounded-xl border py-2.5 text-sm font-semibold transition-colors hover:bg-accent",
                  size === n && "border-primary bg-primary text-primary-foreground hover:bg-primary"
                )}
              >
                {n || "Todas"}
              </button>
            ))}
          </div>
        </div>
        <Button size="lg" className="w-full" onClick={() => start(pool)}>
          Empezar: {title}
        </Button>
        <p className="text-center text-xs text-muted-foreground">Las palabras que falles se agregan solas a tu repaso diario.</p>
      </div>
    );
  }

  // ----- Resultados -----
  if (!q) {
    const total = questions.length;
    const ok = total - missed.length;
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border bg-card p-6 text-center shadow-sm">
          <p className="text-sm text-muted-foreground">Resultado</p>
          <p className="text-5xl font-bold tabular-nums">
            {ok}
            <span className="text-2xl text-muted-foreground">/{total}</span>
          </p>
          <p className="mt-2 text-sm">
            {ok === total ? "¡Perfecto! Prueba otro tipo de práctica." : ok / total >= 0.7 ? "¡Muy bien! Repasa las que fallaste." : "Vuelve a estudiar la lista y repite la práctica."}
          </p>
        </div>
        {missed.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold">Para repasar ({missed.length})</p>
            <ul className="divide-y rounded-2xl border bg-card">
              {missed.map((m) => (
                <li key={m.list + m.word.term} className="flex items-center gap-3 p-3 text-sm">
                  <button onClick={() => say(`${m.word.term}. ${m.word.example}`)} className="rounded-md p-1.5 text-muted-foreground hover:bg-accent" aria-label="Escuchar">
                    <Volume2 className="size-4" />
                  </button>
                  <span className="font-semibold">{m.word.term}</span>
                  <span className="ml-auto text-right text-muted-foreground">{m.word.es}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="grid gap-2 sm:grid-cols-3">
          {missed.length > 0 && (
            <Button onClick={() => start(missed)}>
              <RotateCcw /> Repetir las falladas
            </Button>
          )}
          <Button variant="outline" onClick={() => setQuestions(null)}>
            Otro tipo de práctica
          </Button>
          <Button variant="outline" asChild>
            <Link href="/practica/repaso/">Ir al repaso diario</Link>
          </Button>
        </div>
      </div>
    );
  }

  // ----- Pregunta -----
  const modeInfo = MODES.find((m) => m.id === mode)!;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{modeInfo.title}</span>
        <span className="tabular-nums">
          {i + 1} / {questions.length}
        </span>
      </div>
      <Progress value={(i / questions.length) * 100} />

      <div className="space-y-3 rounded-2xl border bg-card p-5 shadow-sm">
        {mode === "completar" ? (
          <>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Elige la palabra que falta</p>
            <p className="text-lg leading-relaxed">{answered ? q.reveal : q.prompt}</p>
            <p className="text-xs text-muted-foreground">La palabra puede ir conjugada o con otra terminación en la oración.</p>
          </>
        ) : mode === "dictado" ? (
          <>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Escucha y escribe la palabra</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => say(q.answer, 0.85)}>
                <Volume2 /> Escuchar
              </Button>
              <Button variant="ghost" onClick={() => say(`${q.answer}. ${q.item.word.example}`)}>
                En una oración
              </Button>
            </div>
            {hint || answered ? (
              <p className="text-sm text-muted-foreground">Significa: {q.prompt}</p>
            ) : (
              <button onClick={() => setHint(true)} className="text-sm text-primary">
                Ver pista (significado)
              </button>
            )}
          </>
        ) : (
          <>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {mode === "significado" ? "¿Qué significa?" : "¿Cuál es un sinónimo?"}
            </p>
            <div className="flex items-center gap-3">
              <p className="text-3xl font-bold break-words">{q.prompt}</p>
              <Button size="icon" variant="outline" aria-label="Escuchar" onClick={() => say(q.prompt)}>
                <Volume2 />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground italic">{q.item.word.pos}</p>
          </>
        )}
      </div>

      {mode === "dictado" ? (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) answer(typed);
          }}
        >
          <Input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={answered}
            placeholder="Escribe aquí…"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="h-11 text-base"
          />
          {!answered && (
            <Button type="submit" size="lg" disabled={!typed.trim()}>
              Revisar
            </Button>
          )}
        </form>
      ) : (
        <div className="grid gap-2">
          {q.options.map((o) => {
            const isAnswer = normalize(o) === normalize(q.answer);
            return (
              <button
                key={o}
                disabled={answered}
                onClick={() => answer(o)}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors enabled:hover:bg-accent",
                  answered && isAnswer && "border-success bg-success/10",
                  answered && picked === o && !isAnswer && "border-destructive bg-destructive/10"
                )}
              >
                <span>{o}</span>
                {answered && isAnswer && <Check className="size-4 shrink-0 text-success" />}
                {answered && picked === o && !isAnswer && <X className="size-4 shrink-0 text-destructive" />}
              </button>
            );
          })}
        </div>
      )}

      {answered && (
        <div className={cn("space-y-1 rounded-xl p-4 text-sm", correct ? "bg-success/10" : "bg-destructive/10")}>
          <p className="font-semibold">{correct ? "¡Correcto!" : `Respuesta: ${q.answer}`}</p>
          <p>
            <strong>{q.item.word.term}</strong> = {q.item.word.es}
            {q.item.word.syn && <span className="text-muted-foreground"> · sinónimo: {q.item.word.syn}</span>}
          </p>
          <p className="text-muted-foreground">{q.item.word.example}</p>
        </div>
      )}

      {answered && (
        <Button size="lg" className="w-full" onClick={next}>
          {i + 1 < questions.length ? "Siguiente" : "Ver resultado"} <ArrowRight />
        </Button>
      )}
    </div>
  );
}
