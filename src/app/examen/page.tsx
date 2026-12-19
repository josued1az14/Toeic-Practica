"use client";

import { useState } from "react";

import { ExamConfigForm } from "@/components/exam/exam-config-form";
import { ExamRunner } from "@/components/exam/exam-runner";
import { allTests, fullExams, tests } from "@/data/tests";
import type { ExamConfig } from "@/lib/schemas";

export default function ExamenPage() {
  const [config, setConfig] = useState<ExamConfig | null>(null);
  const test = config ? allTests.find((t) => t.id === config.testId) : undefined;

  if (config && test) {
    return <ExamRunner key={`${test.id}-${config.mode}`} test={test} config={config} onExit={() => setConfig(null)} />;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Simulacros</h1>
        <p className="max-w-2xl text-muted-foreground">
          Preguntas nuevas, distintas a las de Aprender. Al terminar verás tu puntaje estimado, qué partes te costaron
          más y la explicación de cada pregunta. Empieza por un simulacro corto, pasa al examen completo de 200 preguntas y,
          cuando pases de 800, prueba el Desafío 900.
        </p>
      </div>
      <ExamConfigForm tests={tests} fullExams={fullExams} onStart={setConfig} />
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
