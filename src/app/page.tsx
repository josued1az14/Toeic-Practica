import Link from "next/link";
import { ArrowRight, BookOpen, Dumbbell, GraduationCap, Layers, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GoalCard } from "@/components/goal-card";
import { RecentActivity } from "@/components/recent-activity";
import { asset } from "@/lib/asset";

const sections = [
  {
    href: "/aprender/",
    icon: GraduationCap,
    title: "1. Aprender",
    text: "La teoría: estrategias para cada parte, gramática con los 12 tiempos, y vocabulario (listas del curso y palabras de negocios).",
  },
  {
    href: "/practica/",
    icon: Dumbbell,
    title: "2. Practicar",
    text: "Ejercicios por parte y puntaje meta, repaso diario de vocabulario y práctica de las listas del curso.",
  },
  {
    href: "/examen/",
    icon: BookOpen,
    title: "3. Simulacros",
    text: "Simulacros de 50 preguntas, examen completo de 200 con tiempo real y el Desafío 900.",
  },
  {
    href: "/aprender/listas/",
    icon: Layers,
    title: "Listas del curso",
    text: "Los verbos, sustantivos, adjetivos y sufijos de tu profesor, con audio, ejemplos, sinónimos y grabadora.",
  },
  {
    href: "/puntaje/",
    icon: Target,
    title: "Puntaje",
    text: "Cómo se califica el TOEIC, qué significa cada rango y calculadora de puntaje estimado.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
        <p className="text-sm font-semibold text-primary">TOEIC® Listening & Reading</p>
        <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Aprende cómo funciona el examen, no solo memorices respuestas.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Primero entiende cada parte y practica con ejercicios guiados. Después mide tu nivel con simulacros que se
          sienten como el real. Todo con explicaciones en español.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="lg">
            <Link href="/aprender/">
              Empezar a aprender <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/examen/">Hacer un simulacro</Link>
          </Button>
        </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/hero.svg")} alt="Estudiante con audífonos practicando para el TOEIC" className="w-full rounded-2xl" />
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <GoalCard />
        <RecentActivity />
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ href, icon: Icon, title, text }) => (
          <Link key={href} href={href} className="group">
            <Card className="h-full transition-colors group-hover:border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="size-5 text-primary" /> {title}
                </CardTitle>
                <CardDescription className="leading-relaxed">{text}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </section>

      <section className="rounded-xl border bg-card p-5 text-sm">
        <h2 className="mb-2 font-semibold">El examen en 30 segundos</h2>
        <ul className="grid gap-1 text-muted-foreground sm:grid-cols-2">
          <li>• 200 preguntas de opción múltiple, unas 2 horas</li>
          <li>• Listening: 100 preguntas, ~45 min (Parts 1–4)</li>
          <li>• Reading: 100 preguntas, 75 min (Parts 5–7)</li>
          <li>• Puntaje de 10 a 990 (5–495 por sección)</li>
        </ul>
      </section>
    </div>
  );
}
