"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Headphones, BookOpenText, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ExerciseList } from "@/components/learn/exercise-list";
import { practiceParts } from "@/data/practice";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

export function PracticeView() {
  const [part, setPart] = useState(practiceParts[0].part);
  const state = useProgress();
  const current = practiceParts.find((p) => p.part === part) ?? practiceParts[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {practiceParts.map((p) => {
          const Icon = p.part <= 4 ? Headphones : BookOpenText;
          const right = p.exercises.filter((e) => state.exercises[e.id]).length;
          return (
            <button
              key={p.part}
              onClick={() => setPart(p.part)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl border p-2 text-sm transition-colors hover:bg-accent",
                part === p.part && "border-primary bg-primary/5 font-semibold"
              )}
            >
              <Icon className="size-4 text-primary" />
              Part {p.part}
              <span className="text-xs font-normal text-muted-foreground tabular-nums">
                {right}/{p.exercises.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(current.banner)} alt={current.title} className="w-full rounded-2xl border" />
        <h2 className="text-2xl font-bold tracking-tight">{current.title}</h2>
        <p className="text-muted-foreground">{current.summary}</p>
        <div className="flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
          <div className="space-y-2">
            <p>{current.tip}</p>
            <Button asChild variant="link" className="h-auto p-0">
              <Link href={`/aprender/${current.lesson}/`}>
                Ver la lección completa <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <ExerciseList key={current.part} exercises={current.exercises} title={`${current.exercises.length} ejercicios`} />
    </div>
  );
}
