import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { SevenDayPlan, type PlanDay } from "@/components/seven-day-plan";

export const metadata: Metadata = { title: "Plan de 7 días antes del examen · TOEIC Prep" };

const DAYS: PlanDay[] = [
  {
    title: "Listening completo",
    task: "Haz las 100 preguntas de Listening en modo examen, con el audio una sola vez. Después revisa en qué parte fallaste más.",
    links: [{ href: "/examen/", label: "Examen completo: Listening" }],
  },
  {
    title: "Vocabulario",
    task: "Repasa tus listas y las palabras de trabajo, viajes y negocios (schedule, invoice, deadline, contract…). Más o menos el 80 % de las preguntas usan este vocabulario.",
    links: [
      { href: "/practica/repaso/", label: "Repaso diario" },
      { href: "/practica/listas/", label: "Practicar listas" },
    ],
  },
  {
    title: "Gramática",
    task: "Los temas que más salen: present perfect vs. past simple, condicionales, modales (might, may, should, would) y voz pasiva. Lee la lección y haz sus ejercicios.",
    links: [
      { href: "/aprender/perfecto-vs-pasado/", label: "Perfect vs. past" },
      { href: "/aprender/condicionales/", label: "Condicionales" },
      { href: "/aprender/verbos-modales/", label: "Modales" },
      { href: "/aprender/voz-pasiva/", label: "Voz pasiva" },
    ],
  },
  {
    title: "Part 7 intensiva",
    task: "Practica muchos textos de lectura: primero las preguntas, luego busca la palabra clave. Incluye los de Meta 785 y 900+.",
    links: [
      { href: "/practica/?parte=7", label: "Practicar Part 7" },
      { href: "/aprender/part-7-lectura/", label: "Estrategia Part 7" },
    ],
  },
  {
    title: "Reading completo con cronómetro",
    task: "100 preguntas en 75 minutos. Part 5 y 6 rápido (unos 18 minutos), el resto para Part 7. Si una pregunta te atora, márcala y sigue.",
    links: [
      { href: "/examen/", label: "Examen completo: Reading" },
      { href: "/aprender/manejo-del-tiempo/", label: "Manejo del tiempo" },
    ],
  },
  {
    title: "Listening y Reading juntos",
    task: "El examen completo de 200 preguntas seguido, como el día real. Al final verás tu puntaje sobre 990.",
    links: [{ href: "/examen/", label: "Examen completo B" }],
  },
  {
    title: "Descanso y repaso ligero",
    task: "Nada de simulacros. Repasa tus errores y 10 minutos de vocabulario. Prepara tu identificación y duerme bien.",
    links: [
      { href: "/errores/", label: "Mis errores" },
      { href: "/practica/repaso/", label: "Repaso diario" },
    ],
  },
];

const TEST_DAY = [
  "Llega con tiempo y lleva tu identificación oficial.",
  "En Listening, lee las preguntas de Part 3 y 4 mientras el narrador da instrucciones.",
  "Si fallas una en Listening, olvídala y concéntrate en la siguiente.",
  "En Reading, no te atores: marca la difícil, sigue y regresa al final.",
  "No dejes ninguna vacía: no se resta por error.",
];

export default function Plan7DiasPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="space-y-3">
        <Link href="/aprender/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Aprender
        </Link>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Plan de 7 días antes del examen</h1>
        <p className="max-w-[62ch] text-lg leading-relaxed text-muted-foreground">
          La última semana no es para aprender temas nuevos: es para practicar con tiempo, repasar lo que más sale y llegar
          descansado. Marca cada día al terminarlo.
        </p>
      </div>

      <SevenDayPlan days={DAYS} />

      <section className="space-y-3">
        <h2 className="text-2xl font-bold">El día del examen</h2>
        <ul className="space-y-2 rounded-xl border bg-card p-4 text-[15px] sm:p-5">
          {TEST_DAY.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          ¿Tienes más tiempo? Sigue el{" "}
          <Link href="/aprender/plan-de-estudio/" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">
            plan de estudio de 4 semanas
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
