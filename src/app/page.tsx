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
    title: "Aprender",
    text: "Estrategias para cada parte del examen y la gramática que más sale, con ejemplos resueltos y ejercicios propios.",
  },
  {
    href: "/practica/",
    icon: Dumbbell,
    title: "Práctica por parte",
    text: "Ejercicios cortos para entrenar una parte específica (Part 1 a Part 7) con la explicación al instante.",
  },
  {
    href: "/vocabulario/",
    icon: Layers,
    title: "Vocabulario",
    text: "Tarjetas con las palabras de trabajo que más aparecen: oficina, finanzas, recursos humanos y viajes.",
  },
  {
    href: "/examen/",
    icon: BookOpen,
    title: "Simulacros",
    text: "5 simulacros de Listening y 5 de Reading: voces de varios acentos y cronómetro. Modo examen o modo práctica.",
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
