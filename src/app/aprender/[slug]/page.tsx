import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonBlocks } from "@/components/learn/lesson-blocks";
import { ExerciseList } from "@/components/learn/exercise-list";
import { SaveOffline } from "@/components/learn/save-offline";
import { getLesson, lessons } from "@/data/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return { title: lesson ? `${lesson.title} · TOEIC Prep` : "Lección" };
}

export default async function LessonPage({ params }: Params) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const sameCategory = lessons.filter((l) => l.category === lesson.category);
  const idx = sameCategory.findIndex((l) => l.slug === slug);
  const next = sameCategory[idx + 1];

  return (
    <div className="max-w-3xl space-y-8">
      <div className="space-y-3">
        <Link href="/aprender/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Aprender
        </Link>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary">{lesson.category === "estrategia" ? "Estrategia" : "Gramática"}</Badge>
          {lesson.parts?.map((p) => (
            <Badge key={p} variant="outline">
              Part {p}
            </Badge>
          ))}
        </div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">{lesson.title}</h1>
        <p className="text-muted-foreground">{lesson.summary}</p>
        <SaveOffline />
      </div>

      <LessonBlocks blocks={lesson.blocks} />

      <ExerciseList exercises={lesson.exercises} />

      {next && (
        <div className="flex justify-end border-t pt-6">
          <Button asChild variant="outline">
            <Link href={`/aprender/${next.slug}/`}>
              Siguiente: {next.title} <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
