"use client";

import { DictionaryZone } from "@/components/dictionary-zone";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";

import { QuestionBlock } from "@/components/exam/question-block";
import { ScoreHero } from "@/components/exam/score-hero";
import { Transcript } from "@/components/exam/transcript";
import { PassageView } from "@/components/passage-view";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { asset } from "@/lib/asset";
import { buildPages, formatTime, PART_NAMES, type ExamPage } from "@/lib/exam";
import type { SectionDone } from "@/lib/exam-session";
import { progress, type Attempt, type Mistake } from "@/lib/progress";
import { cefrForSection, estimateSectionScore, levelFor, SCORING_VERSION } from "@/lib/scoring";
import { lessonFor, practiceFor, TARGET_SECONDS } from "@/lib/skill-links";
import type { Part, Test } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  sections: { test: Test; done: SectionDone }[];
  mode: "examen" | "practica";
  sessionId: string;
  repeat: boolean;
  interrupted?: boolean;
  onExit: () => void;
}

interface PartStat {
  correct: number;
  wrong: number;
  omitted: number;
  total: number;
  seconds: number;
}

function summarize(test: Test, done: SectionDone) {
  const pages = buildPages(test);
  const byPart: Partial<Record<Part, PartStat>> = {};
  const skills: Record<string, { correct: number; total: number; part: Part }> = {};
  const mistakes: Mistake[] = [];
  const correctIds: string[] = [];
  let correct = 0;
  let wrong = 0;
  let omitted = 0;
  const date = new Date().toISOString();
  for (const page of pages) {
    const part = page.set.part;
    const stat = (byPart[part] ??= { correct: 0, wrong: 0, omitted: 0, total: 0, seconds: 0 });
    // El tiempo de un grupo de textos se cuenta una sola vez (no por pregunta)
    stat.seconds += done.pageSeconds[page.key] ?? 0;
    for (const q of page.questions) {
      const chosen = done.answers[q.id];
      stat.total++;
      skills[q.skill] ??= { correct: 0, total: 0, part };
      skills[q.skill].total++;
      if (chosen === q.answer) {
        correct++;
        stat.correct++;
        skills[q.skill].correct++;
        correctIds.push(q.id);
      } else {
        if (chosen) {
          wrong++;
          stat.wrong++;
        } else {
          omitted++;
          stat.omitted++;
        }
        mistakes.push({ questionId: q.id, testId: test.id, part, skill: q.skill, chosen: chosen ?? null, date });
      }
    }
  }
  const total = correct + wrong + omitted;
  const estimated = estimateSectionScore(test.section, correct, total);
  const weak = Object.entries(skills)
    .filter(([, s]) => s.correct < s.total)
    .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
    .slice(0, 4);
  return { pages, byPart, mistakes, correctIds, correct, wrong, omitted, total, estimated, weak, date };
}

/** Lento, impreciso o ambos: el informe separa las dos causas (AP-04). */
function diagnosis(part: Part, s: PartStat) {
  const target = TARGET_SECONDS[part];
  const acc = s.total ? s.correct / s.total : 0;
  const perQ = s.total ? s.seconds / s.total : 0;
  const slow = target ? perQ > target * 1.25 : false;
  const imprecise = acc < 0.7;
  // Si casi no respondiste, la velocidad no dice nada: el problema es el tiempo o la estrategia de adivinar
  if (s.total && s.omitted / s.total >= 0.3) return "Muchas sin responder: marca siempre una opción";
  if (!target) return imprecise ? "Baja precisión" : "Bien";
  if (slow && imprecise) return "Lento e impreciso";
  if (slow) return "Preciso pero lento";
  if (imprecise) return "Rápido pero impreciso";
  return "Bien";
}

