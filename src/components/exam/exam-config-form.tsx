"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BookOpenText, CirclePlay, Flame, Headphones, ListChecks, Shuffle, Timer, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import type { FullExam } from "@/data/tests";
import { exposureOf, testsForSelection } from "@/lib/exposure";
import { examConfigSchema, type ExamConfig } from "@/lib/schemas";
import { useProgress } from "@/lib/progress";
import type { Test } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  tests: Test[];
  fullExams: FullExam[];
  onStart: (config: ExamConfig) => void;
}

const count = (t: Test) => t.sets.reduce((n, s) => n + s.questions.length, 0);

function Explainer({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg bg-muted/60 p-3 text-sm leading-relaxed">
      <p className="mb-1 flex items-center gap-2 font-semibold">
        {icon} {title}
      </p>
      <p className="text-muted-foreground">{children}</p>
    </div>
  );
}

function Choice({ value, selected, title, detail, badge }: { value: string; selected: boolean; title: ReactNode; detail: ReactNode; badge?: ReactNode }) {
  const { attempts } = useProgress();
  const picked = testsForSelection(value);
  const last = picked.length === 1 ? attempts.find((a) => a.testId === picked[0].id) : undefined;
  return (
    <Label
      htmlFor={`t-${value}`}
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-lg border p-4 font-normal transition-colors",
        selected && "border-primary bg-primary/5 ring-2 ring-primary/30"
      )}
    >
      <RadioGroupItem id={`t-${value}`} value={value} className="mt-1" />
      <span className="min-w-0 space-y-1">
        <span className="flex flex-wrap items-center gap-2 font-semibold">
          {badge}
          {title}
        </span>
        <span className="block text-sm leading-relaxed text-muted-foreground">{detail}</span>
        {last && (
          <span className="block text-xs text-muted-foreground">
            Último intento: {last.correct}/{last.total} ({last.estimated} pts)
          </span>
        )}
      </span>
    </Label>
  );
}

function SectionTitle({ section }: { section: Test["section"] }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
      {section === "listening" ? <Headphones className="size-4" /> : <BookOpenText className="size-4" />}
      {section === "listening" ? "Listening (Parts 1–4)" : "Reading (Parts 5–7)"}
    </p>
  );
}

