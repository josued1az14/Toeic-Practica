"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCheck,
  Clock,
  Eye,
  Flag,
  Gauge,
  Headphones,
  Play,
  RotateCcw,
  TriangleAlert,
  Volume2,
  X,
} from "lucide-react";

import { AudioPlayer } from "@/components/audio-player";
import { QuestionBlock } from "@/components/exam/question-block";
import { Transcript } from "@/components/exam/transcript";
import { PassageView } from "@/components/passage-view";
import { Badge } from "@/components/ui/badge";
import { DictionaryZone } from "@/components/dictionary-zone";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { asset } from "@/lib/asset";
import { clipUrls, loadClipManifest, reloadClipManifest } from "@/lib/audio-clips";
import { sceneAlt } from "@/data/scene-alts";
import { buildPages, formatTime, PART_NAMES, SOUND_CHECK } from "@/lib/exam";
import type { SectionDone } from "@/lib/exam-session";
import { NARRATOR, playScript, stopSpeech } from "@/lib/speech";
import type { Choice, Test } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface RunnerState {
  answers: Record<string, Choice>;
  index: number;
  deadline?: number;
  pageSeconds: Record<string, number>;
}

interface Props {
  test: Test;
  mode: "examen" | "practica";
  timer: boolean;
  voiceRate: number;
  /** Estado recuperado de un intento interrumpido. */
  initial?: Partial<RunnerState>;
  interrupted?: boolean;
  onProgress: (state: RunnerState) => void;
  onFinish: (result: SectionDone) => void;
  onExit: () => void;
}


/**
 * Una sección del examen. Dos modalidades:
 * - Simulacro estricto: Listening suena de corrido y avanza solo (sin pausas, repeticiones ni retroceso);
 *   Reading tiene un solo reloj y se navega libremente dentro de la sección.
 * - Entrenamiento: audio con pausa y repetición, velocidad ajustable, comprobar y transcripción.
 */
