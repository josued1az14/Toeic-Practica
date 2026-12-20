"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpenText, History, Trash2 } from "lucide-react";

import { ExamConfigForm } from "@/components/exam/exam-config-form";
import { ExamResults } from "@/components/exam/exam-results";
import { ExamRunner, type RunnerState } from "@/components/exam/exam-runner";
import { Button } from "@/components/ui/button";
import { fullExams, getTest, tests } from "@/data/tests";
import { examSession, newSessionId, type SavedSession, type SectionDone } from "@/lib/exam-session";
import { exposureOf, testsForSelection } from "@/lib/exposure";
import { progress } from "@/lib/progress";
import type { ExamConfig } from "@/lib/schemas";

/** Desde este porcentaje de preguntas ya vistas, el intento cuenta como repetición (EX-03). */
const REPEAT_THRESHOLD = 0.2;
const TRANSITION_SECONDS = 10;

type Stage = "config" | "run" | "between" | "results";

export default function ExamenPage() {
  const [stage, setStage] = useState<Stage>("config");
  const [session, setSession] = useState<SavedSession | null>(null);
  const [pending, setPending] = useState<SavedSession | null>(null);
  const [countdown, setCountdown] = useState(TRANSITION_SECONDS);
  const live = useRef<SavedSession | null>(null);

  // Intento sin terminar en este navegador: se ofrece retomarlo
  useEffect(() => {
    const saved = examSession.load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única del almacenamiento local
    if (saved) setPending(saved);
  }, []);

  const begin = (s: SavedSession) => {
    live.current = s;
    examSession.save(s);
    setSession(s);
    setStage("run");
    window.scrollTo({ top: 0 });
  };

  const start = (config: ExamConfig) => {
    const picked = testsForSelection(config.testId);
    if (!picked.length) return;
    examSession.clear();
    setPending(null);
    begin({
      id: newSessionId(),
      testIds: picked.map((t) => t.id),
      sectionIndex: 0,
      mode: config.mode,
      timer: config.mode === "examen" ? true : config.timer,
      voiceRate: config.mode === "examen" ? "0.95" : config.voiceRate,
      exposure: exposureOf(picked, progress.get().attempts),
      done: [],
      answers: {},
      index: 0,
      pageSeconds: {},
      startedAt: Date.now(),
    });
  };

  const resume = () => {
    if (!pending) return;
    const s = { ...pending, interrupted: true };
    setPending(null);
    begin(s);
  };

  const discard = () => {
    examSession.clear();
    setPending(null);
  };

  const onProgress = useCallback((state: RunnerState) => {
    const s = live.current;
    if (!s || s.submitted) return;
    const next = { ...s, answers: state.answers, index: state.index, deadline: state.deadline, pageSeconds: state.pageSeconds };
    live.current = next;
    examSession.save(next);
  }, []);

  const onFinish = useCallback((done: SectionDone) => {
    const s = live.current;
    // Evita entregas dobles (doble clic, fin de tiempo y botón a la vez)
    if (!s || s.submitted || s.done.some((d) => d.testId === done.testId)) return;
    const allDone = [...s.done, done];
    if (allDone.length < s.testIds.length) {
      const next: SavedSession = {
        ...s,
        done: allDone,
        sectionIndex: s.sectionIndex + 1,
        answers: {},
        index: 0,
        deadline: undefined,
        pageSeconds: {},
      };
      live.current = next;
      examSession.save(next);
      setSession(next);
      setCountdown(TRANSITION_SECONDS);
      setStage("between");
      window.scrollTo({ top: 0 });
      return;
    }
    const final = { ...s, done: allDone, submitted: true };
    live.current = final;
    examSession.clear();
    setSession(final);
    setStage("results");
    window.scrollTo({ top: 0 });
  }, []);

  // Salir no borra el intento: queda guardado y se puede retomar (marcado como interrumpido)
  const exit = useCallback(() => {
    live.current = null;
    setSession(null);
    setStage("config");
    setPending(examSession.load());
  }, []);

  // Transición Listening → Reading: en el simulacro estricto empieza sola
  useEffect(() => {
    if (stage !== "between" || session?.mode !== "examen") return;
    if (countdown <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- fin de la cuenta regresiva
      setStage("run");
      return;
    }
    const id = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [stage, countdown, session?.mode]);

  if (session && stage === "run") {
    const test = getTest(session.testIds[session.sectionIndex]);
    if (test) {
      return (
        <ExamRunner
          key={`${session.id}-${session.sectionIndex}`}
          test={test}
          mode={session.mode}
          timer={session.timer}
          voiceRate={Number(session.voiceRate)}
          initial={{ answers: session.answers, index: session.index, deadline: session.deadline, pageSeconds: session.pageSeconds }}
          interrupted={session.interrupted}
          onProgress={onProgress}
          onFinish={onFinish}
          onExit={exit}
        />
      );
    }
  }

  if (session && stage === "between") {
    const next = getTest(session.testIds[session.sectionIndex]);
    return (
      <div className="mx-auto max-w-xl space-y-5 py-10 text-center">
        <BookOpenText className="mx-auto size-10 text-primary" />
        <h1 className="text-3xl font-extrabold">Terminó Listening</h1>
        <p className="text-muted-foreground">
          Sigue {next?.title ?? "Reading"}: 100 preguntas y {next?.minutes ?? 75} minutos. El reloj empieza cuando se abra la
          primera pregunta.
        </p>
        {session.mode === "examen" && (
          <p className="font-display text-5xl font-bold tabular-nums" aria-live="polite">
            {countdown}
          </p>
        )}
        <Button size="lg" onClick={() => setStage("run")}>
          Empezar Reading ahora
        </Button>
      </div>
    );
  }

  if (session && stage === "results") {
    const sections = session.done.flatMap((done) => {
      const test = getTest(done.testId);
      return test ? [{ test, done }] : [];
    });
    return (
      <ExamResults
        sections={sections}
        mode={session.mode}
        sessionId={session.id}
        repeat={session.exposure >= REPEAT_THRESHOLD}
        interrupted={session.interrupted}
        onExit={exit}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Simulacros</h1>
        <p className="max-w-2xl text-muted-foreground">
          Preguntas nuevas, distintas a las de Aprender. Al terminar verás tu puntaje por sección, aciertos, errores, omitidas
          y tiempo por parte, y a qué lección ir con cada error.
        </p>
      </div>

      {pending && (
        <div className="flex flex-col gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <History className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-semibold">Tienes un intento sin terminar</p>
              <p className="text-sm text-muted-foreground">
                {pending.testIds.map((id) => getTest(id)?.title ?? id).join(" + ")} · {Object.keys(pending.answers).length}{" "}
                respuestas guardadas. Si lo retomas, quedará marcado como interrumpido.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={resume}>Retomar</Button>
            <Button variant="outline" onClick={discard}>
              <Trash2 /> Descartar
            </Button>
          </div>
        </div>
      )}

      <ExamConfigForm tests={tests} fullExams={fullExams} onStart={start} />
      <p className="text-sm text-muted-foreground">
        ¿Quieres preguntas oficiales? ETS publica un examen de muestra gratuito en su{" "}
        <a
          className="underline"
          href="https://www.ets.org/toeic/test-takers/listening-reading/prepare/sample-test.html"
          target="_blank"
          rel="noreferrer"
        >
          página de preparación
        </a>
        . Hazlo para comparar tu nivel.
      </p>
    </div>
  );
}
