import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Dumbbell } from "lucide-react";

import { WordListStudy } from "@/components/lists/word-list-study";
import { Badge } from "@/components/ui/badge";
import { getWordList, wordLists } from "@/data/word-lists";

export const dynamicParams = false;

export function generateStaticParams() {
  return wordLists.map((l) => ({ slug: l.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const list = getWordList(slug);
  return { title: list ? `${list.title} · Listas del curso` : "Lista" };
}

export default async function ListaPage({ params }: Params) {
  const { slug } = await params;
  const list = getWordList(slug);
  if (!list) notFound();

  const idx = wordLists.findIndex((l) => l.slug === slug);
  const next = wordLists[idx + 1];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-3">
        <Link href="/aprender/listas/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Listas del curso
        </Link>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">Documento {list.number}</Badge>
          <Badge variant="outline">{list.words.length} palabras</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{list.title}</h1>
        <p className="max-w-2xl text-muted-foreground">{list.intro}</p>
        <Link
          href={`/practica/listas/${list.slug}/`}
          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-accent"
        >
          <Dumbbell className="size-4" /> Ir a practicar esta lista
        </Link>
      </div>

      <WordListStudy list={list} />

      {next && (
        <Link href={`/aprender/listas/${next.slug}/`} className="block rounded-2xl border p-4 text-sm hover:bg-accent">
          <span className="text-muted-foreground">Siguiente lista:</span> <strong>{next.title}</strong>
        </Link>
      )}
    </div>
  );
}
