import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { VocabReview } from "@/components/learn/vocab-review";
import { reviewTopics } from "@/data/review-topics";

export const metadata: Metadata = { title: "Repaso diario · TOEIC Prep" };

export default function RepasoPage() {
  const total = reviewTopics.reduce((n, t) => n + t.words.length, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-3">
        <Link href="/practica/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Practicar
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Repaso diario</h1>
        <p className="text-muted-foreground">
          {total} palabras (temas de negocios y listas del curso) con repaso espaciado. Diez minutos al día y la app decide qué
          te toca repasar.
        </p>
      </div>
      <VocabReview topics={reviewTopics} />
    </div>
  );
}
