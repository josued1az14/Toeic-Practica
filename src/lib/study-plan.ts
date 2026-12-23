import { PART_NAMES } from "./exam";
import { pendingMistakeIds, type Attempt, type ProgressState } from "./progress";
import { lessonFor, practiceFor } from "./skill-links";
import type { Part } from "./types";

/** Peso de cada parte en el examen (preguntas de 200): desempata prioridades. */
const PART_WEIGHT: Record<Part, number> = { 1: 6, 2: 25, 3: 39, 4: 30, 5: 30, 6: 16, 7: 54 };
const PARTS: Part[] = [1, 2, 3, 4, 5, 6, 7];

export interface PartStat {
  part: Part;
  correct: number;
  total: number;
  pct: number;
}

/**
 * Precisión por parte con los intentos con material nuevo de los últimos 45 días
 * (las repeticiones no cuentan: inflan el resultado).
 */
export function partStats(attempts: Attempt[]): PartStat[] {
  const since = Date.now() - 45 * 86_400_000;
  const acc: Partial<Record<Part, { c: number; t: number }>> = {};
  for (const a of attempts) {
    if (a.repeat || new Date(a.date).getTime() < since) continue;
    for (const [p, v] of Object.entries(a.byPart)) {
      if (!v) continue;
      const cur = (acc[Number(p) as Part] ??= { c: 0, t: 0 });
      cur.c += v.correct;
      cur.t += v.total;
    }
  }
  return PARTS.flatMap((part) => {
    const v = acc[part];
    return v && v.t ? [{ part, correct: v.c, total: v.t, pct: Math.round((v.c / v.t) * 100) }] : [];
  });
}

/** Las dos partes que más puntos pueden darte: menor precisión y, a igualdad, más peso en el examen. */
export function priorities(stats: PartStat[], n = 2): PartStat[] {
  return [...stats].sort((a, b) => a.pct - b.pct || PART_WEIGHT[b.part] - PART_WEIGHT[a.part]).slice(0, n);
}

export function daysUntil(date?: string): number | null {
  if (!date) return null;
  const diff = new Date(date + "T00:00:00").getTime() - new Date().setHours(0, 0, 0, 0);
  return Math.round(diff / 86_400_000);
}

export interface PlanTask {
  title: string;
  detail: string;
  minutes: number;
  href: string;
}

export interface PlanDay {
  date: Date;
  tasks: PlanTask[];
}

const practice = (p: Part, minutes: number): PlanTask => ({
  title: `Práctica Part ${p}`,
  detail: `${PART_NAMES[p]}: ejercicios con explicación al momento.`,
  minutes,
  href: practiceFor(p),
});
const lesson = (p: Part, minutes: number): PlanTask => {
  const l = lessonFor("", p);
  return { title: `Lección: ${l.title}`, detail: "Estrategia y ejemplos resueltos antes de practicar.", minutes, href: l.href };
};
const lab = (minutes: number): PlanTask => ({
  title: "Laboratorio de listening",
  detail: "Dictado, números y fechas, sonidos parecidos.",
  minutes,
  href: "/practica/laboratorio/",
});
const vocab = (minutes: number): PlanTask => ({
  title: "Repaso de vocabulario",
  detail: "Las tarjetas que tocan hoy.",
  minutes,
  href: "/practica/repaso/",
});
const mistakes = (minutes: number): PlanTask => ({
  title: "Mis errores",
  detail: "Vuelve a resolver lo que fallaste y lee por qué.",
  minutes,
  href: "/errores/",
});
const mock = (minutes: number): PlanTask => ({
  title: minutes >= 110 ? "Examen completo (200)" : "Simulacro de 50 preguntas",
  detail: minutes >= 110 ? "Simulacro estricto: Listening y Reading seguidos." : "Una sección en modo estricto.",
  minutes,
  href: "/examen/",
});

/**
 * AP-02 · Plan de 7 días a partir de hoy, según los minutos diarios y las partes prioritarias.
 * Sin datos, el primer día es el diagnóstico.
 */
export function weekPlan(state: ProgressState, minutesPerDay: number, start = new Date()): PlanDay[] {
  const stats = partStats(state.attempts);
  const [p1, p2] = priorities(stats);
  const a: Part = p1?.part ?? 7;
  const b: Part = p2?.part ?? 3;
  const m = minutesPerDay;
  const share = (f: number) => Math.max(5, Math.round((m * f) / 5) * 5);
  const daysLeft = daysUntil(state.goal?.examDate);
  const hasMistakes = pendingMistakeIds(state).size > 0;

  const pattern: PlanTask[][] = [
    [lesson(a, share(0.3)), practice(a, share(0.45)), vocab(share(0.25))],
    [lab(share(0.35)), practice(b, share(0.4)), vocab(share(0.25))],
    [practice(a, share(0.4)), hasMistakes ? mistakes(share(0.35)) : lab(share(0.35)), vocab(share(0.25))],
    m >= 45 ? [mock(m)] : [practice(b, share(0.6)), lab(share(0.4))],
    [lesson(b, share(0.3)), practice(b, share(0.45)), vocab(share(0.25))],
    [lab(share(0.3)), practice(a, share(0.4)), hasMistakes ? mistakes(share(0.3)) : vocab(share(0.3))],
    m >= 110 && (daysLeft === null || daysLeft > 10) ? [mock(120)] : [hasMistakes ? mistakes(share(0.5)) : practice(a, share(0.5)), vocab(share(0.5))],
  ];

  // Diagnóstico: completo si caben 35 minutos; si no, Listening un día y Reading al siguiente.
  const did = new Set(state.attempts.map((a) => a.testId));
  const diagL: PlanTask = { title: "Diagnóstico: Listening", detail: "25 preguntas de Part 1 a 4 con audio continuo.", minutes: 15, href: "/diagnostico/" };
  const diagR: PlanTask = { title: "Diagnóstico: Reading", detail: "25 preguntas de Part 5 a 7 con reloj de 19 minutos.", minutes: 19, href: "/diagnostico/" };
  const diagFull: PlanTask = { title: "Diagnóstico inicial", detail: "50 preguntas de las 7 partes para saber por dónde empezar.", minutes: 35, href: "/diagnostico/" };
  const fresh = !state.attempts.length;
  const pending: PlanTask[][] = fresh
    ? m >= diagFull.minutes ? [[diagFull]] : [[diagL], [diagR]]
    : did.has("diag-listening") && !did.has("diag-reading") ? [[diagR]] : [];

  return pattern.map((tasks, i) => {
    const date = new Date(start);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + i);
    return { date, tasks: pending[i] ?? fit(tasks, m) };
  });
}

/**
 * El último bloque del día toma los minutos que quedan después del redondeo de los anteriores,
 * así ningún día pasa del tiempo elegido (con 45 min: 15 + 20 + 10, no 15 + 20 + 15).
 */
function fit(tasks: PlanTask[], minutes: number): PlanTask[] {
  if (tasks.length < 2) return tasks;
  const head = tasks.slice(0, -1);
  const used = head.reduce((n, t) => n + t.minutes, 0);
  const rest = minutes - used;
  if (rest < 5) return fit(head, minutes);
  return [...head, { ...tasks[tasks.length - 1], minutes: rest }];
}

/** Minutos de un día del plan; sirve para avisar cuando un día pasa del tiempo elegido. */
export const dayMinutes = (d: PlanDay) => d.tasks.reduce((n, t) => n + t.minutes, 0);
