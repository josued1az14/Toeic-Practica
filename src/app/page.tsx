import Link from "next/link";

import { AnswerSheet, type SheetRow } from "@/components/answer-sheet";
import { GoalCard } from "@/components/goal-card";
import { RecentActivity } from "@/components/recent-activity";
import { Button } from "@/components/ui/button";
import { practiceParts } from "@/data/practice";
import { vocabTopics } from "@/data/vocabulary";
import { wordLists } from "@/data/word-lists";
import { PART_NAMES } from "@/lib/exam";

const STEPS = [
  {
    title: "Aprender",
    href: "/aprender/",
    text: "Entiende qué evalúa cada parte, repasa la gramática que más sale y estudia el vocabulario con audio.",
    links: [
      { href: "/aprender/#estrategias", label: "Estrategias por parte" },
      { href: "/aprender/#gramatica", label: "Gramática y 12 tiempos" },
      { href: "/aprender/listas/", label: "Listas del curso" },
    ],
  },
  {
    title: "Practicar",
    href: "/practica/",
    text: "Resuelve ejercicios por parte y por puntaje meta. Cada respuesta trae su explicación al momento.",
    links: [
      { href: "/practica/", label: "Ejercicios por parte" },
      { href: "/practica/repaso/", label: "Repaso diario de vocabulario" },
      { href: "/practica/listas/", label: "Practicar las listas" },
      { href: "/practica/laboratorio/", label: "Laboratorio de listening" },
    ],
  },
  {
    title: "Simulacros",
    href: "/examen/",
    text: "Mide tu nivel con exámenes que siguen el formato real y te dan un puntaje estimado.",
    links: [
      { href: "/diagnostico/", label: "Diagnóstico inicial (50 preguntas)" },
      { href: "/examen/", label: "Exámenes de 200 y simulacros de 50" },
      { href: "/errores/", label: "Repasar mis errores" },
      { href: "/aprender/plan-7-dias/", label: "Plan de 7 días antes del examen" },
    ],
  },
];

const EXAM = [
  { section: "Listening", parts: "1 a 4", questions: "100", time: "45 min aprox.", score: "5 a 495" },
  { section: "Reading", parts: "5 a 7", questions: "100", time: "75 min", score: "5 a 495" },
  { section: "Total", parts: "7 partes", questions: "200", time: "2 horas", score: "10 a 990" },
];

export default function HomePage() {
  const rows: SheetRow[] = practiceParts.map((p) => ({ part: p.part, name: PART_NAMES[p.part], ids: p.exercises.map((e) => e.id) }));
  // Palabras distintas: una palabra que está en un tema y en una lista se cuenta una vez
  const words = new Set([...wordLists.flatMap((l) => l.words.map((w) => w.term.toLowerCase())), ...vocabTopics.flatMap((t) => t.words.map((w) => w.term.toLowerCase()))]).size;

  return (
    <div className="space-y-16 sm:space-y-20">
      <section className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
        <div className="space-y-6">
          <p className="text-[15px] font-semibold text-primary">TOEIC® Listening &amp; Reading</p>
          <h1 className="max-w-[16ch] text-[2.5rem] font-extrabold sm:text-[3.25rem]">Prepárate para el TOEIC entendiendo cada respuesta.</h1>
          <p className="max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            Estrategias, gramática, {words.toLocaleString("en-US")} palabras de vocabulario con audio y simulacros con el formato real. Todo
            explicado en español, para que sepas por qué una opción es la correcta.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/aprender/">Empezar por Aprender</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/mi-preparacion/">Mi preparación</Link>
            </Button>
          </div>
        </div>
        <AnswerSheet rows={rows} />
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Cómo estudiar aquí</h2>
        <ol className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x">
          {STEPS.map((s, i) => (
            <li key={s.title} className="space-y-3 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-extrabold text-primary/30 tabular-nums">{i + 1}</span>
                <Link href={s.href} className="font-display text-xl font-bold tracking-tight hover:text-primary">
                  {s.title}
                </Link>
              </p>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
              <ul className="space-y-1.5 text-[15px]">
                {s.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <GoalCard />
        <RecentActivity />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold sm:text-3xl">El examen, en una tabla</h2>
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[34rem] text-left text-[15px]">
            <thead className="border-b bg-muted/60 text-sm text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Sección</th>
                <th className="px-4 py-3 font-semibold">Partes</th>
                <th className="px-4 py-3 font-semibold">Preguntas</th>
                <th className="px-4 py-3 font-semibold">Tiempo</th>
                <th className="px-4 py-3 font-semibold">Puntaje</th>
              </tr>
            </thead>
            <tbody className="divide-y tabular-nums">
              {EXAM.map((r) => (
                <tr key={r.section} className={r.section === "Total" ? "font-semibold" : ""}>
                  <td className="px-4 py-3 font-semibold">{r.section}</td>
                  <td className="px-4 py-3">{r.parts}</td>
                  <td className="px-4 py-3">{r.questions}</td>
                  <td className="px-4 py-3">{r.time}</td>
                  <td className="px-4 py-3">{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          Todas las preguntas son de opción múltiple. ¿Qué significa cada rango de puntaje?{" "}
          <Link href="/puntaje/" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">
            Ver la guía de puntaje
          </Link>
        </p>
      </section>
    </div>
  );
}
