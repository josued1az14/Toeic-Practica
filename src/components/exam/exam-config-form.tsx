"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CirclePlay, Flame, Shuffle, TriangleAlert } from "lucide-react";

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

interface PickItem {
  label: string;
  name: string;
  ids: Partial<Record<string, string>>;
}

/**
 * Elegir examen en dos toques: qué sección y qué número. Reemplaza la lista larga de tarjetas.
 * Marca con ✓ los que ya hiciste.
 */
function Picker({
  hint,
  scopes,
  items,
  random,
  value,
  onChange,
  detail,
}: {
  hint: string;
  scopes: { v: string; t: string }[];
  items: PickItem[];
  random?: (scope: string) => string;
  value: string;
  onChange: (v: string) => void;
  detail: (scope: string) => string;
}) {
  const { attempts } = useProgress();
  const [scope, setScope] = useState(scopes[0].v);
  const isRandom = value.startsWith("random:");
  const selected = items.find((it) => it.ids[scope] === value);
  const doneIds = new Set(attempts.map((a) => a.testId));
  const isDone = (id?: string) => !!id && testsForSelection(id).every((t) => doneIds.has(t.id));
  const choose = (sc: string, it?: PickItem) => {
    const id = it ? it.ids[sc] : random?.(sc);
    if (id) onChange(id);
  };
  const last = selected ? attempts.find((a) => testsForSelection(value).some((t) => t.id === a.testId)) : undefined;
  const chip = (active: boolean) =>
    cn(
      "rounded-lg border py-2.5 text-sm font-semibold tabular-nums transition-colors hover:bg-accent",
      active && "border-primary bg-primary text-primary-foreground hover:bg-primary"
    );

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{hint}</p>
      <div className={cn("grid gap-2", scopes.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {scopes.map((sc) => (
          <button
            key={sc.v}
            type="button"
            aria-pressed={scope === sc.v}
            className={chip(scope === sc.v)}
            onClick={() => {
              setScope(sc.v);
              // Cambiar de sección conserva el número elegido
              if (selected) choose(sc.v, selected);
              else if (isRandom) choose(sc.v);
            }}
          >
            {sc.t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
        {items.map((it) => {
          const id = it.ids[scope];
          if (!id) return null;
          return (
            <button
              key={it.label}
              type="button"
              aria-pressed={value === id}
              aria-label={`${it.name}${isDone(id) ? ", ya lo hiciste" : ""}`}
              className={cn(chip(value === id), "relative")}
              onClick={() => choose(scope, it)}
            >
              {it.label}
              {isDone(id) && <span className="absolute top-0.5 right-1 text-[10px]">✓</span>}
            </button>
          );
        })}
        {random && (
          <button type="button" aria-pressed={isRandom} className={cn(chip(isRandom), "col-span-2 flex items-center justify-center gap-1.5")} onClick={() => choose(scope)}>
            <Shuffle className="size-4" /> Al azar
          </button>
        )}
      </div>
      {(selected || isRandom) && (
        <p className="text-sm">
          <strong>{isRandom ? "Examen al azar" : selected!.name}</strong> · {detail(scope)}
          {isRandom && <span className="text-muted-foreground"> · mezcla partes completas de los 10 exámenes</span>}
          {last && (
            <span className="block text-xs text-muted-foreground">
              Último intento: {last.correct}/{last.total} ({last.estimated} pts)
            </span>
          )}
        </p>
      )}
    </div>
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
  const testId = form.watch("testId");
  const mode = form.watch("mode");
  const picked = testsForSelection(testId);
  const exposure = picked.length ? exposureOf(picked, attempts) : 0;
  const hasListening = picked.some((t) => t.section === "listening");
  const hasReading = picked.some((t) => t.section === "reading");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onStart)} className="space-y-6">
        <FormField
          control={form.control}
          name="testId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Elige el examen</FormLabel>
              <FormControl>
                <RadioGroup value={field.value} onValueChange={field.onChange}>
                  <Tabs defaultValue="completo" className="gap-3">
                    <TabsList className="grid h-auto w-full grid-cols-3">
                      <TabsTrigger value="completo" className="px-1 text-xs sm:text-sm">Examen 200</TabsTrigger>
                      <TabsTrigger value="simulacros" className="px-1 text-xs sm:text-sm">Simulacros 50</TabsTrigger>
                      <TabsTrigger value="desafio" className="px-1 text-xs sm:text-sm">Desafío 900</TabsTrigger>
                    </TabsList>

                    <TabsContent value="completo">
                      <Picker
                        hint="Como el día del examen: Listening de corrido (≈ 45 min) y luego Reading (75 min)."
                        scopes={[
                          { v: "full", t: "Completo" },
                          { v: "listening", t: "Listening" },
                          { v: "reading", t: "Reading" },
                        ]}
                        items={fullExams
                          .filter((f) => f.independent)
                          .map((f, i) => ({
                            label: String(i + 1),
                            name: f.title,
                            ids: { full: `full:${f.id}`, listening: f.listening.id, reading: f.reading.id },
                          }))}
                        random={seed > 0 ? (scope) => `random:${seed}:${scope}` : undefined}
                        value={field.value}
                        onChange={field.onChange}
                        detail={(scope) => (scope === "full" ? "200 preguntas · 2 h" : scope === "listening" ? "100 preguntas · ≈ 45 min" : "100 preguntas · 75 min")}
                      />
                    </TabsContent>

                    <TabsContent value="simulacros">
                      <Picker
                        hint="50 preguntas de una sola sección. Elige Listening o Reading."
                        scopes={[
                          { v: "listening", t: "Listening" },
                          { v: "reading", t: "Reading" },
                        ]}
                        items={tests
                          .filter((t) => t.section === "listening" && t.variant !== "challenge")
                          .map((t, i) => {
                            const r = tests.filter((x) => x.section === "reading" && x.variant !== "challenge")[i];
                            return { label: String(i + 1), name: `Simulacro ${i + 1}`, ids: { listening: t.id, ...(r ? { reading: r.id } : {}) } };
                          })}
                        value={field.value}
                        onChange={field.onChange}
                        detail={(scope) => {
                          const t = tests.find((x) => x.id === field.value);
                          return t ? `${count(t)} preguntas · ${scope === "reading" ? `${t.minutes} min` : `≈ ${t.minutes} min de audio`}` : "";
                        }}
                      />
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
              <FormLabel className="text-base">Cómo lo quieres hacer</FormLabel>
              <FormControl>
                <RadioGroup value={field.value} onValueChange={field.onChange} className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      v: "examen",
                      t: "Simulacro estricto",
                      d: "Como el día del examen: sin pausas y con reloj. Cuenta para tu puntaje.",
                    },
                    {
                      v: "practica",
                      t: "Entrenamiento",
                      d: "Puedes pausar, repetir el audio y ver la explicación de cada pregunta.",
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

        <div className="space-y-2">
          {picked.length > 0 && (
            <p className="text-sm">
              Vas a hacer:{" "}
              <strong>
                {picked.map((t) => (t.section === "listening" ? "Listening" : "Reading")).join(" + ")}
              </strong>{" "}
              · {picked.reduce((n, t) => n + count(t), 0)} preguntas · {(() => {
                const m = picked.reduce((n, t) => n + t.minutes, 0);
                return m >= 90 ? `unas ${Math.round(m / 6) / 10} h`.replace(".", ",") : `unos ${m} min`;
              })()}
            </p>
          )}
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <CirclePlay /> Empezar
          </Button>
        </div>
      </form>
    </Form>
  );
}