export function ExamRunner({ test, mode, timer, voiceRate, initial, interrupted, onProgress, onFinish, onExit }: Props) {
  const pages = useMemo(() => buildPages(test), [test]);
  const isListening = test.section === "listening";
  const strict = mode === "examen";
  const autoListening = strict && isListening;
  const useTimer = !isListening && (strict || timer);
  const rate = strict ? 0.95 : voiceRate;

  const [index, setIndex] = useState(initial?.index ?? 0);
  const [answers, setAnswers] = useState<Record<string, Choice>>(initial?.answers ?? {});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [deadline] = useState(() => initial?.deadline ?? Date.now() + test.minutes * 60_000);
  const [now, setNow] = useState(() => Date.now());
  const [showPalette, setShowPalette] = useState(false);
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [pageSeconds, setPageSeconds] = useState<Record<string, number>>(initial?.pageSeconds ?? {});
  // Listening estricto: "ready" (prueba de volumen) → "playing" → "paused" si el navegador bloqueó el audio
  const [phase, setPhase] = useState<"ready" | "playing" | "blocked">(autoListening ? "ready" : "playing");
  const [missingAudio, setMissingAudio] = useState<number | null>(null);
  const finishedRef = useRef(false);
  const pageStart = useRef(Date.now());

  const page = pages[index];
  const total = pages.reduce((n, p) => n + p.questions.length, 0);
  const answered = Object.keys(answers).length;
  const revealed = !strict && !!checked[page.key];
  const secondsLeft = Math.max(0, Math.round((deadline - now) / 1000));

  // Tiempo en cada página (para separar lentitud de baja precisión en el informe)
  const commitPageTime = useCallback(() => {
    const spent = (Date.now() - pageStart.current) / 1000;
    pageStart.current = Date.now();
    setPageSeconds((p) => ({ ...p, [page.key]: (p[page.key] ?? 0) + spent }));
  }, [page.key]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopSpeech();
    const spent = (Date.now() - pageStart.current) / 1000;
    const ps = { ...pageSeconds, [page.key]: (pageSeconds[page.key] ?? 0) + spent };
    const seconds = Object.values(ps).reduce((a, b) => a + b, 0);
    onFinish({ testId: test.id, answers, seconds, pageSeconds: ps });
  }, [answers, onFinish, page.key, pageSeconds, test.id]);

  // Guardado continuo del intento
  useEffect(() => {
    onProgress({ answers, index, deadline: useTimer ? deadline : undefined, pageSeconds });
  }, [answers, index, deadline, pageSeconds, useTimer, onProgress]);

  // Reloj por hora límite: no se pierde tiempo al cambiar de pestaña; al llegar a cero se entrega una vez.
  useEffect(() => {
    if (!useTimer) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    const onVisible = () => setNow(Date.now());
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [useTimer]);
  useEffect(() => {
    if (useTimer && secondsLeft === 0) finish();
  }, [useTimer, secondsLeft, finish]);

  // Durante el examen se oculta la barra de navegación inferior
  useEffect(() => {
    document.body.classList.add("exam-mode");
    return () => {
      document.body.classList.remove("exam-mode");
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);

  // Comprobar que todos los audios de la sección existen antes de empezar (AU-03)
  useEffect(() => {
    if (!autoListening) return;
    loadClipManifest().then(() => {
      const speakersOf = (p: (typeof pages)[number]) => [...(p.speakers ?? []), NARRATOR];
      setMissingAudio(pages.filter((p) => p.audio && !clipUrls(p.audio, speakersOf(p))).length);
    });
  }, [autoListening, pages]);

  // ----- Listening estricto: reproducción continua -----
  const playPage = useCallback(
    (i: number) => {
      const p = pages[i];
      if (!p?.audio) return;
      setPhase("playing");
      let blocked = false;
      const done = playScript(p.audio, [...(p.speakers ?? []), NARRATOR], {
        rate: 0.95,
        linePauses: true,
        onBlocked: () => {
          blocked = true;
          setPhase("blocked");
        },
      });
      done.then(() => {
        if (blocked || finishedRef.current) return;
        if (i >= pages.length - 1) finish();
        else {
          commitPageTime();
          setIndex(i + 1);
        }
      });
    },
    [pages, finish, commitPageTime]
  );

  // Al cambiar de página en modo continuo, suena la siguiente sin tocar nada.
  // (La primera la lanza el toque de "Comenzar"; este efecto solo corre cuando cambia la página.)
  const firstIndex = useRef(index);
  useEffect(() => {
    if (!autoListening || phase === "ready" || index === firstIndex.current) return;
    firstIndex.current = -1;
    playPage(index);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    pageStart.current = Date.now();
    playPage(index); // dentro del toque (requisito de iPhone)
  };

  // Ritmo de Reading: Part 5 ≈ 20 s, Part 6 ≈ 30 s y Part 7 ≈ 1 min por pregunta, escalado al tiempo del examen.
  const pace = (() => {
    if (!useTimer) return null;
    const weights = pages.flatMap((p) => p.questions.map(() => (p.set.part === 5 ? 20 : p.set.part === 6 ? 30 : 61)));
    const budget = Math.max(60, test.minutes * 60 - 120);
    const scale = budget / weights.reduce((a, b) => a + b, 0);
    const elapsed = test.minutes * 60 - secondsLeft;
    let acc = 0;
    let expected = 0;
    for (const w of weights) {
      acc += w * scale;
      if (acc > elapsed) break;
      expected++;
    }
    const current = pages.slice(0, index).reduce((n, p) => n + p.questions.length, 0);
    return { target: (pages[0]?.numbers[0] ?? 1) + Math.min(expected, weights.length - 1), behind: current + 3 < expected };
  })();

  const go = (i: number) => {
    commitPageTime();
    setIndex(i);
  };

  function confirmFinish() {
    const missing = total - answered;
    if (missing > 0 && !window.confirm(`Te faltan ${missing} preguntas. No se resta por error. ¿Entregar de todos modos?`)) return;
    finish();
  }

  // ----- Pantalla previa del Listening estricto: prueba de volumen y un solo botón -----
  if (autoListening && phase === "ready") {
    return (
      <div className="mx-auto max-w-xl space-y-5 py-4">
        <h1 className="text-2xl font-bold">{test.title}</h1>
        {interrupted && (
          <p className="flex gap-2 rounded-lg border-l-[3px] border-destructive bg-destructive/8 p-3 text-sm">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
            Este intento se interrumpió. Se recuperaron tus respuestas y seguirás desde la pregunta {page.numbers[0]}. Quedará marcado como
            interrumpido.
          </p>
        )}
        <ol className="space-y-4 rounded-xl border bg-card p-5">
          <li className="space-y-2">
            <p className="font-semibold">1. Prueba tu volumen</p>
            <p className="text-sm text-muted-foreground">Usa audífonos. Quita el modo silencio y ajusta el volumen hasta oír con claridad.</p>
            <Button variant="outline" onClick={() => playScript([{ speaker: NARRATOR.id, text: SOUND_CHECK }], [NARRATOR], { rate: 0.95 })}>
              <Volume2 /> Escuchar audio de prueba
            </Button>
          </li>
          <li className="space-y-2">
            <p className="font-semibold">2. Así funciona el modo estricto</p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>El audio suena de corrido, una sola vez y a velocidad normal, como el día del examen (unos 45 minutos).</li>
              <li>Avanza solo: no hay pausa, retroceso ni repetición. Responde mientras escuchas.</li>
              <li>En Part 1 ves la foto; en Part 2 solo las letras; en Part 3 y 4, las preguntas y opciones.</li>
              <li>Las explicaciones y transcripciones aparecen al entregar.</li>
            </ul>
          </li>
          {missingAudio === 0 && (
            <li className="rounded-lg bg-success/10 p-3 text-sm">
              Los audios de esta sección están listos: suenan con las voces grabadas (Kokoro), no con la voz de tu dispositivo.
            </li>
          )}
          {missingAudio !== null && missingAudio > 0 && (
            <li className="space-y-2 rounded-lg bg-highlight/20 p-3 text-sm">
              <p>
                Faltan {missingAudio} audios grabados de esta sección; esas partes se leerán con la voz de tu dispositivo.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  reloadClipManifest().then(() => {
                    const speakersOf = (p: (typeof pages)[number]) => [...(p.speakers ?? []), NARRATOR];
                    setMissingAudio(pages.filter((p) => p.audio && !clipUrls(p.audio, speakersOf(p))).length);
                  })
                }
              >
                <RotateCcw /> Reintentar
              </Button>
            </li>
          )}
        </ol>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={start}>
            <Headphones /> Comenzar Listening
          </Button>
          <Button size="lg" variant="ghost" onClick={onExit}>
            Cancelar
          </Button>
        </div>
      </div>
    );
  }

  const canGoBack = index > 0 && !autoListening;
  const isLast = index === pages.length - 1;
  const hideText = (page.set.part === 1 || page.set.part === 2) && !revealed;

  return (
    <div className="space-y-5">
      {/* Barra superior */}
      <div className="sticky top-14 z-20 -mx-4 space-y-2 border-b bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-16">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{test.title}</p>
            <p className="text-xs text-muted-foreground">
              Part {page.set.part} · {PART_NAMES[page.set.part]} · {strict ? "Simulacro estricto" : "Entrenamiento"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {useTimer && (
              <Badge variant={secondsLeft < 300 ? "destructive" : "secondary"} className="gap-1 text-sm tabular-nums">
                <Clock /> {formatTime(secondsLeft)}
              </Badge>
            )}
            <Button size="icon" variant="ghost" onClick={() => window.confirm("¿Salir? El intento quedará guardado como interrumpido.") && onExit()} aria-label="Salir">
              <X />
            </Button>
          </div>
        </div>
        {pace && (
          <p className={cn("flex items-center gap-1.5 text-xs", pace.behind ? "font-semibold text-destructive" : "text-muted-foreground")}>
            <Gauge className="size-3.5" />
            {pace.behind
              ? `Vas atrasado: a estas alturas deberías ir por la pregunta ${pace.target}. Marca la difícil y sigue.`
              : `Buen ritmo. Meta: ir por la pregunta ${pace.target}.`}
          </p>
        )}
        <div className="flex items-center gap-3">
          <Progress value={(answered / total) * 100} />
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {answered}/{total}
          </span>
        </div>
      </div>

      {/* Instrucciones de la parte */}
      {page.set.intro && (page.questions[0] === page.set.questions[0] || page.set.part > 2) && (
        <p className="rounded-lg bg-muted p-3 text-sm italic text-muted-foreground">
          {page.set.intro.replace("Questions refer", `Questions ${page.numbers[0]}-${page.numbers[page.numbers.length - 1]} refer`)}
        </p>
      )}

      {/* Audio */}
      {page.audio && autoListening && (
        <div className="flex items-center gap-3 rounded-xl border bg-card p-4 text-sm">
          {phase === "blocked" ? (
            <>
              <span className="flex-1">El navegador pausó el audio. Toca para continuar desde esta pregunta.</span>
              <Button onClick={() => playPage(index)}>
                <Play /> Continuar
              </Button>
            </>
          ) : (
            <>
              <span className="relative flex size-3">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
                <span className="relative inline-flex size-3 rounded-full bg-primary" />
              </span>
              <span>
                Escuchando… el examen avanza solo. Responde la pregunta {page.numbers[0]}
                {page.numbers.length > 1 && `–${page.numbers[page.numbers.length - 1]}`}.
              </span>
            </>
          )}
        </div>
      )}
      {page.audio && !autoListening && (
        <div className="space-y-3 rounded-xl border bg-card p-4">
          <AudioPlayer
            lines={page.audio}
            speakers={page.speakers}
            rate={rate}
            playsUsed={plays[page.key] ?? 0}
            onPlay={() => setPlays((p) => ({ ...p, [page.key]: (p[page.key] ?? 0) + 1 }))}
          />
          {revealed && <Transcript lines={page.audio} speakers={page.speakers} />}
        </div>
      )}

      {/* Fotografía (Part 1) o gráfico (Part 3 y 4) */}
      {page.set.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(page.set.image)} alt={sceneAlt(page.set.image)} className="mx-auto w-full max-w-lg rounded-xl border" />
      )}

      {/* En entrenamiento hay diccionario al tocar una palabra; en el simulacro estricto, no. */}
      <DictionaryZone enabled={!strict} hint={!hideText}>
      {/* Textos Part 6 y 7, y tablas de Part 3 y 4 */}
      {page.set.passages && (
        <div className={cn("grid min-w-0 grid-cols-1 gap-4", page.set.passages.length > 1 && "lg:grid-cols-2")}>
          {page.set.passages.map((p, i) => (
            <PassageView key={i} passage={p} blankNumbers={page.set.part === 6 ? page.numbers : undefined} />
          ))}
        </div>
      )}

      {/* Preguntas */}
      <div className="space-y-6">
        {page.questions.map((q, i) => (
          <QuestionBlock
            part={page.set.part}
            key={q.id}
            question={q}
            number={page.numbers[i]}
            selected={answers[q.id]}
            onSelect={(c) => setAnswers((a) => ({ ...a, [q.id]: c }))}
            reveal={revealed}
            hideText={hideText}
          />
        ))}
      </div>

      </DictionaryZone>

      {/* Navegación (no existe en el Listening estricto) */}
      {!autoListening && (
        <div className="flex flex-wrap items-center gap-2 border-t pt-4">
          {canGoBack && (
            <Button variant="outline" onClick={() => go(index - 1)}>
              <ArrowLeft /> Anterior
            </Button>
          )}
          {!strict && !revealed && (
            <Button variant="secondary" onClick={() => setChecked((c) => ({ ...c, [page.key]: true }))}>
              <Eye /> Comprobar
            </Button>
          )}
          {!isListening && (
            <Button
              variant="ghost"
              onClick={() => setFlagged((f) => ({ ...f, [page.key]: !f[page.key] }))}
              className={cn(flagged[page.key] && "bg-highlight/40 hover:bg-highlight/50")}
              aria-pressed={!!flagged[page.key]}
            >
              {flagged[page.key] ? <BookmarkCheck /> : <Bookmark />} {flagged[page.key] ? "Marcada" : "Revisar después"}
            </Button>
          )}
          <div className="ml-auto flex gap-2">
            <Button variant="ghost" onClick={() => setShowPalette((s) => !s)}>
              <Flag /> Preguntas
            </Button>
            {isLast ? (
              <Button onClick={confirmFinish}>
                <CheckCheck /> Entregar
              </Button>
            ) : (
              <Button onClick={() => go(index + 1)}>
                Siguiente <ArrowRight />
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Mapa de preguntas */}
      {showPalette && !autoListening && (
        <div className="rounded-xl border bg-card p-4">
          <p className="mb-1 text-sm font-medium">Ir a la pregunta</p>
          <p className="mb-3 text-xs text-muted-foreground">
            Verde: respondida. Amarillo: marcada para revisar. No te atores en una: márcala, sigue y regresa al final.
          </p>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-12">
            {pages.flatMap((p, pi) =>
              p.questions.map((q, qi) => (
                <button
                  key={q.id}
                  onClick={() => {
                    go(pi);
                    setShowPalette(false);
                  }}
                  className={cn(
                    "rounded-md border py-1 text-xs tabular-nums",
                    answers[q.id] && "border-primary bg-primary/10 font-semibold",
                    flagged[p.key] && "border-[#c9a53a] bg-highlight/50 font-semibold",
                    pi === index && "ring-2 ring-primary"
                  )}
                >
                  {p.numbers[qi]}
                </button>
              ))
            )}
          </div>
          <Button className="mt-4" variant="outline" size="sm" onClick={confirmFinish}>
            Entregar ahora
          </Button>
        </div>
      )}
    </div>
  );
}
