"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AudioLines, BookOpen, Dumbbell, GraduationCap, House, Layers, Target, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Inicio", icon: House },
  { href: "/aprender/", label: "Aprender", icon: GraduationCap },
  { href: "/practica/", label: "Práctica", icon: Dumbbell },
  { href: "/vocabulario/", label: "Vocabulario", icon: Layers },
  { href: "/examen/", label: "Simulacros", icon: BookOpen },
  { href: "/errores/", label: "Errores", icon: TriangleAlert },
  { href: "/puntaje/", label: "Puntaje", icon: Target },
  { href: "/voces/", label: "Voces", icon: AudioLines },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-bold">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">T</span>
          <span className="hidden sm:inline">TOEIC Prep</span>
        </Link>
        <nav className="-mx-1 flex flex-1 gap-1 overflow-x-auto">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                  active && "bg-accent text-foreground"
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
