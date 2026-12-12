import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, BookOpen } from "lucide-react";

import { ListQuiz } from "@/components/lists/list-quiz";
import { getWordList, wordLists } from "@/data/word-lists";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "todas" }, ...wordLists.map((l) => ({ slug: l.slug }))];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const list = getWordList(slug);
  return { title: `Practicar ${list ? list.title : "todas las listas"} · TOEIC Prep` };
}

export default async function PracticarListaPage({ params }: Params) {
  const { slug } = await params;
  const list = slug === "todas" ? null : getWordList(slug);
  if (slug !== "todas" && !list) notFound();
  const title = list ? list.title : "Todas las listas";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-3">
        <Link href="/practica/listas/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Practicar listas
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Practicar: {title}</h1>
        {list && (
          <Link href={`/aprender/listas/${list.slug}/`} className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline">
            <BookOpen className="size-4" /> Estudiar la lista antes
          </Link>
        )}
      </div>
      <ListQuiz lists={list ? [list] : wordLists} title={title} />
    </div>
  );
}
