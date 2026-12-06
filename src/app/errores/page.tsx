import type { Metadata } from "next";

import { MistakesView } from "@/components/mistakes-view";

export const metadata: Metadata = { title: "Mis errores · TOEIC Prep" };

export default function ErroresPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Mis errores</h1>
        <p className="text-muted-foreground">
          Las preguntas que fallaste en los simulacros. Respóndelas otra vez y, cuando las domines, quítalas de la lista.
          Si vuelves a hacer el simulacro y la contestas bien, se quita sola.
        </p>
      </div>
      <MistakesView />
    </div>
  );
}
