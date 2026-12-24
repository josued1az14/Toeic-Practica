"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Mic, RotateCcw, Square, Trash2, Volume2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { accentPairs, connected, dictation, minimalPairs, numbers, shadowing, type ChoiceItem, type DictationItem } from "@/data/listening-lab";
import { activity } from "@/lib/activity";
import { progress } from "@/lib/progress";
import { recordedAccent } from "@/lib/tts-voices";
import { useSessionState } from "@/lib/session-state";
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

type DictState = { q: string[]; i: number; typed: string; checked: boolean; missed: string[] };
const ALL_DICT = dictation.map((d) => d.id);
const byId = new Map(dictation.map((d) => [d.id, d]));

function Dictation({ rate }: { rate: number }) {
  const [st, setSt, ready] = useSessionState<DictState>("lab-dictado", { q: ALL_DICT, i: 0, typed: "", checked: false, missed: [] });
  const timer = useTimer();
  const queue = st.q.map((id) => byId.get(id)).filter((d): d is DictationItem => !!d);
  const item = queue[st.i];
  const result = item && st.checked ? compare(item.text, st.typed) : null;
  const restart = () => {
    setSt({ q: ALL_DICT, i: 0, typed: "", checked: false, missed: [] });
    timer.reset();
  };

  useEffect(() => () => stopSpeech(), []);

  if (!ready) return <div className="h-40" aria-hidden />;

  if (!item) {
    return (
      <div className="space-y-4 py-6">
        <p className="font-display text-xl font-bold">Terminaste esta ronda.</p>
        {st.missed.length ? (
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => {
                setSt({ q: st.missed, i: 0, typed: "", checked: false, missed: [] });
                timer.reset();
              }}
            >
              <RotateCcw /> Repetir las {st.missed.length} que no salieron completas
            </Button>
            <Button variant="outline" onClick={restart}>
              Empezar de nuevo
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={restart}>
            Empezar de nuevo
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Progress index={st.i} total={queue.length} missed={st.missed.length} />
        {(st.i > 0 || st.typed) && (
          <Button size="sm" variant="ghost" onClick={restart}>
            <RotateCcw /> Reiniciar dictado
          </Button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => play(item.speaker, item.text, rate)}>
          <Volume2 /> Escuchar
        </Button>
        <span className="text-sm text-muted-foreground">
          Tema: {item.hint} · voz de {recordedAccent(item.speaker.accent)}
        </span>
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm font-semibold">Escribe la frase completa (los números, con letras)</span>
        <textarea
          value={st.typed}
          onChange={(e) => {
            const typed = e.target.value;
            setSt((s) => ({ ...s, typed }));
          }}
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
          {result.score >= 1 ? (
            <p className="text-sm font-semibold text-success">¡Todas las palabras correctas! Pasa al siguiente dictado.</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Math.round(result.score * 100)} % de las palabras. Las subrayadas son las que faltaron: escucha otra vez y fíjate
              en cómo se unen con la palabra anterior.
            </p>
          )}
          {item.tip && (
            <p className="text-sm">
              <strong>Pronunciación:</strong> {item.tip}
            </p>
          )}
          <Button
            onClick={() => {
              setSt((s) => ({
                ...s,
                i: s.i + 1,
                typed: "",
                checked: false,
                missed: result.score < 1 ? [...s.missed, item.id] : s.missed,
              }));
              timer.reset();
            }}
          >
            Siguiente
          </Button>
        </div>
      ) : (
        <Button
          variant="outline"
          disabled={!st.typed.trim()}
          onClick={() => {
            const r = compare(item.text, st.typed);
            setSt((s) => ({ ...s, checked: true }));
            timer.log();
            // Va a «Mis errores» si faltó más de una palabra de cada diez
            progress.markResult(item.id, r.score >= 0.9);
          }}
        >
          Comprobar
        </Button>
      )}
    </div>
  );
}

type DrillState = { q: string[]; i: number; picked: number | null; missed: string[]; correct: number };

