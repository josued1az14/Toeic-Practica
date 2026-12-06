"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CircleCheck, PartyPopper } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AudioPlayer } from "@/components/audio-player";
import { PassageView } from "@/components/passage-view";
import { QuestionBlock } from "@/components/exam/question-block";
import { Transcript } from "@/components/exam/transcript";
import { tests } from "@/data/tests";
import { findQuestion, PART_NAMES } from "@/lib/exam";
import { progress, useProgress, type Mistake } from "@/lib/progress";
import { asset } from "@/lib/asset";
import type { Choice } from "@/lib/types";

function MistakeCard({ mistake }: { mistake: Mistake }) {
  const found = useMemo(() => findQuestion(tests, mistake.questionId), [mistake.questionId]);
  const [chosen, setChosen] = useState<Choice | undefined>();
  if (!found) return null;
  const { page, question, number, test } = found;
  const done = chosen !== undefined;
  const right = chosen === question.answer;
  const isListeningShort = page.set.part === 1 || page.set.part === 2;

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="secondary">{test.title}</Badge>
          <Badge variant="outline">
            Part {page.set.part} · {PART_NAMES[page.set.part]}
          </Badge>
          <Badge variant="outline">{question.skill}</Badge>
        </div>

        {page.audio && (
          <div className="space-y-2">
            <AudioPlayer lines={page.audio} speakers={page.speakers} compact />
            {done && <Transcript lines={page.audio} speakers={page.speakers} />}
          </div>
        )}
        {page.set.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(page.set.image)} alt={page.set.imageAlt ?? ""} className="w-full max-w-sm rounded-lg border" />
        )}
        {page.set.passages?.map((p, i) => (
          <PassageView key={i} passage={p} blankNumbers={page.set.part === 6 ? page.numbers : undefined} />
        ))}

        <QuestionBlock
          part={page.set.part}
          question={question}
          number={number}
          selected={chosen}
          onSelect={setChosen}
          reveal={done}
          hideText={isListeningShort && !done}
        />

        {done && right && (
          <Button size="sm" onClick={() => progress.resolveMistake(question.id)}>
            <CircleCheck /> Ya la domino, quitar de la lista
          </Button>
        )}
        {done && !right && (
          <Button size="sm" variant="outline" onClick={() => setChosen(undefined)}>
            Intentar de nuevo
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function MistakesView() {
  const { mistakes } = useProgress();
  const [part, setPart] = useState<number | "all">("all");

  if (mistakes.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <PartyPopper className="size-10 text-primary" />
          <p className="font-semibold">No tienes errores pendientes.</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Cuando termines un simulacro, las preguntas que falles aparecerán aquí para que las repases.
          </p>
          <Button asChild>
            <Link href="/examen/">Hacer un simulacro</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const parts = [...new Set(mistakes.map((m) => m.part))].sort();
  const visible = mistakes.filter((m) => part === "all" || m.part === part);

  // Habilidades con más errores
  const bySkill = Object.entries(
    mistakes.reduce<Record<string, number>>((acc, m) => ({ ...acc, [m.skill]: (acc[m.skill] ?? 0) + 1 }), {})
  ).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card p-4 text-sm">
        <p className="mb-2 font-semibold">Lo que más fallas</p>
        <div className="flex flex-wrap gap-2">
          {bySkill.slice(0, 6).map(([skill, n]) => (
            <Badge key={skill} variant="destructive">
              {skill} · {n}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={part === "all" ? "default" : "outline"} onClick={() => setPart("all")}>
          Todas ({mistakes.length})
        </Button>
        {parts.map((p) => (
          <Button key={p} size="sm" variant={part === p ? "default" : "outline"} onClick={() => setPart(p)}>
            Part {p}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map((m) => (
          <MistakeCard key={m.questionId} mistake={m} />
        ))}
      </div>
    </div>
  );
}
