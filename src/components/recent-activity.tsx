"use client";

import Link from "next/link";
import { Headphones, BookOpenText } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pendingMistakeIds, useProgress } from "@/lib/progress";

export function RecentActivity() {
  const state = useProgress();
  const { attempts, exercises } = state;
  const pending = pendingMistakeIds(state).size;
  const exDone = Object.keys(exercises).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tu progreso</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-muted p-3">
            <p className="text-2xl font-bold tabular-nums">{attempts.length}</p>
            <p className="text-xs text-muted-foreground">simulacros</p>
          </div>
          <Link href="/errores/" className="rounded-lg bg-muted p-3 hover:bg-accent">
            <p className="text-2xl font-bold tabular-nums">{pending}</p>
            <p className="text-xs text-muted-foreground">errores por repasar</p>
          </Link>
          <div className="rounded-lg bg-muted p-3">
            <p className="text-2xl font-bold tabular-nums">{exDone}</p>
            <p className="text-xs text-muted-foreground">ejercicios hechos</p>
          </div>
        </div>
        {attempts.length > 0 && (
          <ul className="divide-y">
            {attempts.slice(0, 4).map((a) => {
              const Icon = a.section === "listening" ? Headphones : BookOpenText;
              return (
                <li key={a.id} className="flex items-center gap-3 py-2">
                  <Icon className="size-4 text-primary" />
                  <span className="flex-1 truncate">{a.testTitle}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {a.correct}/{a.total}
                  </span>
                  <span className="w-14 text-right font-semibold tabular-nums">{a.estimated}</span>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
