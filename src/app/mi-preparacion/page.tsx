"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, Upload } from "lucide-react";

import { GoalCard } from "@/components/goal-card";
import { Button } from "@/components/ui/button";
import { activity, dayKey, streakOf, useActivity, weekOf } from "@/lib/activity";
import { exportBackup, importBackup } from "@/lib/backup";
import { PART_NAMES } from "@/lib/exam";
import { pendingMistakeIds, useProgress, type Attempt } from "@/lib/progress";
import { lessonFor, practiceFor } from "@/lib/skill-links";
import { statusOf, useSrs } from "@/lib/srs";
import { dayMinutes, daysUntil, partStats, priorities, weekPlan } from "@/lib/study-plan";
import type { Part } from "@/lib/types";
import { cn } from "@/lib/utils";

const MINUTES_KEY = "toeic-prep:plan-minutes";
const DONE_KEY = "toeic-prep:plan-done";
const MINUTE_OPTIONS = [20, 45, 90, 120];

function useStored<T>(key: string, fallback: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única del almacenamiento local
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* sin almacenamiento */
    }
  }, [key]);
  const set = (v: T) => {
    setValue(v);
    try {
      window.localStorage.setItem(key, JSON.stringify(v));
    } catch {
      /* sin almacenamiento */
    }
  };
  return [value, set];
}

/** Total sobre 990 solo cuando Listening y Reading son del mismo intento (EV-02). */
function lastTotal(attempts: Attempt[]) {
  for (const a of attempts) {
    if (!a.sessionId || a.repeat) continue;
    const pair = attempts.find((b) => b.sessionId === a.sessionId && b.section !== a.section);
    if (pair) return { total: a.estimated + pair.estimated, date: a.date };
  }
  return null;
}

