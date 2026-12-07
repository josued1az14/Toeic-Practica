"use client";

import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Headphones, BookOpenText, CirclePlay, Flame, ListChecks, Timer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { examConfigSchema, type ExamConfig } from "@/lib/schemas";
import { useProgress } from "@/lib/progress";
import type { Test } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FullExam {
  id: string;
  title: string;
  listening: Test;
  reading: Test;
}

interface Props {
  tests: Test[];
  fullExams: FullExam[];
  onStart: (config: ExamConfig) => void;
}

function SectionTitle({ section }: { section: Test["section"] }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
      {section === "listening" ? <Headphones className="size-4" /> : <BookOpenText className="size-4" />}
      {section === "listening" ? "Listening (Parts 1–4)" : "Reading (Parts 5–7)"}
    </p>
  );
}

function Explainer({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-muted/60 p-3 text-sm leading-relaxed">
      <p className="mb-1 flex items-center gap-2 font-semibold">
        {icon} {title}
      </p>
      <p className="text-muted-foreground">{children}</p>
    </div>
  );
}

function TestOption({ test: t, selected, step }: { test: Test; selected: boolean; step?: number }) {
  const { attempts } = useProgress();
  const count = t.sets.reduce((n, s) => n + s.questions.length, 0);
  const last = attempts.find((a) => a.testId === t.id);
  return (
    <Label
      htmlFor={t.id}
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-xl border p-4 font-normal transition-colors",
        selected && "border-primary bg-primary/5 ring-2 ring-primary/30"
      )}
    >
      <RadioGroupItem id={t.id} value={t.id} className="mt-1" />
      <span className="min-w-0 space-y-1">
        <span className="flex flex-wrap items-center gap-2 font-semibold">
          {step && <Badge variant="secondary">Paso {step}</Badge>}
          {t.variant === "challenge" && <Badge className="bg-orange-500 text-white hover:bg-orange-500">Difícil</Badge>}
          {step ? (t.section === "listening" ? "Listening" : "Reading") : t.title}
        </span>
        <span className="block text-sm leading-relaxed text-muted-foreground">{t.description}</span>
        <span className="block text-xs text-muted-foreground">
          {count} preguntas · {t.section === "reading" ? `${t.minutes} min` : `≈ ${t.minutes} min de audio`}
          {last && ` · Último: ${last.correct}/${last.total} (${last.estimated} pts)`}
        </span>
      </span>
    </Label>
  );
}

/** Formulario de configuración: React Hook Form + Zod (sin if/else para validar). */
export function ExamConfigForm({ tests, fullExams, onStart }: Props) {
  const form = useForm<ExamConfig>({
    resolver: zodResolver(examConfigSchema),
    defaultValues: { testId: "", mode: "examen", timer: true, voiceRate: "0.95" },
  });

  const testId = form.watch("testId");
  const selected = [...tests, ...fullExams.flatMap((f) => [f.listening, f.reading])].find((t) => t.id === testId);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onStart)} className="space-y-6">
        <FormField
          control={form.control}
          name="testId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">1. Elige el examen</FormLabel>
              <FormControl>
                <RadioGroup value={field.value} onValueChange={field.onChange}>
                  <Tabs defaultValue="simulacros" className="gap-3">
                    <TabsList className="grid h-auto w-full grid-cols-3">
                      <TabsTrigger value="simulacros" className="px-1 text-xs sm:text-sm">Simulacros</TabsTrigger>
                      <TabsTrigger value="completo" className="px-1 text-xs sm:text-sm">Completo 200</TabsTrigger>
                      <TabsTrigger value="desafio" className="px-1 text-xs sm:text-sm">Desafío 900</TabsTrigger>
                    </TabsList>

                    <TabsContent value="simulacros" className="space-y-5">
                      <Explainer icon={<ListChecks className="size-4" />} title="50 preguntas por sección">
                        La mitad del examen real, con las mismas partes y el mismo tipo de preguntas. Ideal para practicar
                        sin dedicar dos horas.
                      </Explainer>
                      {(["listening", "reading"] as const).map((section) => (
                        <div key={section} className="space-y-3">
                          <SectionTitle section={section} />
                          <div className="grid gap-3 sm:grid-cols-2">
                            {tests
                              .filter((t) => t.section === section && t.variant !== "challenge")
                              .map((t) => (
                                <TestOption key={t.id} test={t} selected={field.value === t.id} />
                              ))}
                          </div>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="completo" className="space-y-5">
                      <Explainer icon={<Timer className="size-4" />} title="Igual que el día del examen">
                        200 preguntas: <strong>Listening 1–100</strong> (unos 45 min, el audio suena una vez) y luego{" "}
                        <strong>Reading 101–200</strong> con <strong>75 minutos</strong> de cronómetro. Haz las dos partes y
                        verás tu <strong>puntaje total sobre 990</strong>.
                      </Explainer>
                      {fullExams.map((f) => (
                        <div key={f.id} className="space-y-3">
                          <p className="text-sm font-semibold">{f.title}</p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {[f.listening, f.reading].map((t, i) => (
                              <TestOption key={t.id} test={t} selected={field.value === t.id} step={i + 1} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="desafio" className="space-y-5">
                      <Explainer icon={<Flame className="size-4" />} title="Para quien busca 850 o más">
                        Preguntas del nivel más alto del TOEIC: respuestas indirectas, intención del hablante, gráficos en
                        Part 3 y 4, inversiones y condicionales en Part 5, sinónimos e inferencias en Part 7.
                      </Explainer>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {tests
                          .filter((t) => t.variant === "challenge")
                          .map((t) => (
                            <TestOption key={t.id} test={t} selected={field.value === t.id} />
                          ))}
                      </div>
                    </TabsContent>
                  </Tabs>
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
                    {selected.variant === "full"
                      ? "75 minutos, igual que el examen real."
                      : `${selected.minutes} minutos, proporcional a los 75 minutos del examen real.`}{" "}
                    Al llegar a cero se entrega solo.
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
