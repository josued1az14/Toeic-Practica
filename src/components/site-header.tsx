"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AudioLines,
  BookA,
  BookOpen,
  ChevronRight,
  Dumbbell,
  Ellipsis,
  GraduationCap,
  House,
  RotateCcw,
  Target,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

/** Secciones principales: van en la barra de abajo en el celular. */
const MAIN: NavItem[] = [
  { href: "/", label: "Inicio", icon: House, description: "Tu meta y tu progreso" },
  { href: "/aprender/", label: "Aprender", icon: GraduationCap, description: "Estrategias, gramática y vocabulario" },
  { href: "/practica/", label: "Practicar", icon: Dumbbell, description: "Ejercicios, repaso y listas" },
  { href: "/examen/", label: "Simulacros", icon: BookOpen, description: "Exámenes completos" },
];

/** Secciones secundarias: van en "Más" en el celular. */
const MORE: NavItem[] = [
  { href: "/aprender/listas/", label: "Listas", icon: BookA, description: "Las listas de vocabulario de tu curso" },
  { href: "/practica/repaso/", label: "Repaso", icon: RotateCcw, description: "Repaso diario de vocabulario" },
  { href: "/errores/", label: "Mis errores", icon: TriangleAlert, description: "Repasa lo que fallaste" },
  { href: "/puntaje/", label: "Puntaje", icon: Target, description: "Cómo se califica y calculadora" },
  { href: "/voces/", label: "Voces", icon: AudioLines, description: "Elige y prueba las voces" },
];

/** Páginas que pertenecen a cada sección principal (para marcarla como activa). */
const BELONGS: Record<string, string[]> = {
  "/aprender/": ["/vocabulario", "/verbos"],
  "/practica/": ["/errores"],
};

const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname.startsWith(href.replace(/\/$/, "")) || (BELONGS[href] ?? []).some((p) => pathname.startsWith(p));

export function SiteHeader() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  // "Más" solo se marca si la página no pertenece ya a una sección principal
  const moreActive = MORE.some((i) => isActive(pathname, i.href)) && !MAIN.some((i) => i.href !== "/" && isActive(pathname, i.href));

  // Cerrar el menú "Más" al cambiar de página
  useEffect(() => setMoreOpen(false), [pathname]);

  return (
    <>
      {/* Barra superior */}
      <header className="sticky top-0 z-40 h-14 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-full max-w-5xl items-center gap-4 px-4">
          <Link href="/" className="flex shrink-0 items-center gap-2 font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">T</span>
            <span>TOEIC Prep</span>
          </Link>
          {/* Computadora: todas las secciones arriba */}
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {[...MAIN, ...MORE].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                  isActive(pathname, href) && "bg-accent text-foreground"
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Celular y tablet: barra fija abajo */}
      <nav
        data-bottom-nav
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
        aria-label="Navegación principal"
      >
        <div className="mx-auto grid h-16 max-w-xl grid-cols-5">
          {MAIN.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href) && !moreOpen;
            return (
              <Link
                key={href}
                href={href}
                className={cn("flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground", active && "text-primary")}
                aria-current={active ? "page" : undefined}
              >
                <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", active && "bg-primary/12")}>
                  <Icon className="size-5" />
                </span>
                {label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen((o) => !o)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground",
              (moreOpen || moreActive) && "text-primary"
            )}
            aria-expanded={moreOpen}
          >
            <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", (moreOpen || moreActive) && "bg-primary/12")}>
              {moreOpen ? <X className="size-5" /> : <Ellipsis className="size-5" />}
            </span>
            Más
          </button>
        </div>
      </nav>

      {/* Menú "Más" (celular) */}
      {moreOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" role="dialog" aria-label="Más secciones">
          <button type="button" className="absolute inset-0 bg-black/30" onClick={() => setMoreOpen(false)} aria-label="Cerrar" />
          <div className="absolute inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] mx-auto max-w-xl rounded-t-2xl border-t bg-background p-3 shadow-xl">
            <p className="px-2 pb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Más secciones</p>
            <ul className="space-y-1">
              {MORE.map(({ href, label, icon: Icon, description }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn("flex items-center gap-3 rounded-xl p-3 hover:bg-accent", isActive(pathname, href) && "bg-accent")}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{label}</span>
                      <span className="block text-sm text-muted-foreground">{description}</span>
                    </span>
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