function Trend({ attempts }: { attempts: Attempt[] }) {
  const series = (["listening", "reading"] as const).map((section) => ({
    section,
    points: attempts
      .filter((a) => a.section === section && a.mode === "examen" && !a.repeat)
      .slice(0, 12)
      .reverse()
      .map((a) => a.estimated),
  }));
  const W = 320;
  const H = 120;
  const y = (v: number) => H - 8 - ((v - 5) / 490) * (H - 16);
  const empty = series.every((s) => s.points.length < 2);
  if (empty) {
    return (
      <p className="text-sm text-muted-foreground">
        La tendencia aparece cuando tengas dos simulacros estrictos con material nuevo en la misma sección.
      </p>
    );
  }
  const label = series.map((s) => `${s.section === "listening" ? "Listening" : "Reading"}: ${s.points.join(", ") || "sin datos"}`).join(". ");
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-md" role="img" aria-label={`Puntaje estimado por intento. ${label}`}>
        {[125, 250, 375].map((v) => (
          <line key={v} x1={0} x2={W} y1={y(v)} y2={y(v)} stroke="currentColor" className="text-border" strokeWidth={1} />
        ))}
        {series.map((s) => {
          if (s.points.length < 2) return null;
          const step = W / Math.max(1, s.points.length - 1);
          const d = s.points.map((v, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
          return (
            <path
              key={s.section}
              d={d}
              fill="none"
              strokeWidth={2.5}
              stroke="currentColor"
              strokeDasharray={s.section === "reading" ? "6 4" : undefined}
              className={s.section === "listening" ? "text-primary" : "text-foreground/70"}
            />
          );
        })}
      </svg>
      <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
        {series.map((s) => (
          <span key={s.section}>
            <span className={cn("mr-1.5 inline-block w-5 border-t-[3px] align-middle", s.section === "listening" ? "border-primary" : "border-dashed border-foreground/70")} />
            {s.section === "listening" ? "Listening" : "Reading"}
            {s.points.length ? ` · último ${s.points[s.points.length - 1]}` : ""}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function MiPreparacionPage() {
  const state = useProgress();
  const cards = useSrs();
  const act = useActivity();
  const [minutes, setMinutes] = useStored<number>(MINUTES_KEY, 45);
  const [done, setDone] = useStored<Record<string, boolean>>(DONE_KEY, {});
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => partStats(state.attempts), [state.attempts]);
  const top = priorities(stats);
  const plan = useMemo(() => weekPlan(state, minutes), [state, minutes]);
  const days = daysUntil(state.goal?.examDate);
  const total = lastTotal(state.attempts);
  const week = weekOf(act);
  const streak = streakOf(act);
  const mastered = Object.values(cards).filter((c) => statusOf(c) === "dominada").length;

  // El índice de práctica y lecciones pesa: se carga aparte para contar sus errores por habilidad.
  const [index, setIndex] = useState<typeof import("@/data/review-index") | null>(null);
  useEffect(() => {
    void import("@/data/review-index").then((m) => setIndex(m));
  }, []);
  const pending = pendingMistakeIds(state).size;

  const recurring = useMemo(() => {
    const bySkill = new Map<string, { n: number; part: Part }>();
    const count = (skill: string | undefined, part: Part | undefined) => {
      if (!skill || !part) return;
      const cur = bySkill.get(skill) ?? { n: 0, part };
      cur.n++;
      bySkill.set(skill, cur);
    };
    const seen = new Set<string>();
    for (const m of state.mistakes) {
      seen.add(m.questionId);
      count(m.skill, m.part);
    }
    // Errores de práctica y lecciones: los mismos que muestra «Mis errores»
    if (index)
      for (const [id, ok] of Object.entries(state.exercises)) {
        if (ok !== false || seen.has(id)) continue;
        const item = index.reviewIndex.get(id);
        if (item?.kind === "exercise") count(item.ex.skill, item.part);
      }
    return [...bySkill.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 4);
  }, [state, index]);

  const todayKey = dayKey(plan[0].date);
  const taskKey = (d: Date, title: string) => `${dayKey(d)}|${title}`;
  const next = plan[0].tasks.find((t) => !done[taskKey(plan[0].date, t.title)]) ?? plan[1].tasks[0];

  const download = () => {
    const url = URL.createObjectURL(exportBackup());
    const a = document.createElement("a");
    a.href = url;
    a.download = `toeic-respaldo-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg("Respaldo descargado. Guárdalo donde puedas encontrarlo en tu otro dispositivo.");
  };

  const upload = async (file: File) => {
    try {
      const { keys } = await importBackup(file);
      setBackupMsg(`Respaldo importado (${keys} secciones). Recargando…`);
      window.setTimeout(() => window.location.reload(), 900);
    } catch (e) {
      setBackupMsg(e instanceof Error ? e.message : "No se pudo leer el archivo.");
    }
  };

  const figures = [
    { label: "Meta", value: state.goal ? String(state.goal.target) : "—", note: state.goal ? "puntos" : "sin definir" },
    { label: "Faltan", value: days !== null && days >= 0 ? String(days) : "—", note: days !== null && days >= 0 ? (days === 1 ? "día" : "días") : "sin fecha" },
    { label: "Último total", value: total ? String(total.total) : "—", note: total ? "de 990, mismo intento" : "haz un examen de 200" },
    { label: "Racha", value: String(streak), note: streak === 1 ? "día seguido" : "días seguidos" },
    { label: "Esta semana", value: String(week.minutes), note: `min medidos · ${week.items} ejercicios` },
    { label: "Palabras", value: String(mastered), note: "dominadas" },
  ];

  return (
    <div className="space-y-12">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Mi preparación</h1>
          <p className="max-w-2xl text-muted-foreground">
            Tu meta, cómo vas y qué hacer hoy. Todo se guarda en este navegador; usa el respaldo para llevarlo a otro dispositivo.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link href={next.href}>
            Continuar mi preparación <ArrowRight />
          </Link>
        </Button>
      </header>

      {!state.goal && <GoalCard />}

      <dl className="grid grid-cols-2 gap-x-6 border-y sm:grid-cols-3 lg:grid-cols-6">
        {figures.map((f) => (
          <div key={f.label} className="space-y-1 py-4">
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd className="font-display text-3xl font-bold tabular-nums">{f.value}</dd>
            <dd className="text-xs text-muted-foreground">{f.note}</dd>
          </div>
        ))}
      </dl>

      {days !== null && days >= 0 && days <= 7 && (
        <div className="rounded-lg border border-highlight bg-highlight/15 p-4">
          <p className="font-semibold">Estás en la última semana.</p>
          <p className="text-sm text-muted-foreground">
            Cambia al plan final: un simulacro completo, repaso de errores y descanso el día antes.{" "}
            <Link href="/aprender/plan-7-dias/" className="font-semibold text-primary underline underline-offset-4">
              Abrir el plan de 7 días
            </Link>
          </p>
        </div>
      )}

      <section className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Tendencia</h2>
          <Trend attempts={state.attempts} />
          <p className="text-xs text-muted-foreground">Solo simulacros estrictos con material nuevo. Las repeticiones quedan fuera.</p>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Precisión por parte</h2>
          {stats.length ? (
            <ul className="space-y-2.5">
              {stats.map((s) => {
                const isTop = top.some((t) => t.part === s.part);
                return (
                  <li key={s.part} className="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-3 text-sm">
                    <span className={cn(isTop && "font-semibold")}>Part {s.part}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-muted">
                      <span className={cn("block h-full", isTop ? "bg-destructive/80" : "bg-primary")} style={{ width: `${s.pct}%` }} />
                    </span>
                    <span className="text-right tabular-nums">{s.pct} %</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Aún no hay datos.{" "}
              <Link href="/diagnostico/" className="font-semibold text-primary underline underline-offset-4">
                Haz el diagnóstico
              </Link>{" "}
              para ver tus partes fuertes y débiles.
            </p>
          )}
          {top.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Prioridad: {top.map((t) => `Part ${t.part} (${PART_NAMES[t.part]})`).join(" y ")}. Son las que más puntos pueden darte.
            </p>
          )}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Tu semana</h2>
            <p className="text-sm text-muted-foreground">Marca cada tarea al terminarla. El plan se ajusta a tus errores y a tus minutos.</p>
          </div>
          <div role="radiogroup" aria-label="Minutos por día" className="flex gap-1 rounded-lg border p-1">
            {MINUTE_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={minutes === m}
                onClick={() => setMinutes(m)}
                className={cn("rounded-md px-3 py-1.5 text-sm font-semibold", minutes === m ? "bg-primary text-primary-foreground" : "hover:bg-muted")}
              >
                {m} min
              </button>
            ))}
          </div>
        </div>
        <ol className="divide-y border-y">
          {plan.map((day, i) => (
            <li key={day.date.toISOString()} className="grid gap-3 py-4 sm:grid-cols-[9rem_1fr]">
              <p className="font-semibold capitalize">
                {i === 0 ? "Hoy" : day.date.toLocaleDateString("es", { weekday: "long" })}
                <span className="block text-sm font-normal normal-case text-muted-foreground">
                  {day.date.toLocaleDateString("es", { day: "numeric", month: "short" })} · {dayMinutes(day)} min
                </span>
                {dayMinutes(day) > minutes && (
                  <span className="mt-1 block text-xs font-normal normal-case text-destructive">Pasa de tus {minutes} min diarios</span>
                )}
              </p>
              <ul className="space-y-2">
                {day.tasks.map((t) => {
                  const k = taskKey(day.date, t.title);
                  const checked = !!done[k];
                  return (
                    <li key={t.title} className="flex items-start gap-3">
                      <button
                        type="button"
                        aria-pressed={checked}
                        aria-label={checked ? `Desmarcar ${t.title}` : `Marcar ${t.title} como hecha`}
                        onClick={() => {
                          setDone({ ...done, [k]: !checked });
                          if (!checked) activity.add(0, 0);
                        }}
                        className={cn(
                          "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2",
                          checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/40"
                        )}
                      >
                        {checked && <Check className="size-3.5" />}
                      </button>
                      <span className="min-w-0">
                        <Link href={t.href} className={cn("font-semibold hover:text-primary", checked && "text-muted-foreground line-through")}>
                          {t.title}
                        </Link>
                        <span className="text-sm text-muted-foreground"> · {t.minutes} min</span>
                        <span className="block text-sm text-muted-foreground">{t.detail}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Errores que se repiten</h2>
          <p className="text-sm text-muted-foreground">
            {pending === 0 ? (
              "Sin errores pendientes en ninguna sección."
            ) : (
              <>
                {pending} {pending === 1 ? "error pendiente" : "errores pendientes"} entre simulacros, diagnóstico, práctica, lecciones y
                laboratorio.{" "}
                <Link href="/errores/" className="font-semibold text-primary underline underline-offset-4">
                  Repasarlos en «Mis errores»
                </Link>
              </>
            )}
          </p>
          {recurring.length ? (
            <ul className="divide-y border-y">
              {recurring.map(([skill, v]) => {
                const l = lessonFor(skill, v.part);
                return (
                  <li key={skill} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <span>
                      <span className="font-semibold first-letter:uppercase">{skill}</span>
                      <span className="text-sm text-muted-foreground"> · {v.n} {v.n === 1 ? "error" : "errores"} · Part {v.part}</span>
                    </span>
                    <span className="flex gap-4 text-sm font-semibold">
                      <Link href={l.href} className="text-primary underline underline-offset-4">Teoría</Link>
                      <Link href={practiceFor(v.part, skill)} className="text-primary underline underline-offset-4">Practicar</Link>
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            pending > 0 && <p className="text-sm text-muted-foreground">Tus errores pendientes todavía no tienen una habilidad que se repita.</p>
          )}
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Respaldo</h2>
          <p className="text-sm text-muted-foreground">
            Descarga tu progreso (intentos, errores, tarjetas, racha y plan) y súbelo en otro navegador. Al importar, lo que ya
            tienes no se duplica.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={download}>
              <Download /> Descargar respaldo
            </Button>
            <Button variant="outline" onClick={() => fileRef.current?.click()}>
              <Upload /> Importar respaldo
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              aria-label="Archivo de respaldo"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void upload(f);
                e.target.value = "";
              }}
            />
          </div>
          {backupMsg && (
            <p role="status" className="text-sm">
              {backupMsg}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
