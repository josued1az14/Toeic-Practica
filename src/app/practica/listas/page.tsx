import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen, Shuffle } from "lucide-react";

import { LIST_CATEGORIES, wordLists } from "@/data/word-lists";

export const metadata: Metadata = { title: "Practicar listas · TOEIC Prep" };

export default function PracticarListasPage() {
  const total = wordLists.reduce((n, l) => n + l.words.length, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-3">
        <Link href="/practica/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Practicar
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Practicar las listas del curso</h1>
        <p className="text-muted-foreground">
          Cuatro tipos de práctica para cada lista: significado, completar oraciones, dictado y sinónimos. Si todavía no la estudias,
          empieza en{" "}
          <Link href="/aprender/listas/" className="font-medium text-primary underline-offset-4 hover:underline">
            Aprender → Listas
          </Link>
          .
        </p>
      </div>

      <Link
        href="/practica/listas/todas/"
        className="flex items-center gap-4 rounded-2xl bg-primary p-4 text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
      >
        <Shuffle className="size-6 shrink-0" />
        <span className="flex-1">
          <span className="block font-semibold">Mezclar todas las listas</span>
          <span className="text-sm opacity-90">{total} palabras de los {wordLists.length} documentos, al azar.</span>
        </span>
        <ArrowRight className="size-5 shrink-0" />
      </Link>

      {LIST_CATEGORIES.map((cat) => (
        <section key={cat.id} className="space-y-2">
          <h2 className="font-semibold">{cat.title}</h2>
          <div className="divide-y rounded-2xl border bg-card">
            {wordLists
              .filter((l) => l.category === cat.id)
              .map((l) => (
                <div key={l.slug} className="flex items-center gap-3 p-3">
                  <Link href={`/practica/listas/${l.slug}/`} className="group flex min-w-0 flex-1 items-center gap-3">
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{l.title}</span>
                      <span className="text-xs text-muted-foreground">{l.words.length} palabras</span>
                    </span>
                    <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary group-hover:bg-primary/20">Practicar</span>
                  </Link>
                  <Link
                    href={`/aprender/listas/${l.slug}/`}
                    aria-label={`Estudiar ${l.title}`}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
                  >
                    <BookOpen className="size-4" />
                  </Link>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
