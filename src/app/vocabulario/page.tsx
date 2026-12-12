import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

import { Flashcards } from "@/components/learn/flashcards";
import { vocabTopics } from "@/data/vocabulary";

export const metadata: Metadata = { title: "Vocabulario por tema · TOEIC Prep" };

export default function VocabularioPage() {
  const total = vocabTopics.reduce((n, t) => n + t.words.length, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-3">
        <Link href="/aprender/#vocabulario" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Aprender · Vocabulario
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Palabras de negocios por tema</h1>
        <p className="text-muted-foreground">
          {total} palabras de trabajo en {vocabTopics.length} temas, cada una con su tipo de palabra (clave para la Part 5), un
          ejemplo y pronunciación.
        </p>
      </div>
      <Link
        href="/practica/repaso/"
        className="flex items-center gap-3 rounded-2xl border border-success/40 bg-success/10 p-4 text-sm transition-colors hover:bg-success/15"
      >
        <RotateCcw className="size-5 shrink-0 text-success" />
        <span className="flex-1">
          <strong>¿Quieres memorizarlas?</strong> Usa el repaso diario en Practicar.
        </span>
        <ArrowRight className="size-4 shrink-0" />
      </Link>
      <Flashcards topics={vocabTopics} />
    </div>
  );
}