/** Formulario de configuración: React Hook Form + Zod. */
export function ExamConfigForm({ tests, fullExams, onStart }: Props) {
  const { attempts } = useProgress();
  const form = useForm<ExamConfig>({
    resolver: zodResolver(examConfigSchema),
    defaultValues: { testId: "", mode: "examen", timer: true, voiceRate: "0.95" },
  });

  // Semilla del examen aleatorio: se crea en el navegador (no en el HTML estático)
  const [seed, setSeed] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- valor aleatorio solo en el cliente
    setSeed(1 + Math.floor(Math.random() * 999_999));
  }, []);
  const reshuffle = () => {
    const next = 1 + Math.floor(Math.random() * 999_999);
    setSeed(next);
    const current = form.getValues("testId");
    if (current.startsWith("random:")) form.setValue("testId", current.replace(/^random:\d+:/, `random:${next}:`));
  };

  const testId = form.watch("testId");
  const mode = form.watch("mode");
  const picked = testsForSelection(testId);
  const exposure = picked.length ? exposureOf(picked, attempts) : 0;
  const hasListening = picked.some((t) => t.section === "listening");
  const hasReading = picked.some((t) => t.section === "reading");
  // El tiempo de Reading sale de la prueba elegida: 75 min en el examen completo, 38 en un simulacro de 50.
  const readingMinutes = picked.find((t) => t.section === "reading")?.minutes;
  const listeningMinutes = picked.find((t) => t.section === "listening")?.minutes;
  const readingText = readingMinutes ? `Reading con ${readingMinutes} min que no se detienen` : "Reading con el reloj de la prueba, que no se detiene";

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
                  <Tabs defaultValue="completo" className="gap-3">
                    <TabsList className="grid h-auto w-full grid-cols-3">
                      <TabsTrigger value="completo" className="px-1 text-xs sm:text-sm">Examen 200</TabsTrigger>
                      <TabsTrigger value="simulacros" className="px-1 text-xs sm:text-sm">Simulacros 50</TabsTrigger>
                      <TabsTrigger value="desafio" className="px-1 text-xs sm:text-sm">Desafío 900</TabsTrigger>
                    </TabsList>

                    <TabsContent value="completo" className="space-y-5">
                      <Explainer icon={<Timer className="size-4" />} title="Igual que el día del examen">
                        Listening 1–100 suena de corrido unos 45 minutos y pasa solo a Reading 101–200, con 75 minutos. Solo
                        así obtienes un total sobre 990 de un mismo intento.
                      </Explainer>
                      {seed > 0 && (
                        <div className="space-y-3 rounded-lg border border-dashed p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="flex items-center gap-2 text-sm font-semibold">
                              <Shuffle className="size-4" /> Examen aleatorio {String(seed).slice(-4)}
                            </p>
                            <Button type="button" size="sm" variant="ghost" onClick={reshuffle}>
                              <Shuffle /> Mezclar otro
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Toma conversaciones, charlas, fotos y textos completos de los exámenes 1 a 10, cada uno en su lugar
                            de siempre. Si ya hiciste esos exámenes, te avisa cuánto material ya viste.
                          </p>
                          <div className="grid gap-3 sm:grid-cols-3">
                            <Choice value={`random:${seed}:full`} selected={field.value === `random:${seed}:full`} title="Completo" detail="200 preguntas · 2 h" />
                            <Choice value={`random:${seed}:listening`} selected={field.value === `random:${seed}:listening`} title="Solo Listening" detail="100 preguntas · ≈ 45 min" />
                            <Choice value={`random:${seed}:reading`} selected={field.value === `random:${seed}:reading`} title="Solo Reading" detail="100 preguntas · 75 min" />
                          </div>
                        </div>
                      )}
                      {fullExams.map((f) => (
                        <div key={f.id} className="space-y-3">
                          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                            {f.title}
                            {f.independent ? (
                              <Badge variant="secondary">Material inédito</Badge>
                            ) : (
                              <Badge variant="outline">Repite preguntas de los simulacros 1–4</Badge>
                            )}
                          </p>
                          <div className="grid gap-3 sm:grid-cols-3">
                            <Choice
                              value={`full:${f.id}`}
                              selected={field.value === `full:${f.id}`}
                              title="Completo"
                              detail="200 preguntas · 2 h"
                            />
                            <Choice value={f.listening.id} selected={field.value === f.listening.id} title="Solo Listening" detail="100 preguntas · ≈ 45 min" />
                            <Choice value={f.reading.id} selected={field.value === f.reading.id} title="Solo Reading" detail="100 preguntas · 75 min" />
                          </div>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="simulacros" className="space-y-5">
                      <Explainer icon={<ListChecks className="size-4" />} title="50 preguntas por sección">
                        La mitad del examen real, con las mismas partes. Úsalos para practicar entre exámenes completos.
                      </Explainer>
                      {(["listening", "reading"] as const).map((section) => (
                        <div key={section} className="space-y-3">
                          <SectionTitle section={section} />
                          <div className="grid gap-3 sm:grid-cols-2">
                            {tests
                              .filter((t) => t.section === section && t.variant !== "challenge")
                              .map((t) => (
                                <Choice
                                  key={t.id}
                                  value={t.id}
                                  selected={field.value === t.id}
                                  title={t.title}
                                  detail={`${t.description} ${count(t)} preguntas · ${t.section === "reading" ? `${t.minutes} min` : `≈ ${t.minutes} min de audio`}.`}
                                />
                              ))}
                          </div>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="desafio" className="space-y-5">
                      <Explainer icon={<Flame className="size-4" />} title="Para quien busca 850 o más">
                        Respuestas indirectas, intención del hablante, gráficos en Part 3 y 4, inversiones y condicionales en Part
                        5, sinónimos e inferencias en Part 7.
                      </Explainer>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {tests
                          .filter((t) => t.variant === "challenge")
                          .map((t) => (
                            <Choice key={t.id} value={t.id} selected={field.value === t.id} title={t.title} detail={`${count(t)} preguntas · ${t.section === "reading" ? `${t.minutes} min` : `≈ ${t.minutes} min de audio`}.`} />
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

        {exposure > 0 && (
          <div role="status" className="flex gap-3 rounded-lg border border-highlight bg-highlight/15 p-4 text-sm leading-relaxed">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            <p>
              <strong>Ya viste el {Math.round(exposure * 100)} % de estas preguntas.</strong> Este intento se guardará como
              repetición: tu puntaje saldrá en el historial, pero no en la tendencia, porque recordar respuestas infla el
              resultado.
            </p>
          </div>
        )}

        <FormField
          control={form.control}
          name="mode"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">2. Modalidad</FormLabel>
              <FormControl>
                <RadioGroup value={field.value} onValueChange={field.onChange} className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      v: "examen",
                      t: "Simulacro estricto",
                      d: `Audio continuo sin pausas ni repeticiones, ${readingText}. Cuenta para tu puntaje.`,
                    },
                    {
                      v: "practica",
                      t: "Entrenamiento",
                      d: "Pausa y repite audios, cambia la velocidad, comprueba cada pregunta y lee la transcripción.",
                    },
                  ].map((o) => (
                    <Label
                      key={o.v}
                      htmlFor={`mode-${o.v}`}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border p-4 font-normal",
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

        {mode === "practica" && hasReading && (
          <FormField
            control={form.control}
            name="timer"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between gap-4 rounded-lg border p-4">
                <div className="space-y-1">
                  <FormLabel className="text-base">Cronómetro en Reading</FormLabel>
                  <FormDescription>Al llegar a cero se entrega solo.</FormDescription>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )}
          />
        )}

        {mode === "practica" && hasListening && (
          <FormField
            control={form.control}
            name="voiceRate"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base">Velocidad del audio</FormLabel>
                <FormControl>
                  <RadioGroup value={field.value} onValueChange={field.onChange} className="flex flex-wrap gap-3">
                    {[
                      { v: "0.85", t: "Más lenta" },
                      { v: "0.95", t: "Normal" },
                      { v: "1", t: "Rápida" },
                    ].map((o) => (
                      <Label key={o.v} htmlFor={`rate-${o.v}`} className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 font-normal">
                        <RadioGroupItem id={`rate-${o.v}`} value={o.v} /> {o.t}
                      </Label>
                    ))}
                  </RadioGroup>
                </FormControl>
              </FormItem>
            )}
          />
        )}

        {picked.length > 0 && (
          <div role="status" className="flex gap-3 rounded-lg border bg-card p-4 text-sm">
            <Timer className="mt-0.5 size-4 shrink-0 text-primary" />
            <p>
              <strong>Tiempo de esta prueba:</strong>{" "}
              {[
                hasListening && `Listening ≈ ${listeningMinutes ?? 45} min de audio`,
                hasReading && `Reading ${readingMinutes} min${mode === "practica" ? " si dejas el cronómetro encendido" : ""}`,
              ]
                .filter(Boolean)
                .join(" · ")}
              .
            </p>
          </div>
        )}

        {mode === "examen" && picked.length > 0 && (
          <p className="text-sm text-muted-foreground">
            En el simulacro estricto la velocidad es la normal y el reloj de Reading es obligatorio. Si recargas la página o se
            corta la conexión, podrás retomar el intento, pero quedará marcado como interrumpido.
          </p>
        )}

        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <CirclePlay /> Empezar
        </Button>
      </form>
    </Form>
  );
}
