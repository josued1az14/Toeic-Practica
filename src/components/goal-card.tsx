"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Pencil, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { goalSchema, type GoalInput, type GoalOutput } from "@/lib/schemas";
import { progress, useProgress } from "@/lib/progress";

function daysUntil(date?: string) {
  if (!date) return null;
  const diff = new Date(date + "T00:00:00").getTime() - new Date().setHours(0, 0, 0, 0);
  return Math.round(diff / 86_400_000);
}

export function GoalCard() {
  const state = useProgress();
  const [editing, setEditing] = useState(false);
  const goal = state.goal;

  const form = useForm<GoalInput, unknown, GoalOutput>({
    resolver: zodResolver(goalSchema),
    values: { target: goal ? String(goal.target) : "", examDate: goal?.examDate ?? "" },
  });

  // Último estimado por sección
  const lastL = state.attempts.find((a) => a.section === "listening")?.estimated;
  const lastR = state.attempts.find((a) => a.section === "reading")?.estimated;
  const current = lastL !== undefined && lastR !== undefined ? lastL + lastR : null;
  const days = daysUntil(goal?.examDate);

  if (!goal || editing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="size-5 text-primary" /> Tu meta
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit((v) => {
                progress.setGoal({ target: v.target, examDate: v.examDate || undefined });
                setEditing(false);
              })}
              className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
            >
              <FormField
                control={form.control}
                name="target"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Puntaje meta (10–990)</FormLabel>
                    <FormControl>
                      <Input inputMode="numeric" placeholder="Ej. 785" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="examDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fecha del examen (opcional)</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Guardar</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <CardTitle className="flex items-center gap-2">
          <Target className="size-5 text-primary" /> Meta: {goal.target} puntos
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={() => setEditing(true)} aria-label="Editar meta">
          <Pencil />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {current !== null ? (
          <>
            <div className="flex justify-between">
              <span>Estimado actual (último Listening + Reading)</span>
              <span className="font-semibold tabular-nums">{current}</span>
            </div>
            <Progress value={Math.min(100, (current / goal.target) * 100)} />
            <p className="text-muted-foreground">
              {current >= goal.target ? "¡Ya alcanzas tu meta en los simulacros! Sigue practicando para mantenerla." : `Te faltan ${goal.target - current} puntos.`}
            </p>
          </>
        ) : (
          <p className="text-muted-foreground">Haz un simulacro de Listening y uno de Reading para ver tu estimado.</p>
        )}
        {days !== null && (
          <p className="flex items-center gap-2">
            <CalendarDays className="size-4" />
            {days > 0 ? `Faltan ${days} días para tu examen.` : days === 0 ? "¡Tu examen es hoy! Mucho éxito." : "La fecha del examen ya pasó."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
