import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BookA, Dumbbell } from "lucide-react";

import { ListProgress } from "@/components/lists/list-progress";
import { LIST_CATEGORIES, wordLists } from "@/data/word-lists";

export const metadata: Metadata = { title: "Listas del curso · TOEIC Prep" };


export default function ListasPage() {
  const total = wordLists.reduce((n, l) => n + l.words.length, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-3">
        <Link href="/aprender/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Aprender
        </Link>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Listas del curso</h1>
        <p className="max-w-2xl text-muted-foreground">
          Las {wordLists.length} listas de tu profesor ({total} palabras), con significado, ejemplo y audio.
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
            <div className="divide-y rounded-xl border bg-card">
              {lists.map((l) => {
                const letters = [...new Set(l.words.map((w) => w.letter).filter(Boolean))];
                return (
                  <div key={l.slug} className="flex items-center gap-3 p-4">
                    <span className="grid h-11 min-w-11 shrink-0 place-items-center rounded-lg border-2 border-primary/25 px-1.5 font-display font-bold tracking-tight text-primary">
                      {letters.length ? letters.join("") : <BookA className="size-5" />}
                    </span>
                    <Link href={`/aprender/listas/${l.slug}/`} className="min-w-0 flex-1 hover:text-primary">
                      <span className="block font-semibold">{l.title}</span>
                      <span className="block text-sm text-muted-foreground">{l.words.length} palabras</span>
                      <ListProgress list={l} />
                    </Link>
                    <Link
                      href={`/practica/listas/${l.slug}/`}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-accent"
                    >
                      <Dumbbell className="size-4" /> Practicar
                    </Link>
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
