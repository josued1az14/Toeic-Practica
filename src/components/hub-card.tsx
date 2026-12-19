import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

/** Fila grande para entrar a una sección (Aprender y Practicar). */
export function HubCard({
  href,
  icon: Icon,
  title,
  description,
  meta,
  badge,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  meta?: string;
  badge?: string;
  /** Se conserva por compatibilidad; el diseño ya no usa colores por tarjeta. */
  tone?: string;
}) {
  return (
    <Link href={href} className="group flex items-start gap-4 rounded-xl border bg-card p-4 transition-colors hover:border-primary sm:p-5">
      <Icon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.8} />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-display text-[17px] font-bold tracking-tight">{title}</span>
          {badge && <span className="rounded bg-highlight px-1.5 py-px text-xs font-semibold text-[#22302a]">{badge}</span>}
        </span>
        <span className="mt-1 block text-[15px] leading-relaxed text-muted-foreground">{description}</span>
        {meta && <span className="mt-2 block text-sm font-semibold text-foreground/80">{meta}</span>}
      </span>
      <ChevronRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
    </Link>
  );
}