function ChoiceDrill({ items, rate, name }: { items: ChoiceItem[]; rate: number; name: string }) {
  const all = items.map((x) => x.id);
  const map = new Map(items.map((x) => [x.id, x]));
  const [st, setSt, ready] = useSessionState<DrillState>(`lab-${name}`, { q: all, i: 0, picked: null, missed: [], correct: 0 });
  const timer = useTimer();
  const queue = st.q.map((id) => map.get(id)).filter((x): x is ChoiceItem => !!x);
  const item = queue[st.i];
  const picked = st.picked;

  useEffect(() => () => stopSpeech(), []);

  if (!ready) return <div className="h-40" aria-hidden />;

  if (!item) {
    return (
      <div className="space-y-4 py-6">
        <p className="font-display text-xl font-bold">
          {st.correct} de {queue.length} correctas.
        </p>
        <Button
          onClick={() => {
            setSt({ q: st.missed.length ? st.missed : all, i: 0, picked: null, missed: [], correct: 0 });
            timer.reset();
          }}
        >
          <RotateCcw /> {st.missed.length ? `Repetir las ${st.missed.length} falladas` : "Empezar de nuevo"}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Progress index={st.i} total={queue.length} missed={st.missed.length} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => play(item.speaker, item.text, rate)}>
          <Volume2 /> Escuchar
        </Button>
        <span className="text-sm text-muted-foreground">voz de {recordedAccent(item.speaker.accent)}</span>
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
                  const ok = k === item.answer;
                  setSt((s) => ({ ...s, picked: k, correct: s.correct + (ok ? 1 : 0), missed: ok ? s.missed : [...s.missed, item.id] }));
                  timer.log();
                  progress.markResult(item.id, ok);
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
              setSt((s) => ({ ...s, i: s.i + 1, picked: null }));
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

/** Grabación opcional y local: no se envía a ningún servidor y se borra al cambiar de frase. */
function useRecorder() {
  const [url, setUrl] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const clear = () => {
    setUrl((u) => {
      if (u) URL.revokeObjectURL(u);
      return null;
    });
  };
  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        clear();
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
      };
      rec.current = r;
      r.start();
      setRecording(true);
    } catch {
      setError("No se pudo usar el micrófono. Puedes practicar igual, repitiendo en voz alta sin grabar.");
    }
  };
  const stop = () => {
    rec.current?.stop();
    setRecording(false);
  };
  return { url, recording, error, start, stop, clear };
}

function Shadowing({ rate }: { rate: number }) {
  const [index, setIndex] = useState(0);
  const [showText, setShowText] = useState(false);
  const [consent, setConsent] = useState(false);
  const recorder = useRecorder();
  const timer = useTimer();
  const item = shadowing[index % shadowing.length];

  useEffect(() => () => stopSpeech(), []);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Escucha la frase y repítela al mismo tiempo que el audio, imitando el ritmo y la entonación. Repite hasta que te salga
        sin leer.
      </p>
      <Progress index={index % shadowing.length} total={shadowing.length} missed={0} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => play(item.speaker, item.text, rate)}>
          <Volume2 /> Escuchar
        </Button>
        <Button variant="outline" onClick={() => setShowText((v) => !v)}>
          {showText ? "Ocultar texto" : "Ver texto"}
        </Button>
        <span className="text-sm text-muted-foreground">
          {item.hint} · voz de {recordedAccent(item.speaker.accent)}
        </span>
      </div>
      {showText && (
        <div className="space-y-2 rounded-lg border p-4">
          <p className="text-[17px] leading-relaxed">{item.text}</p>
          {item.tip && (
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Pronunciación:</strong> {item.tip}
            </p>
          )}
        </div>
      )}

      <div className="space-y-3 rounded-lg border border-dashed p-4">
        <p className="text-sm font-semibold">Grabarte para comparar (opcional)</p>
        {!consent ? (
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              Si te grabas, el audio se queda solo en este navegador: no se envía a ningún lado y se borra al pasar a la
              siguiente frase. Puedes practicar sin grabarte.
            </p>
            <Button size="sm" variant="outline" onClick={() => setConsent(true)}>
              <Mic /> Entendido, quiero grabarme
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {recorder.recording ? (
              <Button size="sm" variant="destructive" onClick={recorder.stop}>
                <Square /> Detener
              </Button>
            ) : (
              <Button size="sm" variant="outline" onClick={() => void recorder.start()}>
                <Mic /> Grabar
              </Button>
            )}
            {recorder.url && (
              <>
                <audio controls src={recorder.url} className="h-9 max-w-full" />
                <Button size="sm" variant="ghost" onClick={recorder.clear}>
                  <Trash2 /> Borrar
                </Button>
              </>
            )}
            {recorder.error && <p className="w-full text-sm text-destructive">{recorder.error}</p>}
          </div>
        )}
      </div>

      <Button
        onClick={() => {
          timer.log();
          timer.reset();
          recorder.clear();
          setShowText(false);
          setIndex((i) => i + 1);
        }}
      >
        Siguiente frase
      </Button>
    </div>
  );
}

