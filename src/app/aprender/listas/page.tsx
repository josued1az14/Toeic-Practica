import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookA, Dumbbell } from "lucide-react";

import { ListProgress } from "@/components/lists/list-progress";
import { LIST_CATEGORIES, wordLists } from "@/data/word-lists";

export const metadata: Metadata = { title: "Listas del curso · TOEIC Prep" };


export default function ListasPage() {
  const total = wordLists.reduce((n, l) => n + l.words.length, 0);
  return (
    <div className="max-w-4xl space-y-8">
      <div className="space-y-3">
        <Link href="/aprender/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Aprender
        </Link>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Listas del curso</h1>
        <p className="max-w-2xl text-muted-foreground">
          Las {wordLists.length} listas de tu profesor ({total} palabras), cada una con su significado en español, una oración de
          ejemplo, sinónimo, antónimo y audio. Aquí <strong>estudias</strong>; cuando quieras medirte, ve a{" "}
          <Link href="/practica/listas/" className="font-medium text-primary underline-offset-4 hover:underline">
            Practicar → Listas
          </Link>
          .
        </p>
      </div>

      {LIST_CATEGORIES.map((cat) => {
        const lists = wordLists.filter((l) => l.category === cat.id);
        if (!lists.length) return null;
        return (
          <section key={cat.id} className="space-y-3">
            <div>
              <h2 className="text-xl font-semibold">{cat.title}</h2>
              <p className="text-sm text-muted-foreground">{cat.description}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {lists.map((l) => {
                const letters = [...new Set(l.words.map((w) => w.letter).filter(Boolean))];
                return (
                  <div key={l.slug} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
                    <Link href={`/aprender/listas/${l.slug}/`} className="group flex items-start gap-3">
                      <span className="grid h-12 min-w-12 shrink-0 place-items-center rounded-lg border-2 border-primary/25 px-2 font-display text-lg font-bold tracking-tight text-primary">
                        {letters.length ? letters.join("") : <BookA className="size-6" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2 font-semibold">
                          {l.title}
                          <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          Documento {l.number} · {l.words.length} palabras
                        </span>
                        <span className="mt-1 line-clamp-2 block text-sm text-muted-foreground">{l.intro}</span>
                      </span>
                    </Link>
                    <ListProgress list={l} />
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/aprender/listas/${l.slug}/`}
                        className="rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground hover:bg-primary/90"
                      >
                        Estudiar
                      </Link>
                      <Link
                        href={`/practica/listas/${l.slug}/`}
                        className="flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-accent"
                      >
                        <Dumbbell className="size-4" /> Practicar
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
