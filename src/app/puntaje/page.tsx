import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreEstimator } from "@/components/score-estimator";
import { CEFR_MINIMUMS, levels } from "@/lib/scoring";
import { asset } from "@/lib/asset";

export const metadata: Metadata = { title: "Puntaje · TOEIC Prep" };

export default function PuntajePage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">¿Cómo se califica el TOEIC?</h1>
        <p className="text-muted-foreground">
          Entender el puntaje te ayuda a decidir dónde invertir tu tiempo de estudio.
        </p>
      </div>

      <section className="space-y-3 leading-relaxed">
        <h2 className="text-xl font-semibold">Lo básico</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Cada sección (Listening y Reading) se califica de <strong>5 a 495</strong>. El total va de{" "}
            <strong>10 a 990</strong>, siempre en múltiplos de 5.
          </li>
          <li>
            <strong>No se restan puntos por respuestas incorrectas.</strong> Una respuesta en blanco y una incorrecta
            valen lo mismo: cero. Por eso nunca dejes preguntas vacías.
          </li>
          <li>
            Tus aciertos (puntaje bruto) se convierten a la escala con una tabla que ETS ajusta para cada versión del
            examen, así que la misma cantidad de aciertos puede dar unos puntos más o menos según el examen.
          </li>
          <li>
            No hay "aprobado" o "reprobado": cada empresa o universidad decide qué puntaje pide. Muchas piden entre 600 y
            800.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Rangos de referencia</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/score-scale.svg")} alt="Escala del puntaje del TOEIC de 10 a 990 con los niveles A1 a C1" className="w-full rounded-xl border bg-white" />
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-3 py-2 text-left">Total</th>
                <th className="px-3 py-2 text-left">Nivel</th>
                <th className="px-3 py-2 text-left">MCER</th>
                <th className="px-3 py-2 text-left">Qué significa</th>
              </tr>
            </thead>
            <tbody>
              {levels.map((l, i) => (
                <tr key={l.name} className="border-t">
                  <td className="px-3 py-2 font-medium tabular-nums">
                    {l.min}–{i === 0 ? 990 : levels[i - 1].min - 5}
                  </td>
                  <td className="px-3 py-2">{l.name}</td>
                  <td className="px-3 py-2">{l.cefr}</td>
                  <td className="px-3 py-2 text-muted-foreground">{l.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          El total es solo una orientación: la suma de los mínimos de cada habilidad. El nivel MCER se da por habilidad.
        </p>
        <h3 className="pt-2 text-lg font-semibold">Nivel MCER por habilidad (mínimos de ETS)</h3>
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[360px] text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-3 py-2 text-left">Nivel</th>
                <th className="px-3 py-2 text-left">Listening desde</th>
                <th className="px-3 py-2 text-left">Reading desde</th>
                <th className="px-3 py-2 text-left">Suma de mínimos</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {CEFR_MINIMUMS.listening.map(([code, l], i) => {
                const r = CEFR_MINIMUMS.reading[i][1];
                return (
                  <tr key={code} className="border-t">
                    <td className="px-3 py-2 font-semibold">{code}</td>
                    <td className="px-3 py-2">{l}</td>
                    <td className="px-3 py-2">{r}</td>
                    <td className="px-3 py-2">{l + r}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          Ejemplo: 450 en Listening (B2) y 335 en Reading (B1) suman 785, pero tu nivel por habilidad es B2 y B1. Con menos de
          60 en una habilidad, queda por debajo del umbral A1.
        </p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Calculadora de puntaje estimado</CardTitle>
          <CardDescription>
            Escribe cuántas respuestas correctas tuviste de 100 en cada sección. Es una aproximación, no la tabla oficial.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScoreEstimator />
        </CardContent>
      </Card>

      <section className="space-y-3 leading-relaxed">
        <h2 className="text-xl font-semibold">¿Cómo subir puntos más rápido?</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Part 5 primero:</strong> la gramática de la Part 5 es lo que más rápido se mejora, y además te deja
            más tiempo para la Part 7.
          </li>
          <li>
            <strong>Part 2 en Listening:</strong> son 25 preguntas cortas. Aprender a descartar trampas (palabras
            repetidas, Yes/No ante WH) sube puntos en pocas semanas.
          </li>
          <li>
            <strong>Repasa tus errores por habilidad:</strong> la página Errores te dice qué tipo de pregunta fallas más.
            Ve a la lección de ese tema.
          </li>
          <li>
            <strong>Un simulacro con tiempo por semana:</strong> la velocidad de lectura se entrena.
          </li>
        </ol>
      </section>
    </div>
  );
}
