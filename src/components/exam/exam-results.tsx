"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PassageView } from "@/components/passage-view";
import { QuestionBlock } from "@/components/exam/question-block";
import { Transcript } from "@/components/exam/transcript";
import { PART_NAMES, type ExamPage } from "@/lib/exam";
import { progress, useProgress, type Attempt, type Mistake } from "@/lib/progress";
import { asset } from "@/lib/asset";
import { estimateSectionScore, levelFor } from "@/lib/scoring";
import type { Choice, Part, Test } from "@/lib/types";

interface Props {
  test: Test;
  pages: ExamPage[];
  answers: Record<string, Choice>;
  mode: "examen" | "practica";
  onExit: () => void;
}

export function ExamResults({ test, pages, answers, mode, onExit }: Props) {
  const [filter, setFilter] = useState<"todas" | "errores">("errores");
  const saved = useRef(false);

  const summary = useMemo(() => {
    const byPart: Partial<Record<Part, { correct: number; total: number }>> = {};
    const mistakes: Mistake[] = [];
    const correctIds: string[] = [];
    const skills: Record<string, { correct: number; total: number }> = {};
    let correct = 0;
    let total = 0;
    const date = new Date().toISOString();

    for (const page of pages) {
      for (const q of page.questions) {
        const part = page.set.part;
        const ok = answers[q.id] === q.answer;
        byPart[part] ??= { correct: 0, total: 0 };
        byPart[part]!.total++;
        skills[q.skill] ??= { correct: 0, total: 0 };
        skills[q.skill].total++;
        total++;
        if (ok) {
          correct++;
          byPart[part]!.correct++;
          skills[q.skill].correct++;
          correctIds.push(q.id);
        } else {
          mistakes.push({ questionId: q.id, testId: test.id, part, skill: q.skill, chosen: answers[q.id] ?? null, date });
        }
      }
    }
    const estimated = estimateSectionScore(test.section, correct, total);
    const weakSkills = Object.entries(skills)
      .filter(([, s]) => s.correct < s.total)
      .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
      .slice(0, 4);
    return { byPart, mistakes, correctIds, correct, total, estimated, date, weakSkills };
  }, [pages, answers, test]);

  // Guardar el intento una sola vez
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    const attempt: Attempt = {
      id: `${test.id}-${summary.date}`,
      testId: test.id,
      testTitle: test.title,
      section: test.section,
      mode,
      date: summary.date,
      correct: summary.correct,
      total: summary.total,
      estimated: summary.estimated,
      byPart: summary.byPart,
    };
    progress.addAttempt(attempt, summary.mistakes, summary.correctIds);
  }, [summary, test, mode]);

  const pct = Math.round((summary.correct / summary.total) * 100);
  const { attempts } = useProgress();
  // Examen completo: si ya hiciste la otra sección, se suman las dos para el total sobre 990.
  const partnerId =
    test.variant === "full"
      ? test.id.replace(test.section === "listening" ? "listening" : "reading", test.section === "listening" ? "reading" : "listening")
      : null;
  const partner = partnerId ? attempts.find((a) => a.testId === partnerId) : undefined;
  const totalScore = partner ? partner.estimated + summary.estimated : null;
  const visiblePages = pages
    .map((p) => ({ ...p, questions: p.questions.filter((q) => filter === "todas" || answers[q.id] !== q.answer) }))
    .filter((p) => p.questions.length > 0);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Trophy className="size-5 text-warning" /> Resultados · {test.title}
          </CardTitle>
          <CardDescription>
            {summary.correct} de {summary.total} correctas ({pct}%).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-xl bg-primary/5 p-4">
            <p className="text-sm text-muted-foreground">Puntaje estimado de {test.section === "listening" ? "Listening" : "Reading"}</p>
            <p className="text-4xl font-bold text-primary tabular-nums">
              {summary.estimated}
              <span className="text-lg font-medium text-muted-foreground"> / 495</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Estimación no oficial, proyectando tu porcentaje a las 100 preguntas reales.{" "}
              <Link href="/puntaje/" className="underline">
                ¿Cómo se calcula?
              </Link>
            </p>
          </div>

          {test.variant === "full" && (
            <div className="rounded-xl border-2 border-primary/30 p-4">
              {totalScore !== null ? (
                <>
                  <p className="text-sm text-muted-foreground">Puntaje total del examen completo (Listening + Reading)</p>
                  <p className="text-4xl font-bold tabular-nums">
                    {totalScore}
                    <span className="text-lg font-medium text-muted-foreground"> / 990</span>
                  </p>
                  <p className="mt-1 text-sm">
                    {test.section === "listening" ? summary.estimated : partner!.estimated} (Listening) +{" "}
                    {test.section === "reading" ? summary.estimated : partner!.estimated} (Reading) · Nivel{" "}
                    <strong>{levelFor(totalScore).name}</strong> ({levelFor(totalScore).cefr})
                  </p>
                </>
              ) : (
                <p className="text-sm">
                  <strong>Te falta la otra mitad.</strong> Haz el {test.section === "listening" ? "Reading" : "Listening"} de este mismo
                  examen completo y aquí verás tu puntaje total sobre 990.
                </p>
              )}
            </div>
          )}

          <div className="space-y-3">
            {(Object.entries(summary.byPart) as [string, { correct: number; total: number }][]).map(([part, s]) => (
              <div key={part} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>
                    Part {part} · {PART_NAMES[Number(part) as Part]}
                  </span>
                  <span className="tabular-nums text-muted-foreground">
                    {s.correct}/{s.total}
                  </span>
                </div>
                <Progress value={(s.correct / s.total) * 100} />
              </div>
            ))}
          </div>

          {summary.weakSkills.length > 0 && (
            <div className="rounded-xl border border-warning/50 bg-warning/10 p-4 text-sm">
              <p className="mb-2 flex items-center gap-2 font-semibold">
                <TriangleAlert className="size-4" /> Para repasar
              </p>
              <ul className="list-disc space-y-1 pl-5">
                {summary.weakSkills.map(([skill, s]) => (
                  <li key={skill}>
                    <span className="font-medium">{skill}</span>: {s.correct}/{s.total}
                  </li>
                ))}
              </ul>
              <Button asChild variant="link" className="mt-1 h-auto p-0">
                <Link href="/aprender/">Ir a las lecciones de Aprender →</Link>
              </Button>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Button onClick={onExit}>
              <RotateCcw /> Otro simulacro
            </Button>
            <Button asChild variant="outline">
              <Link href="/errores/">Practicar mis errores</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Revisión</h2>
        <div className="flex gap-1 rounded-lg bg-muted p-1 text-sm">
          {(["errores", "todas"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 ${filter === f ? "bg-background font-medium shadow-sm" : "text-muted-foreground"}`}
            >
              {f === "errores" ? "Solo errores" : "Todas"}
            </button>
          ))}
        </div>
      </div>

      {visiblePages.length === 0 && <p className="text-muted-foreground">¡Sin errores! Excelente trabajo.</p>}

      <div className="space-y-6">
        {visiblePages.map((page) => (
          <Card key={page.key}>
            <CardContent className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Part {page.set.part} · {PART_NAMES[page.set.part]}
              </p>
              {page.audio && <Transcript lines={page.audio} speakers={page.speakers} />}
              {page.set.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(page.set.image)} alt={page.set.imageAlt ?? ""} className="w-full max-w-sm rounded-lg border" />
              )}
              {page.set.passages?.map((p, i) => (
                <PassageView key={i} passage={p} blankNumbers={page.set.part === 6 ? pagesNumbers(pages, page.key) : undefined} />
              ))}
              {page.questions.map((q) => (
                <QuestionBlock
                  part={page.set.part}
                  key={q.id}
                  question={q}
                  number={numberOf(pages, q.id)}
                  selected={answers[q.id]}
                  reveal
                />
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function numberOf(pages: ExamPage[], qid: string) {
  for (const p of pages) {
    const i = p.questions.findIndex((q) => q.id === qid);
    if (i >= 0) return p.numbers[i];
  }
  return 0;
}

function pagesNumbers(pages: ExamPage[], key: string) {
  return pages.find((p) => p.key === key)?.numbers;
}
