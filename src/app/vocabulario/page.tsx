import type { Metadata } from "next";

import { Flashcards } from "@/components/learn/flashcards";
import { vocabTopics } from "@/data/vocabulary";

export const metadata: Metadata = { title: "Vocabulario · TOEIC Prep" };

export default function VocabularioPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Vocabulario TOEIC</h1>
        <p className="text-muted-foreground">
          Toca la tarjeta para ver el significado y el ícono de bocina para escuchar la pronunciación. Fíjate en el tipo
          de palabra: en la Part 5 es lo que más te preguntan.
        </p>
      </div>
      <Flashcards topics={vocabTopics} />
    </div>
  );
}
