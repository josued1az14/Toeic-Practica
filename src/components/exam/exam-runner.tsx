"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCheck, Clock, Eye, Flag, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AudioPlayer } from "@/components/audio-player";
import { PassageView } from "@/components/passage-view";
import { QuestionBlock } from "@/components/exam/question-block";
import { ExamResults } from "@/components/exam/exam-results";
import { Transcript } from "@/components/exam/transcript";
import { buildPages, formatTime, PART_NAMES } from "@/lib/exam";
import type { ExamConfig } from "@/lib/schemas";
import type { Choice, Test } from "@/lib/types";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

interface Props {
  test: Test;
  config: ExamConfig;
  onExit: () => void;
}

export function ExamRunner({ test, config, onExit }: Props) {
  const pages = useMemo(() => buildPages(test), [test]);
  const isListening = test.section === "listening";
  const isExam = config.mode === "examen";
  const rate = Number(config.voiceRate);
  const useTimer = !isListening && config.timer;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Choice>>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(test.minutes * 60);
  const [showPalette, setShowPalette] = useState(false);

  const page = pages[index];
  const total = pages.reduce((n, p) => n + p.questions.length, 0);
  const answered = Object.keys(answers).length;
  const revealed = !isExam && !!checked[page.key];

  const finish = useCallback(() => setFinished(true), []);

  // Cronómetro (solo Reading)
  useEffect(() => {
    if (!useTimer || finished) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [useTimer, finished]);

  // Durante el examen se oculta la barra de navegación inferior (más espacio y menos distracciones)
  useEffect(() => {
    document.body.classList.add("exam-mode");
    return () => document.body.classList.remove("exam-mode");
  }, []);

  // Al cambiar de pregunta, volver arriba de la página
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);

  if (finished) {
    return <ExamResults test={test} pages={pages} answers={answers} mode={config.mode} onExit={onExit} />;
  }

  // En Listening modo examen solo se avanza (como en el real).
  const canGoBack = index > 0 && !(isListening && isExam);
  const isLast = index === pages.length - 1;
  const hideText = (page.set.part === 1 || page.set.part === 2) && !revealed;

  function select(qid: string, c: Choice) {
    setAnswers((a) => ({ ...a, [qid]: c }));
  }

  function confirmFinish() {
    const missing = total - answered;
    if (missing > 0 && !window.confirm(`Te faltan ${missing} preguntas. Recuerda que no se resta por error. ¿Entregar de todos modos?`)) return;
    finish();
  }

  return (
    <div className="space-y-5">
      {/* Barra superior */}
      <div className="sticky top-14 z-20 -mx-4 space-y-2 border-b bg-background/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{test.title}</p>
            <p className="text-xs text-muted-foreground">
              Part {page.set.part} · {PART_NAMES[page.set.part]} · {isExam ? "Modo examen" : "Modo práctica"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {useTimer && (
              <Badge variant={secondsLeft < 300 ? "destructive" : "secondary"} className="gap-1 text-sm tabular-nums">
                <Clock /> {formatTime(secondsLeft)}
              </Badge>
            )}
            <Button size="icon" variant="ghost" onClick={() => window.confirm("¿Salir? Se perderá este intento.") && onExit()} aria-label="Salir">
              <X />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Progress value={(answered / total) * 100} />
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {answered}/{total}
          </span>
        </div>
      </div>

      {/* Instrucciones de la parte */}
      {page.set.intro && (page.questions[0] === page.set.questions[0] || page.set.part > 2) && (
        <p className="rounded-lg bg-muted p-3 text-sm italic text-muted-foreground">{page.set.intro.replace("Questions refer", `Questions ${page.numbers[0]}-${page.numbers[page.numbers.length - 1]} refer`)}</p>
      )}

      {/* Audio */}
      {page.audio && (
        <div className="space-y-3 rounded-xl border bg-card p-4">
          <AudioPlayer
            lines={page.audio}
            speakers={page.speakers}
            rate={rate}
            maxPlays={isExam ? 1 : undefined}
            playsUsed={plays[page.key] ?? 0}
            onPlay={() => setPlays((p) => ({ ...p, [page.key]: (p[page.key] ?? 0) + 1 }))}
          />
          {revealed && <Transcript lines={page.audio} speakers={page.speakers} />}
        </div>
      )}

      {/* Imagen Part 1 */}
      {page.set.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(page.set.image)} alt={page.set.imageAlt ?? "Photograph"} className="mx-auto w-full max-w-lg rounded-xl border" />
      )}

      {/* Textos Part 6 y 7 */}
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
            onSelect={(c) => select(q.id, c)}
            reveal={revealed}
            hideText={hideText}
          />
        ))}
      </div>

      {/* Navegación */}
      <div className="flex flex-wrap items-center gap-2 border-t pt-4">
        {canGoBack && (
          <Button variant="outline" onClick={() => setIndex((i) => i - 1)}>
            <ArrowLeft /> Anterior
          </Button>
        )}
        {!isExam && !revealed && (
          <Button variant="secondary" onClick={() => setChecked((c) => ({ ...c, [page.key]: true }))}>
            <Eye /> Comprobar
          </Button>
        )}
        <div className="ml-auto flex gap-2">
          {!(isListening && isExam) && (
            <Button variant="ghost" onClick={() => setShowPalette((s) => !s)}>
              <Flag /> Preguntas
            </Button>
          )}
          {isLast ? (
            <Button onClick={confirmFinish}>
              <CheckCheck /> Terminar y ver resultados
            </Button>
          ) : (
            <Button onClick={() => setIndex((i) => i + 1)}>
              Siguiente <ArrowRight />
            </Button>
          )}
        </div>
      </div>

      {/* Mapa de preguntas */}
      {showPalette && (
        <div className="rounded-xl border bg-card p-4">
          <p className="mb-3 text-sm font-medium">Ir a la pregunta</p>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-12">
            {pages.flatMap((p, pi) =>
              p.questions.map((q, qi) => (
                <button
                  key={q.id}
                  onClick={() => {
                    setIndex(pi);
                    setShowPalette(false);
                  }}
                  className={cn(
                    "rounded-md border py-1 text-xs tabular-nums",
                    answers[q.id] && "border-primary bg-primary/10 font-semibold",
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