function Accents({ rate }: { rate: number }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const timer = useTimer();
  const item = accentPairs[index % accentPairs.length];
  // Orden fijo pero distinto por frase: así no siempre la británica es la segunda
  const gbFirst = index % 2 === 0;
  const voices = gbFirst ? [item.gb, item.us] : [item.us, item.gb];
  const gbIndex = gbFirst ? 0 : 1;

  useEffect(() => () => stopSpeech(), []);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        La misma frase con dos acentos. ¿Cuál es la voz británica? Aquí solo hay voces de EE. UU. y Reino Unido: el motor de voz
        no tiene voces auténticas de Australia ni de Canadá.
      </p>
      <p className="text-sm text-muted-foreground tabular-nums">
        {(index % accentPairs.length) + 1} de {accentPairs.length} · {score} correctas
      </p>
      <p className="rounded-lg border p-4 text-[17px] leading-relaxed">{item.text}</p>
      <div className="flex flex-wrap gap-3">
        {voices.map((v, k) => (
          <Button key={k} variant="outline" onClick={() => play(v, item.text, rate)}>
            <Volume2 /> Voz {k + 1}
          </Button>
        ))}
      </div>
      <fieldset className="space-y-2">
        <legend className="mb-2 font-semibold">¿Cuál es británica?</legend>
        <div className="flex gap-2">
          {[0, 1].map((k) => (
            <button
              key={k}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(k);
                timer.log();
                if (k === gbIndex) setScore((n) => n + 1);
                progress.markResult(item.id, k === gbIndex);
              }}
              className={cn(
                "rounded-lg border px-5 py-2.5 font-semibold",
                picked !== null && k === gbIndex && "border-success bg-success/10",
                picked === k && k !== gbIndex && "border-destructive bg-destructive/10"
              )}
            >
              Voz {k + 1}
            </button>
          ))}
        </div>
      </fieldset>
      {picked !== null && (
        <div className="space-y-3 rounded-lg border p-4">
          <p className="text-sm">
            {picked === gbIndex ? "Correcto. " : `Era la voz ${gbIndex + 1}. `}
            {item.hint}
          </p>
          <Button
            onClick={() => {
              setPicked(null);
              timer.reset();
              setIndex((i) => i + 1);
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
  const [tab, setTab] = useSessionState("lab-tab", "dictado");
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
      <Tabs value={tab} onValueChange={(v) => { stopSpeech(); setTab(v); }} className="gap-5">
        <TabsList className="grid h-auto w-full grid-cols-3 sm:grid-cols-6">
          <TabsTrigger value="dictado" className="px-1 text-xs sm:text-sm">Dictado</TabsTrigger>
          <TabsTrigger value="numeros" className="px-1 text-xs sm:text-sm">Números</TabsTrigger>
          <TabsTrigger value="pares" className="px-1 text-xs sm:text-sm">Sonidos</TabsTrigger>
          <TabsTrigger value="enlazada" className="px-1 text-xs sm:text-sm">Enlazada</TabsTrigger>
          <TabsTrigger value="shadowing" className="px-1 text-xs sm:text-sm">Shadowing</TabsTrigger>
          <TabsTrigger value="acentos" className="px-1 text-xs sm:text-sm">Acentos</TabsTrigger>
        </TabsList>
        <TabsContent forceMount className="data-[state=inactive]:hidden" value="dictado">
          <Dictation rate={rate} />
        </TabsContent>
        <TabsContent forceMount className="data-[state=inactive]:hidden" value="numeros">
          <ChoiceDrill name="numeros" items={numbers} rate={rate} />
        </TabsContent>
        <TabsContent forceMount className="data-[state=inactive]:hidden" value="pares">
          <ChoiceDrill name="pares" items={minimalPairs} rate={rate} />
        </TabsContent>
        <TabsContent forceMount className="data-[state=inactive]:hidden" value="enlazada">
          <ChoiceDrill name="enlazada" items={connected} rate={rate} />
        </TabsContent>
        <TabsContent forceMount className="data-[state=inactive]:hidden" value="shadowing">
          <Shadowing rate={rate} />
        </TabsContent>
        <TabsContent forceMount className="data-[state=inactive]:hidden" value="acentos">
          <Accents rate={rate} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
