"use client";

/**
 * UX-02 · Respaldo local: exporta todo lo guardado en este navegador a un archivo JSON
 * e importa otro respaldo sin duplicar intentos, errores ni tarjetas.
 */
const PREFIX = "toeic-prep:";
/** El intento en curso no se respalda: es temporal. */
const SKIP = new Set(["toeic-prep:session"]);

type Json = unknown;
interface Backup {
  app: "toeic-prep";
  version: 1;
  exportedAt: string;
  data: Record<string, Json>;
}

function read(key: string): Json {
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "null");
  } catch {
    return { __raw: window.localStorage.getItem(key) };
  }
}

export function exportBackup(): Blob {
  const data: Record<string, Json> = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (key?.startsWith(PREFIX) && !SKIP.has(key)) data[key] = read(key);
  }
  const backup: Backup = { app: "toeic-prep", version: 1, exportedAt: new Date().toISOString(), data };
  return new Blob([JSON.stringify(backup, null, 1)], { type: "application/json" });
}

const isObj = (v: Json): v is Record<string, Json> => !!v && typeof v === "object" && !Array.isArray(v);

function unionBy<T>(a: T[], b: T[], key: (x: T) => string): T[] {
  const seen = new Set(a.map(key));
  return [...a, ...b.filter((x) => !seen.has(key(x)))];
}

/** Reglas de mezcla: lo de este navegador gana cuando hay conflicto, salvo que el respaldo esté más avanzado. */
function merge(key: string, local: Json, incoming: Json): Json {
  if (local === null || local === undefined) return incoming;
  if (key === "toeic-prep:v1" && isObj(local) && isObj(incoming)) {
    type A = { id: string; date: string };
    type M = { questionId: string };
    const attempts = unionBy((local.attempts as A[]) ?? [], (incoming.attempts as A[]) ?? [], (x) => x.id).sort((x, y) => y.date.localeCompare(x.date));
    return {
      ...incoming,
      ...local,
      attempts: attempts.slice(0, 200),
      mistakes: unionBy((local.mistakes as M[]) ?? [], (incoming.mistakes as M[]) ?? [], (x) => x.questionId),
      exercises: { ...(incoming.exercises as object), ...(local.exercises as object) },
      goal: local.goal ?? incoming.goal ?? null,
    };
  }
  if (key === "toeic-prep:srs" && isObj(local) && isObj(incoming)) {
    const out: Record<string, Json> = { ...incoming };
    for (const [id, card] of Object.entries(local)) {
      const other = incoming[id] as { box: number } | undefined;
      out[id] = !other || (card as { box: number }).box >= other.box ? card : other;
    }
    return out;
  }
  if (key === "toeic-prep:activity" && isObj(local) && isObj(incoming)) {
    const out: Record<string, Json> = { ...incoming };
    for (const [day, v] of Object.entries(local)) {
      const o = incoming[day] as { s: number; n: number } | undefined;
      const l = v as { s: number; n: number };
      out[day] = o ? { s: Math.max(l.s, o.s), n: Math.max(l.n, o.n) } : l;
    }
    return out;
  }
  if (Array.isArray(local) && Array.isArray(incoming)) return unionBy(local, incoming, (x) => JSON.stringify(x));
  if (isObj(local) && isObj(incoming)) return { ...incoming, ...local };
  return local;
}

export async function importBackup(file: File): Promise<{ keys: number }> {
  const parsed = JSON.parse(await file.text()) as Backup;
  if (parsed?.app !== "toeic-prep" || !isObj(parsed.data)) throw new Error("El archivo no es un respaldo de esta web.");
  let keys = 0;
  for (const [key, value] of Object.entries(parsed.data)) {
    if (!key.startsWith(PREFIX) || SKIP.has(key)) continue;
    const merged = merge(key, read(key), value);
    const raw = isObj(merged) && typeof merged.__raw === "string" ? merged.__raw : JSON.stringify(merged);
    window.localStorage.setItem(key, raw);
    keys++;
  }
  return { keys };
}
