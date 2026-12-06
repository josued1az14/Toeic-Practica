import type { Metadata } from "next";

import { PracticeView } from "@/components/learn/practice-view";

export const metadata: Metadata = { title: "Práctica por parte · TOEIC Prep" };

export default function PracticaPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Práctica por parte</h1>
        <p className="text-muted-foreground">
          Ejercicios cortos para entrenar una parte específica del examen, con la explicación al instante. Son distintos a
          los de las lecciones y a los de los simulacros.
        </p>
      </div>
      <PracticeView />
    </div>
  );
}
