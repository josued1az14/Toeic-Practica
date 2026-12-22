import type { Metadata } from "next";

import { MistakesView } from "@/components/mistakes-view";

export const metadata: Metadata = { title: "Mis errores · TOEIC Prep" };

export default function ErroresPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Mis errores</h1>
        <p className="text-muted-foreground">
          Todo lo que fallaste en un solo lugar: simulacros, diagnóstico, práctica por parte, lecciones y laboratorio. Respóndelo
          aquí mismo, lee por qué cada opción es correcta o no, abre la regla y prueba un ejercicio parecido. Cuando aciertes, se
          quita de la lista.
        </p>
      </div>
      <MistakesView />
    </div>
  );
}
