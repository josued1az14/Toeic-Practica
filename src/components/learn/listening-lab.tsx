"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, Volume2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dictation, minimalPairs, numbers, type ChoiceItem, type DictationItem } from "@/data/listening-lab";
import { activity } from "@/lib/activity";
import { playScript, stopSpeech } from "@/lib/speech";
import type { Speaker } from "@/lib/types";
import { cn } from "@/lib/utils";

const SPEEDS = [
  { v: 0.8, label: "Lenta" },
  { v: 0.95, label: "Normal" },
  { v: 1.1, label: "Rápida" },
];

function play(speaker: Speaker, text: string, rate: number) {
  stopSpeech();
  void playScript([{ speaker: speaker.id, text }], [speaker], { rate });
}

const words = (t: string) =>
  t
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9'é\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** Qué palabras de la frase original escribiste (en orden), con una alineación LCS. */
function compare(target: string, typed: string) {
  const a = words(target);
  const b = words(typed);
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array<boolean>(a.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      hit[i] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const original = target.split(/\s+/);
  return { tokens: original.map((w, k) => ({ w, ok: hit[k] ?? false })), score: a.length ? hit.filter(Boolean).length / a.length : 0 };
}

function useTimer() {
  const start = useRef(Date.now());
  return {
    reset: () => (start.current = Date.now()),
    log: () => activity.add(Math.min(120, (Date.now() - start.current) / 1000), 1),
  };
}

function Progress({ index, total, missed }: { index: number; total: number; missed: number }) {
  return (
    <p className="text-sm text-muted-foreground tabular-nums">
      {Math.min(index + 1, total)} de {total}
      {missed > 0 && ` · ${missed} por repetir`}
    </p>
  );
}

function Dictation({ rate }: { rate: number }) {
  const [queue, setQueue] = useState<DictationItem[]>(dictation);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<ReturnType<typeof compare> | null>(null);
  const [missed, setMissed] = useState<DictationItem[]>([]);
  const timer = useTimer();
  const item = queue[index];

  useEffect(() => () => stopSpeech(), []);

  if (!item) {
    return (
      <div className="space-y-4 py-6">
        <p className="font-display text-xl font-bold">Terminaste esta ronda.</p>
        {missed.length ? (
          <Button
            onClick={() => {
              setQueue(missed);
              setMissed([]);
              setIndex(0);
              timer.reset();
            }}
          >
            <RotateCcw /> Repetir las {missed.length} que no salieron completas
          </Button>
        ) : (
          <Button
            variant="outline"
            onClick={() => {
              setQueue(dictation);
              setIndex(0);
            }}
          >
            Empezar de nuevo
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Progress index={index} total={queue.length} missed={missed.length} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => play(item.speaker, item.text, rate)}>
          <Volume2 /> Escuchar
        </Button>
        <span className="text-sm text-muted-foreground">
          Tema: {item.hint} · acento {item.speaker.accent}
        </span>
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm font-semibold">Escribe la frase completa (los números, con letras)</span>
        <textarea
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          rows={3}
          disabled={!!result}
          className="w-full rounded-lg border bg-background p-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </label>
      {result ? (
        <div className="space-y-3 rounded-lg border p-4">
          <p className="text-[17px] leading-relaxed">
            {result.tokens.map((t, k) => (
              <span key={k} className={cn("mr-1.5 inline-block", t.ok ? "text-success" : "rounded bg-destructive/10 px-0.5 text-destructive underline decoration-2")}>
                {t.w}
              </span>
            ))}
          </p>
          <p className="text-sm text-muted-foreground">
            {Math.round(result.score * 100)} % de las palabras. Las subrayadas son las que faltaron: escucha otra vez y fíjate
            en cómo se unen con la palabra anterior.
          </p>
          <Button
            onClick={() => {
              if (result.score < 1) setMissed((m) => [...m, item]);
              setIndex((i) => i + 1);
              setTyped("");
              setResult(null);
              timer.reset();
            }}
          >
            Siguiente
          </Button>
        </div>
      ) : (
        <Button
          variant="outline"
          disabled={!typed.trim()}
          onClick={() => {
            setResult(compare(item.text, typed));
            timer.log();
          }}
        >
          Comprobar
        </Button>
      )}
    </div>
  );
}

function ChoiceDrill({ items, rate }: { items: ChoiceItem[]; rate: number }) {
  const [queue, setQueue] = useState(items);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [missed, setMissed] = useState<ChoiceItem[]>([]);
  const [correct, setCorrect] = useState(0);
  const timer = useTimer();
  const item = queue[index];

  useEffect(() => () => stopSpeech(), []);

  if (!item) {
    return (
      <div className="space-y-4 py-6">
        <p className="font-display text-xl font-bold">
          {correct} de {queue.length} correctas.
        </p>
        <Button
          onClick={() => {
            setQueue(missed.length ? missed : items);
            setMissed([]);
            setIndex(0);
            setCorrect(0);
            timer.reset();
          }}
        >
          <RotateCcw /> {missed.length ? `Repetir las ${missed.length} falladas` : "Empezar de nuevo"}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Progress index={index} total={queue.length} missed={missed.length} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => play(item.speaker, item.text, rate)}>
          <Volume2 /> Escuchar
        </Button>
        <span className="text-sm text-muted-foreground">acento {item.speaker.accent}</span>
      </div>
      <fieldset className="space-y-2">
        <legend className="mb-2 font-semibold">{item.question}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {item.options.map((o, k) => {
            const state = picked === null ? "idle" : k === item.answer ? "right" : k === picked ? "wrong" : "idle";
            return (
              <button
                key={o}
                type="button"
                disabled={picked !== null}
                onClick={() => {
                  setPicked(k);
                  timer.log();
                  if (k === item.answer) setCorrect((c) => c + 1);
                  else setMissed((m) => [...m, item]);
                }}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-4 py-3 text-left font-semibold transition-colors",
                  state === "idle" && "hover:border-primary",
                  state === "right" && "border-success bg-success/10",
                  state === "wrong" && "border-destructive bg-destructive/10"
                )}
              >
                {o}
                {state === "right" && <Check className="size-4 text-success" />}
                {state === "wrong" && <X className="size-4 text-destructive" />}
              </button>
            );
          })}
        </div>
      </fieldset>
      {picked !== null && (
        <div className="space-y-3 rounded-lg border p-4">
          <p className="text-sm">{item.explanation}</p>
          <p className="text-sm text-muted-foreground">
            Transcripción: <em>{item.text}</em>
          </p>
          <Button
            onClick={() => {
              setIndex((i) => i + 1);
              setPicked(null);
              timer.reset();
            }}
          >
            Siguiente
          </Button>
        </div>
      )}
    </div>
  );
}

export function ListeningLab() {
  const [rate, setRate] = useState(0.95);
  return (
    <div className="space-y-6">
      <div role="radiogroup" aria-label="Velocidad del audio" className="flex w-fit gap-1 rounded-lg border p-1">
        {SPEEDS.map((s) => (
          <button
            key={s.v}
            type="button"
            role="radio"
            aria-checked={rate === s.v}
            onClick={() => setRate(s.v)}
            className={cn("rounded-md px-3 py-1.5 text-sm font-semibold", rate === s.v ? "bg-primary text-primary-foreground" : "hover:bg-muted")}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Tabs defaultValue="dictado" className="gap-5">
        <TabsList className="grid h-auto w-full grid-cols-3">
          <TabsTrigger value="dictado" className="px-1 text-xs sm:text-sm">Dictado</TabsTrigger>
          <TabsTrigger value="numeros" className="px-1 text-xs sm:text-sm">Números y fechas</TabsTrigger>
          <TabsTrigger value="pares" className="px-1 text-xs sm:text-sm">Sonidos parecidos</TabsTrigger>
        </TabsList>
        <TabsContent value="dictado">
          <Dictation rate={rate} />
        </TabsContent>
        <TabsContent value="numeros">
          <ChoiceDrill items={numbers} rate={rate} />
        </TabsContent>
        <TabsContent value="pares">
          <ChoiceDrill items={minimalPairs} rate={rate} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
