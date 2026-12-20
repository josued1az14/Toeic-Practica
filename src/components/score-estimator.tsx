"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { scoreEstimatorSchema, type ScoreEstimatorInput, type ScoreEstimatorOutput } from "@/lib/schemas";
import { cefrForSection, estimateSectionScore, levelFor, SCORING_VERSION } from "@/lib/scoring";

export function ScoreEstimator() {
  const [result, setResult] = useState<{ l: number; r: number } | null>(null);
  const form = useForm<ScoreEstimatorInput, unknown, ScoreEstimatorOutput>({
    resolver: zodResolver(scoreEstimatorSchema),
    defaultValues: { listening: "", reading: "" },
  });

  function onSubmit(v: ScoreEstimatorOutput) {
    setResult({ l: estimateSectionScore("listening", v.listening), r: estimateSectionScore("reading", v.reading) });
  }

  const total = result ? result.l + result.r : 0;
  const level = result ? levelFor(total) : null;

  return (
    <div className="space-y-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
          {(["listening", "reading"] as const).map((name) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{name === "listening" ? "Aciertos en Listening" : "Aciertos en Reading"}</FormLabel>
                  <FormControl>
                    <Input inputMode="numeric" placeholder="0–100" {...field} />
                  </FormControl>
                  <FormDescription>De 100 preguntas</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button type="submit" className="sm:mt-[22px]">
            <Calculator /> Calcular
          </Button>
        </form>
      </Form>

      {result && level && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border p-4">
            <p className="text-sm text-muted-foreground">Listening</p>
            <p className="text-2xl font-bold tabular-nums">{result.l}</p>
            <p className="text-xs">MCER: {cefrForSection("listening", result.l).label}</p>
          </div>
          <div className="rounded-xl border p-4">
            <p className="text-sm text-muted-foreground">Reading</p>
            <p className="text-2xl font-bold tabular-nums">{result.r}</p>
            <p className="text-xs">MCER: {cefrForSection("reading", result.r).label}</p>
          </div>
          <div className="rounded-xl border border-primary bg-primary/5 p-4">
            <p className="text-sm text-muted-foreground">Total estimado</p>
            <p className="text-2xl font-bold text-primary tabular-nums">{total}</p>
            <p className="text-xs">Referencia orientativa: {level.name}</p>
          </div>
          <p className="text-xs text-muted-foreground sm:col-span-3">
            Estimación no oficial, método {SCORING_VERSION}. ETS equipara cada versión del examen y no publica una tabla única.
          </p>
        </div>
      )}
    </div>
  );
}
