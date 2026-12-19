import Link from "next/link";

import { BrandMark } from "@/components/site-header";

const LINKS = [
  { href: "/aprender/", label: "Aprender" },
  { href: "/practica/", label: "Practicar" },
  { href: "/examen/", label: "Simulacros" },
  { href: "/aprender/listas/", label: "Listas del curso" },
  { href: "/puntaje/", label: "Puntaje" },
  { href: "/voces/", label: "Voces" },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-8 pb-28 sm:px-6 lg:grid-cols-[1fr_auto] lg:pb-10">
        <div className="max-w-md space-y-2">
          <p className="flex items-center gap-2 font-display font-bold">
            <BrandMark className="size-6" /> TOEIC Prep
          </p>
          <p className="text-sm text-muted-foreground">
            Preparación para el TOEIC® Listening & Reading con explicaciones en español. Las preguntas son originales, con el
            formato del examen. TOEIC es una marca registrada de ETS; este sitio no está afiliado a ETS.
          </p>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-2">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