export function ExamResults({ sections, mode, sessionId, repeat, interrupted, onExit }: Props) {
  const [filter, setFilter] = useState<"todas" | "errores">("errores");
  const saved = useRef(false);
  const data = useMemo(() => sections.map((s) => ({ ...s, sum: summarize(s.test, s.done) })), [sections]);

  // Guardar cada sección una sola vez (las dos con el mismo sessionId)
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    for (const { test, done, sum } of data) {
      const attempt: Attempt = {
        id: `${test.id}-${sessionId}`,
        testId: test.id,
        testTitle: test.title,
        section: test.section,
        mode,
        date: sum.date,
        correct: sum.correct,
        total: sum.total,
        estimated: sum.estimated,
        byPart: Object.fromEntries(Object.entries(sum.byPart).map(([p, s]) => [p, { correct: s.correct, total: s.total }])),
        wrong: sum.wrong,
        omitted: sum.omitted,
        seconds: Math.round(done.seconds),
        sessionId,
        repeat,
        interrupted,
        scoringVersion: SCORING_VERSION,
      };
      progress.addAttempt(attempt, sum.mistakes, sum.correctIds);
    }
  }, [data, mode, sessionId, repeat, interrupted]);

  const both = data.length === 2;
  const totalScore = both ? data[0].sum.estimated + data[1].sum.estimated : null;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Resultados</h1>
        <p className="text-muted-foreground">
          {data.map((d) => d.test.title).join(" + ")} · {mode === "examen" ? "Simulacro estricto" : "Entrenamiento"}
        </p>
      </div>

      {(repeat || interrupted) && (
        <p className="flex gap-2 rounded-lg border-l-[3px] border-highlight bg-highlight/15 p-3 text-sm">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          <span>
            {repeat && "Ya habías visto algunas de estas preguntas: el resultado cuenta como repetición y no entra en tu tendencia con material nuevo. "}
            {interrupted && "Este intento se interrumpió y se retomó: queda marcado como interrumpido."}
          </span>
        </p>
      )}

      <ScoreHero
        score={totalScore ?? data[0].sum.estimated}
        max={both ? 990 : 495}
        label={both ? "Puntaje total estimado" : `${data[0].test.section === "listening" ? "Listening" : "Reading"}, puntaje estimado`}
        note={
          totalScore !== null
            ? `Referencia orientativa: ${levelFor(totalScore).name}. El nivel MCER se da por habilidad, abajo.`
            : `Nivel MCER orientativo: ${cefrForSection(data[0].test.section, data[0].sum.estimated).label}.`
        }
        sessionId={sessionId}
        repeat={repeat}
      />

      <div className={cn("grid gap-4", both && "lg:grid-cols-2")}>
        {data.map(({ test, done, sum }) => {
          const cefr = cefrForSection(test.section, sum.estimated);
          return (
            <Card key={test.id}>
              <CardContent className="space-y-5">
                {both && (
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-sm text-muted-foreground">{test.section === "listening" ? "Listening" : "Reading"} · estimación no oficial</p>
                      <p className="font-display text-4xl font-extrabold text-primary tabular-nums">
                        {sum.estimated}
                        <span className="text-lg font-semibold text-muted-foreground"> / 495</span>
                      </p>
                    </div>
                    <p className="rounded-md bg-secondary px-2.5 py-1 text-sm font-semibold">MCER: {cefr.label}</p>
                  </div>
                )}
                <dl className="grid grid-cols-4 gap-2 text-center">
                  {[
                    ["Aciertos", `${sum.correct}/${sum.total}`],
                    ["Errores", sum.wrong],
                    ["Omitidas", sum.omitted],
                    ["Tiempo", formatTime(done.seconds)],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg border p-2">
                      <dt className="text-xs text-muted-foreground">{k}</dt>
                      <dd className="font-display text-lg font-bold tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm text-muted-foreground">
                  {Math.round((sum.correct / sum.total) * 100)} % de aciertos. Un punto por acierto; error y omisión valen cero.
                </p>

                <div className="space-y-3">
                  {(Object.entries(sum.byPart) as [string, PartStat][]).map(([p, s]) => {
                    const part = Number(p) as Part;
                    const verdict = diagnosis(part, s);
                    return (
                      <div key={p} className="space-y-1">
                        <div className="flex justify-between gap-2 text-sm">
                          <span>
                            Part {p} · {PART_NAMES[part]}
                          </span>
                          <span className="tabular-nums text-muted-foreground">
                            {s.correct}/{s.total}
                          </span>
                        </div>
                        <Progress value={(s.correct / s.total) * 100} />
                        {test.section === "reading" && (
                          <p className={cn("text-xs", verdict === "Bien" ? "text-muted-foreground" : "font-semibold text-foreground")}>
                            {formatTime(s.seconds)} en total ({Math.round(s.seconds / s.total)} s por pregunta, meta {TARGET_SECONDS[part]} s) · {verdict}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {sum.weak.length > 0 && (
                  <div className="space-y-2 rounded-lg border-l-[3px] border-highlight bg-highlight/12 p-3 text-sm">
                    <p className="font-semibold">Para repasar</p>
                    <ul className="space-y-1.5">
                      {sum.weak.map(([skill, s]) => {
                        const lesson = lessonFor(skill, s.part);
                        return (
                          <li key={skill} className="flex flex-wrap items-baseline gap-x-2">
                            <span>
                              <span className="font-medium">{skill}</span> ({s.correct}/{s.total}):
                            </span>
                            <Link href={lesson.href} className="text-primary underline underline-offset-4">
                              {lesson.title}
                            </Link>
                            <Link href={practiceFor(s.part, skill)} className="text-primary underline underline-offset-4">
                              ejercicios nuevos
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Estimación no oficial, método {SCORING_VERSION}. ETS equipara cada versión del examen y no publica una tabla de conversión
        universal.{" "}
        <Link href="/puntaje/" className="underline">
          Cómo leer tu puntaje
        </Link>
      </p>

      <div className="flex flex-wrap gap-2">
        <Button onClick={onExit}>
          <RotateCcw /> Otro simulacro
        </Button>
        <Button asChild variant="outline">
          <Link href="/errores/">Practicar mis errores</Link>
        </Button>
      </div>

      {/* Revisión: explicaciones y transcripciones, disponibles al entregar */}
      <div className="flex items-center justify-between gap-3 border-t pt-6">
        <h2 className="text-xl font-bold">Revisión con explicaciones</h2>
        <div className="flex gap-1 rounded-lg border bg-card p-1 text-sm">
          {(["errores", "todas"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn("rounded-md px-3 py-1", filter === f ? "bg-primary font-semibold text-primary-foreground" : "text-muted-foreground")}
            >
              {f === "errores" ? "Solo errores" : "Todas"}
            </button>
          ))}
        </div>
      </div>

      <DictionaryZone>
        {data.map(({ test, done, sum }) => (
          <ReviewList key={test.id} pages={sum.pages} answers={done.answers} filter={filter} />
        ))}
      </DictionaryZone>
    </div>
  );
}

function ReviewList({ pages, answers, filter }: { pages: ExamPage[]; answers: SectionDone["answers"]; filter: "todas" | "errores" }) {
  const visible = pages
    .map((p) => ({ ...p, shown: p.questions.filter((q) => filter === "todas" || answers[q.id] !== q.answer) }))
    .filter((p) => p.shown.length > 0);
  if (!visible.length) return <p className="text-muted-foreground">¡Sin errores en esta sección!</p>;
  return (
    <div className="space-y-6">
      {visible.map((page) => (
        <Card key={page.key}>
          <CardContent className="space-y-4">
            <p className="text-sm font-semibold text-muted-foreground">
              Part {page.set.part} · {PART_NAMES[page.set.part]}
            </p>
            {page.audio && <Transcript lines={page.audio} speakers={page.speakers} />}
            {page.set.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(page.set.image)} alt={page.set.imageAlt ?? ""} className="w-full max-w-sm rounded-lg border" />
            )}
            {page.set.passages?.map((p, i) => (
              <PassageView key={i} passage={p} blankNumbers={page.set.part === 6 ? page.numbers : undefined} />
            ))}
            {page.shown.map((q) => (
              <QuestionBlock part={page.set.part} key={q.id} question={q} number={page.numbers[page.questions.indexOf(q)]} selected={answers[q.id]} reveal />
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
