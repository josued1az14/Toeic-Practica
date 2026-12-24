import Link from "next/link";
import { BookOpen, ChevronRight, Dumbbell, GraduationCap } from "lucide-react";

import { HomeNext } from "@/components/home-next";

const SECTIONS = [
  { href: "/aprender/", icon: GraduationCap, title: "Aprender", text: "Cómo funciona cada parte, gramática y vocabulario." },
  { href: "/practica/", icon: Dumbbell, title: "Practicar", text: "Sesiones cortas con la explicación al momento." },
  { href: "/examen/", icon: BookOpen, title: "Simulacros", text: "Exámenes con el formato real y tu puntaje estimado." },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-10">
      <section className="space-y-3">
        <h1 className="text-[2.25rem] leading-tight font-extrabold sm:text-5xl">Prepárate para el TOEIC</h1>
        <p className="text-lg text-muted-foreground">Listening y Reading, con cada respuesta explicada en español.</p>
      </section>

      <HomeNext />

      <nav aria-label="Secciones" className="divide-y rounded-xl border bg-card">
        {SECTIONS.map(({ href, icon: Icon, title, text }) => (
          <Link key={href} href={href} className="flex items-center gap-4 p-4 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-accent">
            <Icon className="size-6 shrink-0 text-primary" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{title}</span>
              <span className="block text-sm text-muted-foreground">{text}</span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </nav>
    </div>
  );
}
