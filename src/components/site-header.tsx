"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookA,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Ear,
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

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  /** Etiqueta corta para la barra del celular. */
  short?: string;
  /** Solo en pantallas muy anchas (en las demás queda en "Más" o en otras páginas). */
  wide?: boolean;
  icon: LucideIcon;
  description: string;
}

/** Secciones principales: van en la barra de abajo en el celular. */
const MAIN: NavItem[] = [
  { href: "/", label: "Inicio", icon: House, description: "Qué hay en la web" },
  { href: "/mi-preparacion/", label: "Mi preparación", short: "Mi plan", icon: Compass, description: "Tu meta, tu plan y tu progreso" },
  { href: "/aprender/", label: "Aprender", icon: GraduationCap, description: "Estrategias, gramática y vocabulario" },
  { href: "/practica/", label: "Practicar", icon: Dumbbell, description: "Ejercicios, repaso y listas" },
  { href: "/examen/", label: "Simulacros", icon: BookOpen, description: "Exámenes completos" },
];

/** Secciones secundarias: van en "Más" en el celular. */
const MORE: NavItem[] = [
  { href: "/errores/", label: "Mis errores", icon: TriangleAlert, description: "Repasa lo que fallaste" },
  { href: "/practica/laboratorio/", label: "Laboratorio de listening", icon: Ear, description: "Dictado, números y sonidos parecidos" },
  { href: "/practica/repaso/", label: "Repaso de vocabulario", icon: RotateCcw, description: "Las tarjetas que tocan hoy" },
  { href: "/aprender/listas/", label: "Listas del curso", icon: BookA, description: "Las listas de vocabulario de tu profesor" },
  { href: "/diagnostico/", label: "Diagnóstico", icon: ClipboardCheck, description: "50 preguntas para saber por dónde empezar" },
  { href: "/puntaje/", label: "Cómo se califica", icon: Target, description: "Rangos de puntaje y calculadora" },
];

/** Páginas que pertenecen a cada sección principal (para marcarla como activa). */
const BELONGS: Record<string, string[]> = {
  "/aprender/": ["/vocabulario", "/verbos"],
  "/practica/": ["/errores"],
  "/mi-preparacion/": ["/diagnostico"],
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
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-8 px-4 sm:px-6 lg:h-16">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="TOEIC Prep, inicio">
            <BrandMark />
            <span className="font-display text-[17px] font-bold tracking-tight">
              TOEIC <span className="font-medium text-muted-foreground">Prep</span>
            </span>
          </Link>
          {/* Computadora: secciones principales a la izquierda, herramientas a la derecha */}
          <nav className="hidden h-full items-stretch gap-6 lg:flex" aria-label="Secciones">
            {MAIN.filter((i) => i.href !== "/").map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex items-center text-[15px] font-semibold text-muted-foreground transition-colors hover:text-foreground",
                    active && "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-highlight"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Herramientas">
            <Link
              href="/errores/"
              className={cn(
                "rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                isActive(pathname, "/errores/") && "bg-accent text-foreground"
              )}
            >
              Mis errores
            </Link>
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              aria-expanded={moreOpen}
              className={cn(
                "flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                (moreOpen || moreActive) && "bg-accent text-foreground"
              )}
            >
              Más <Ellipsis className="size-4" />
            </button>
          </nav>
          <ThemeToggle className="ml-auto lg:ml-0" />
        </div>
      </header>

      {/* Celular y tablet: barra fija abajo */}
      <nav
        data-bottom-nav
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
        aria-label="Navegación principal"
      >
        <div className="mx-auto grid h-16 max-w-xl grid-cols-6">
          {MAIN.map(({ href, label, short, icon: Icon }) => {
            const active = isActive(pathname, href) && !moreOpen;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative flex min-w-0 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground",
                  active && "text-primary before:absolute before:inset-x-3 before:top-0 before:h-[3px] before:rounded-b before:bg-primary"
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="size-[22px]" strokeWidth={active ? 2.2 : 1.8} />
                <span className="max-w-full truncate px-0.5">{short ?? label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen((o) => !o)}
            className={cn(
              "relative flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground",
              (moreOpen || moreActive) && "text-primary before:absolute before:inset-x-3 before:top-0 before:h-[3px] before:rounded-b before:bg-primary"
            )}
            aria-expanded={moreOpen}
          >
            {moreOpen ? <X className="size-[22px]" /> : <Ellipsis className="size-[22px]" />}
            Más
          </button>
        </div>
      </nav>

      {/* Menú "Más": hoja abajo en el celular, desplegable arriba a la derecha en la computadora */}
      {moreOpen && (
        <div className="fixed inset-0 z-30 lg:z-50" role="dialog" aria-label="Más secciones">
          <button type="button" className="absolute inset-0 bg-foreground/25" onClick={() => setMoreOpen(false)} aria-label="Cerrar" />
          <div className="absolute inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] mx-auto max-w-xl rounded-t-xl border-t bg-card px-2 pt-2 pb-3 lg:inset-x-auto lg:top-16 lg:right-6 lg:bottom-auto lg:w-96 lg:rounded-xl lg:border lg:shadow-lg">
            <ul className="divide-y">
              {MORE.map(({ href, label, icon: Icon, description }) => (
                // En la computadora «Mis errores» ya está en la barra
                <li key={href} className={cn(href === "/errores/" && "lg:hidden")}>
                  <Link
                    href={href}
                    className={cn("flex items-center gap-3.5 rounded-md px-3 py-3 hover:bg-accent", isActive(pathname, href) && "text-primary")}
                  >
                    <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.8} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{label}</span>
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

/** Logo: una fila de la hoja de respuestas con la burbuja correcta rellena. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={cn("size-7", className)} aria-hidden>
      <rect x="1" y="1" width="26" height="26" rx="6" fill="var(--primary)" />
      <circle cx="9" cy="10" r="3.2" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".7" />
      <circle cx="19" cy="10" r="3.6" fill="var(--highlight)" />
      <circle cx="9" cy="19" r="3.2" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".7" />
      <circle cx="19" cy="19" r="3.2" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".7" />
    </svg>
  );
}
