import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Tarjeta grande para entrar a una sección (Aprender y Practicar). */
export function HubCard({
  href,
  icon: Icon,
  title,
  description,
  meta,
  badge,
  tone = "primary",
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  meta?: string;
  badge?: string;
  tone?: "primary" | "sky" | "violet" | "amber" | "emerald" | "rose";
}) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    sky: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
    violet: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
    amber: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    emerald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    rose: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  };
  return (
    <Link href={href} className="group flex items-start gap-4 rounded-2xl border bg-card p-4 shadow-sm transition-colors hover:border-primary/50">
      <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl", tones[tone])}>
        <Icon className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-semibold">
          {title}
          {badge && <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">{badge}</span>}
        </span>
        <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{description}</span>
        {meta && <span className="mt-1 block text-xs font-medium text-muted-foreground">{meta}</span>}
      </span>
      <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
