"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Headphones, BookOpenText, CirclePlay } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { examConfigSchema, type ExamConfig } from "@/lib/schemas";
import { useProgress } from "@/lib/progress";
import type { Test } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  tests: Test[];
  onStart: (config: ExamConfig) => void;
}

/** Formulario de configuración: React Hook Form + Zod (sin if/else para validar). */
export function ExamConfigForm({ tests, onStart }: Props) {
  const form = useForm<ExamConfig>({
    resolver: zodResolver(examConfigSchema),
    defaultValues: { testId: "", mode: "examen", timer: true, voiceRate: "0.95" },
  });

  const selected = tests.find((t) => t.id === form.watch("testId"));
  const { attempts } = useProgress();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onStart)} className="space-y-6">
        <FormField
          control={form.control}
          name="testId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">1. Elige el simulacro</FormLabel>
              <FormControl>
                <RadioGroup value={field.value} onValueChange={field.onChange} className="gap-6">
                  {(["listening", "reading"] as const).map((section) => (
                    <div key={section} className="space-y-3">
                      <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                        {section === "listening" ? <Headphones className="size-4" /> : <BookOpenText className="size-4" />}
                        {section === "listening" ? "Listening (Parts 1–4)" : "Reading (Parts 5–7)"}
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {tests
                          .filter((t) => t.section === section)
                          .map((t) => {
                            const count = t.sets.reduce((n, s) => n + s.questions.length, 0);
                            const last = attempts.find((a) => a.testId === t.id);
                            return (
                              <Label
                                key={t.id}
                                htmlFor={t.id}
                                className={cn(
                                  "flex cursor-pointer items-start gap-3 rounded-xl border p-4 font-normal",
                                  field.value === t.id && "border-primary bg-primary/5 ring-2 ring-primary/30"
                                )}
                              >
                                <RadioGroupItem id={t.id} value={t.id} className="mt-1" />
                                <span className="min-w-0 space-y-1">
                                  <span className="block font-semibold">{t.title}</span>
                                  <span className="block text-sm leading-relaxed text-muted-foreground">{t.description}</span>
                                  <span className="block text-xs text-muted-foreground">
                                    {count} preguntas · {t.section === "reading" ? `${t.minutes} min` : `≈ ${t.minutes} min de audio`}
                                    {last && ` · Último: ${last.correct}/${last.total}`}
                                  </span>
                                </span>
                              </Label>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mode"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">2. Modo</FormLabel>
              <FormControl>
                <RadioGroup value={field.value} onValueChange={field.onChange} className="grid gap-3 sm:grid-cols-2">
                  {[
                    { v: "examen", t: "Modo examen", d: "Como el real: audio una sola vez, sin respuestas hasta el final." },
                    { v: "practica", t: "Modo práctica", d: "Repite audios, comprueba cada pregunta y ve la explicación al momento." },
                  ].map((o) => (
                    <Label
                      key={o.v}
                      htmlFor={`mode-${o.v}`}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border p-4 font-normal",
                        field.value === o.v && "border-primary bg-primary/5"
                      )}
                    >
                      <RadioGroupItem id={`mode-${o.v}`} value={o.v} className="mt-0.5" />
                      <span>
                        <span className="block font-semibold">{o.t}</span>
                        <span className="text-sm text-muted-foreground">{o.d}</span>
                      </span>
                    </Label>
                  ))}
                </RadioGroup>
              </FormControl>
            </FormItem>
          )}
        />

        {selected?.section === "reading" && (
          <FormField
            control={form.control}
            name="timer"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-xl border p-4">
                <div className="space-y-1">
                  <FormLabel className="text-base">Cronómetro</FormLabel>
                  <FormDescription>
                    {selected.minutes} minutos, proporcional a los 75 minutos del examen real. Al llegar a cero se entrega solo.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )}
          />
        )}

        {selected?.section === "listening" && (
          <FormField
            control={form.control}
            name="voiceRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base">Velocidad de la voz</FormLabel>
                <FormControl>
                  <RadioGroup value={field.value} onValueChange={field.onChange} className="flex flex-wrap gap-3">
                    {[
                      { v: "0.85", t: "Más lenta" },
                      { v: "0.95", t: "Normal (recomendada)" },
                      { v: "1", t: "Rápida" },
                    ].map((o) => (
                      <Label key={o.v} htmlFor={`rate-${o.v}`} className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 font-normal">
                        <RadioGroupItem id={`rate-${o.v}`} value={o.v} /> {o.t}
                      </Label>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormDescription>Usa audífonos. La voz depende de tu navegador: Chrome y Edge tienen las más naturales.</FormDescription>
              </FormItem>
            )}
          />
        )}

        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <CirclePlay /> Empezar
        </Button>
      </form>
    </Form>
  );
}
