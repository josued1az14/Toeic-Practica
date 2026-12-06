import type { Metadata } from "next";

import { VerbsView } from "@/components/verbs/verbs-view";

export const metadata: Metadata = { title: "Verbos · TOEIC Prep" };

export default function VerbosPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Verbos y familias de palabras</h1>
        <p className="max-w-2xl text-muted-foreground">
          Conjuga cualquier verbo en los 12 tiempos (4 presentes, 4 pasados y 4 futuros), en afirmativa, negativa y pregunta.
          Consulta las formas de los verbos más usados en el TOEIC y las familias de sustantivo, verbo, adjetivo y adverbio.
        </p>
      </div>
      <VerbsView />
    </div>
  );
}
