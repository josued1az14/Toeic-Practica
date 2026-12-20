"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CirclePlay } from "lucide-react";

import { ExamRunner } from "@/components/exam/exam-runner";
import { Button } from "@/components/ui/button";
import { diagnosticTests } from "@/data/diagnostic";
import { PART_NAMES } from "@/lib/exam";
import { newSessionId, type SectionDone } from "@/lib/exam-session";
import { progress, type Mistake } from "@/lib/progress";
import { cefrForSection, estimateSectionScore, SCORING_VERSION } from "@/lib/scoring";
import { lessonFor, practiceFor } from "@/lib/skill-links";
import { priorities, type PartStat } from "@/lib/study-plan";
import type { Part } from "@/lib/types";
import { cn } from "@/lib/utils";

type Stage = "intro" | "run" | "between" | "report";
const DIAG_KEY = "toeic-prep:diag";

/** AP-01 · Diagnóstico de 50 preguntas nuevas con reporte por parte y dos prioridades. */
export default function DiagnosticoPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<SectionDone[]>([]);
  const [sessionId, setSessionId] = useState(newSessionId);
  const doneRef = useRef<SectionDone[]>([]);

  // Se puede hacer Listening un día y Reading otro (para planes de 20 minutos)
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(DIAG_KEY) ?? "null") as { sessionId: string; done: SectionDone[] } | null;
      if (saved?.done?.length === 1) {
        doneRef.current = saved.done;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única del almacenamiento local
        setDone(saved.done);
        setSessionId(saved.sessionId);
      }
    } catch {
      /* sin almacenamiento */
    }
  }, []);

  const finish = useCallback(
    (d: SectionDone) => {
      if (doneRef.current.some((p) => p.testId === d.testId)) return;
      doneRef.current = [...doneRef.current, d];
      setDone(doneRef.current);
      {
        // Guardamos cada sección como intento de práctica: alimenta el plan, no la tendencia de simulacros.
        const test = diagnosticTests.find((t) => t.id === d.testId)!;
        const byPart: Partial<Record<Part, { correct: number; total: number }>> = {};
        const mistakes: Mistake[] = [];
        const correctIds: string[] = [];
        let correct = 0;
        let total = 0;
        for (const set of test.sets)
          for (const q of set.questions) {
            const s = (byPart[set.part] ??= { correct: 0, total: 0 });
            s.total++;
            total++;
            if (d.answers[q.id] === q.answer) {
              s.correct++;
              correct++;
              correctIds.push(q.id);
            } else {
              mistakes.push({ questionId: q.id, testId: test.id, part: set.part, skill: q.skill, chosen: d.answers[q.id] ?? null, date: new Date().toISOString() });
            }
          }
        progress.addAttempt(
          {
            id: `${sessionId}-${test.id}`,
            testId: test.id,
            testTitle: test.title,
            section: test.section,
            mode: "practica",
            date: new Date().toISOString(),
            correct,
            total,
            estimated: estimateSectionScore(test.section, correct, total),
            byPart,
            wrong: Object.keys(d.answers).length - correct,
            omitted: total - Object.keys(d.answers).length,
            seconds: d.seconds,
            sessionId,
            scoringVersion: SCORING_VERSION,
          },
          mistakes,
          correctIds
        );
      }
      try {
        if (doneRef.current.length < diagnosticTests.length)
          window.localStorage.setItem(DIAG_KEY, JSON.stringify({ sessionId, done: doneRef.current }));
        else window.localStorage.removeItem(DIAG_KEY);
      } catch {
        /* sin almacenamiento */
      }
      if (doneRef.current.length < diagnosticTests.length) {
        setStage("between");
      } else {
        setStage("report");
      }
      window.scrollTo({ top: 0 });
    },
    [sessionId]
  );

  const report = useMemo(() => {
    const stats: PartStat[] = [];
    const sections = diagnosticTests.map((test) => {
      const d = done.find((x) => x.testId === test.id);
      let correct = 0;
      let total = 0;
      for (const part of [...new Set(test.sets.map((s) => s.part))]) {
        const qs = test.sets.filter((s) => s.part === part).flatMap((s) => s.questions);
        const c = qs.filter((q) => d?.answers[q.id] === q.answer).length;
        correct += c;
        total += qs.length;
        stats.push({ part, correct: c, total: qs.length, pct: Math.round((c / qs.length) * 100) });
      }
      const score = estimateSectionScore(test.section, correct, total);
      return { test, correct, total, score, cefr: cefrForSection(test.section, score) };
    });
    return { stats, sections, top: priorities(stats) };
  }, [done]);

  if (stage === "run") {
    const test = diagnosticTests[index];
    return (
      <ExamRunner
        key={test.id}
        test={test}
        mode="examen"
        timer
        voiceRate={0.95}
        onProgress={() => {}}
        onFinish={finish}
        onExit={() => setStage("intro")}
      />
    );
  }

  if (stage === "between") {
    return (
      <div className="mx-auto max-w-xl space-y-5 py-10 text-center">
        <h1 className="text-3xl font-extrabold">Listening terminado</h1>
        <p className="text-muted-foreground">Sigue Reading: 25 preguntas y 19 minutos, la misma proporción de tiempo que el examen real.</p>
        <Button
          size="lg"
          onClick={() => {
            setIndex(1);
            setStage("run");
          }}
        >
          Empezar Reading
        </Button>
        <p className="text-sm text-muted-foreground">
          ¿No te alcanza el tiempo hoy? Tu Listening queda guardado.{" "}
          <Link href="/mi-preparacion/" className="font-semibold text-primary underline underline-offset-4">
            Seguir otro día
          </Link>
        </p>
      </div>
    );
  }

  if (stage === "report") {
    return (
      <div className="space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Tu diagnóstico</h1>
          <p className="max-w-2xl text-muted-foreground">
            Con 25 preguntas por sección el puntaje es solo una orientación (±50 puntos). Lo valioso es ver qué partes te
            cuestan más.
          </p>
        </header>

        <dl className="grid gap-x-8 border-y sm:grid-cols-2">
          {report.sections.map((s) => (
            <div key={s.test.id} className="space-y-1 py-4">
              <dt className="text-sm text-muted-foreground">{s.test.section === "listening" ? "Listening" : "Reading"}</dt>
              <dd className="font-display text-3xl font-bold tabular-nums">≈ {s.score}</dd>
              <dd className="text-sm text-muted-foreground">
                {s.correct}/{s.total} correctas · {s.cefr.code === "<A1" ? s.cefr.label : `MCER ${s.cefr.code}`}
              </dd>
            </div>
          ))}
        </dl>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Por parte</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-left text-[15px]">
              <thead className="border-b text-sm text-muted-foreground">
                <tr>
                  <th className="py-2 pr-4 font-semibold">Parte</th>
                  <th className="py-2 pr-4 font-semibold">Correctas</th>
                  <th className="py-2 pr-4 font-semibold">Precisión</th>
                  <th className="py-2 font-semibold">Qué hacer</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {report.stats.map((s) => {
                  const isTop = report.top.some((t) => t.part === s.part);
                  return (
                    <tr key={s.part} className={cn(isTop && "bg-highlight/15")}>
                      <td className="py-2.5 pr-4">
                        <span className="font-semibold">Part {s.part}</span>{" "}
                        <span className="text-sm text-muted-foreground">{PART_NAMES[s.part]}</span>
                      </td>
                      <td className="py-2.5 pr-4 tabular-nums">
                        {s.correct}/{s.total}
                      </td>
                      <td className="py-2.5 pr-4 tabular-nums">{s.pct} %</td>
                      <td className="py-2.5 text-sm">
                        <Link href={practiceFor(s.part)} className="font-semibold text-primary underline underline-offset-4">
                          Practicar
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Tus dos prioridades</h2>
          <ol className="grid gap-4 md:grid-cols-2">
            {report.top.map((t, i) => {
              const l = lessonFor("", t.part);
              return (
                <li key={t.part} className="space-y-3 rounded-lg border p-5">
                  <p className="font-display text-lg font-bold">
                    {i + 1}. Part {t.part} · {PART_NAMES[t.part]}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t.pct} % de precisión. Primero la lección, después la práctica de esta parte.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="sm" variant="outline">
                      <Link href={l.href}>{l.title}</Link>
                    </Button>
                    <Button asChild size="sm">
                      <Link href={practiceFor(t.part)}>
                        Practicar ahora <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <Button asChild size="lg">
          <Link href="/mi-preparacion/">Ver mi plan de la semana</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Diagnóstico inicial</h1>
      <p className="text-lg leading-relaxed text-muted-foreground">
        50 preguntas nuevas de las 7 partes: 25 de Listening (unos 12 minutos de audio continuo) y 25 de Reading con 19
        minutos. Al final verás tu precisión por parte y las dos áreas que más puntos te pueden dar.
      </p>
      <ul className="list-disc space-y-1.5 pl-5 text-[15px]">
        <li>Usa audífonos y busca un lugar tranquilo: el audio suena una sola vez.</li>
        <li>Si no sabes una respuesta, elige la que te parezca más probable y sigue.</li>
        <li>Estas preguntas no aparecen en los simulacros ni en los exámenes.</li>
      </ul>
      {done.length === 1 ? (
        <div className="space-y-3 rounded-lg border border-primary/40 bg-primary/5 p-4">
          <p className="font-semibold">Ya hiciste Listening. Te falta Reading: 25 preguntas en 19 minutos.</p>
          <Button
            size="lg"
            onClick={() => {
              setIndex(1);
              setStage("run");
            }}
          >
            <CirclePlay /> Hacer Reading
          </Button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">Si hoy tienes poco tiempo, haz Listening (unos 15 minutos) y deja Reading para otro día.</p>
          <Button size="lg" onClick={() => setStage("run")}>
            <CirclePlay /> Empezar el diagnóstico
          </Button>
        </>
      )}
    </div>
  );
}
