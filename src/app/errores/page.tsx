import type { Metadata } from "next";

import { MistakesView } from "@/components/mistakes-view";

export const metadata: Metadata = { title: "Mis errores · TOEIC Prep" };

export default function ErroresPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Mis errores</h1>
        <p className="text-muted-foreground">Lo que fallaste en cualquier sección. Respóndelo de nuevo: cuando aciertes, se quita.</p>
      </div>
      <MistakesView />
    </div>
  );
}
