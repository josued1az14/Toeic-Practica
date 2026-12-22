import type { Test } from "@/lib/types";
import { listening1 } from "./listening-1";
import { listening2 } from "./listening-2";
import { listening3 } from "./listening-3";
import { listening4 } from "./listening-4";
import { listening5 } from "./listening-5";
import { listening6 } from "./listening-6";
import { diagnosticTests } from "../diagnostic";
import { exam1Listening } from "./exam1-listening";
import { exam1Reading } from "./exam1-reading";
import { exam2Listening } from "./exam2-listening";
import { exam2Reading } from "./exam2-reading";
import { exam3Listening } from "./exam3-listening";
import { exam3Reading } from "./exam3-reading";
import { exam4Listening } from "./exam4-listening";
import { exam4Reading } from "./exam4-reading";
import { exam5Listening } from "./exam5-listening";
import { exam5Reading } from "./exam5-reading";
import { exam6Listening } from "./exam6-listening";
import { exam6Reading } from "./exam6-reading";
import { exam7Listening } from "./exam7-listening";
import { exam7Reading } from "./exam7-reading";
import { exam8Listening } from "./exam8-listening";
import { exam8Reading } from "./exam8-reading";
import { exam9Listening } from "./exam9-listening";
import { exam9Reading } from "./exam9-reading";
import { exam10Listening } from "./exam10-listening";
import { exam10Reading } from "./exam10-reading";
import { mergeTests } from "./full";
import { reading1 } from "./reading-1";
import { reading2 } from "./reading-2";
import { reading3 } from "./reading-3";
import { reading4 } from "./reading-4";
import { reading5 } from "./reading-5";
import { reading6 } from "./reading-6";

/**
 * Para agregar un simulacro nuevo: copia reading-5.ts o listening-5.ts (usan los atajos de helpers.ts),
 * cambia los ids y agrégalo aquí. `npm run check:content` valida que todo esté bien.
 */
export const tests: Test[] = [
  listening1, reading1,
  listening2, reading2,
  listening3, reading3,
  listening4, reading4,
  listening5, reading5,
  listening6, reading6,
];

const FULL_L = "Preguntas 1–100 (Part 1 → 4). El audio suena una sola vez.";
const FULL_R = "Preguntas 101–200 (Part 5 → 7). Unos 20 s por pregunta de Part 5 para que te alcance el tiempo en Part 7.";

export interface FullExam {
  id: string;
  title: string;
  /** true = material inédito, no comparte nada con otros bancos (EX-02). */
  independent: boolean;
  listening: Test;
  reading: Test;
}

/**
 * Exámenes de 200 preguntas: Listening (1–100) + Reading (101–200).
 * Los exámenes 1 y 2 son independientes. A y B juntan preguntas de los simulacros 1–4: sirven
 * para practicar el formato completo, pero si ya hiciste esos simulacros no miden tu nivel real.
 */
export const fullExams: FullExam[] = [
  { id: "1", title: "Examen 1", independent: true, listening: exam1Listening, reading: exam1Reading },
  { id: "2", title: "Examen 2", independent: true, listening: exam2Listening, reading: exam2Reading },
  { id: "3", title: "Examen 3", independent: true, listening: exam3Listening, reading: exam3Reading },
  { id: "4", title: "Examen 4", independent: true, listening: exam4Listening, reading: exam4Reading },
  { id: "5", title: "Examen 5", independent: true, listening: exam5Listening, reading: exam5Reading },
  { id: "6", title: "Examen 6", independent: true, listening: exam6Listening, reading: exam6Reading },
  { id: "7", title: "Examen 7", independent: true, listening: exam7Listening, reading: exam7Reading },
  { id: "8", title: "Examen 8", independent: true, listening: exam8Listening, reading: exam8Reading },
  { id: "9", title: "Examen 9", independent: true, listening: exam9Listening, reading: exam9Reading },
  { id: "10", title: "Examen 10", independent: true, listening: exam10Listening, reading: exam10Reading },
  {
    id: "a",
    independent: false,
    title: "Práctica completa A (material de simulacros)",
    listening: mergeTests("full-a-listening", "Examen completo A · Listening", listening1, listening2, 46, FULL_L),
    reading: mergeTests("full-a-reading", "Examen completo A · Reading", reading1, reading2, 75, FULL_R),
  },
  {
    id: "b",
    independent: false,
    title: "Práctica completa B (material de simulacros)",
    listening: mergeTests("full-b-listening", "Examen completo B · Listening", listening3, listening4, 46, FULL_L),
    reading: mergeTests("full-b-reading", "Examen completo B · Reading", reading3, reading4, 75, FULL_R),
  },
];

/** Todos los exámenes que se pueden abrir por id (simulacros + secciones de los completos). */
export const allTests: Test[] = [...tests, ...fullExams.flatMap((f) => [f.listening, f.reading]), ...diagnosticTests];

/* ---------- Examen aleatorio ---------- */

/** Generador con semilla (mulberry32): la misma semilla arma siempre el mismo examen. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const independent = fullExams.filter((f) => f.independent);

/**
 * Examen aleatorio que respeta los grupos: cada conversación, charla, texto o foto entra completa
 * y en la misma posición que tenía en su examen (así la numeración, las instrucciones y el audio
 * grabado coinciden). Part 2 entra como bloque de un mismo examen; Part 5, que no tiene audio,
 * mezcla oraciones de los diez exámenes.
 */
const randomCache = new Map<string, Test>();

export function randomTest(seed: number, section: "listening" | "reading"): Test {
  const key = `${seed}-${section}`;
  const hit = randomCache.get(key);
  if (hit) return hit;
  const test = buildRandom(seed, section);
  randomCache.set(key, test);
  return test;
}

function buildRandom(seed: number, section: "listening" | "reading"): Test {
  const next = rng(seed * 2 + (section === "reading" ? 1 : 0));
  const pick = <T,>(list: T[]) => list[Math.floor(next() * list.length)];
  const sources = independent.map((f) => f[section]);
  const base = sources[0];
  const sets = base.sets.map((slot, i) => {
    if (slot.part === 5) {
      const pool = sources.flatMap((t) => t.sets.filter((s) => s.part === 5).flatMap((s) => s.questions));
      const chosen: typeof pool = [];
      const used = new Set<string>();
      while (chosen.length < slot.questions.length && used.size < pool.length) {
        const q = pick(pool);
        if (!used.has(q.id)) {
          used.add(q.id);
          chosen.push(q);
        }
      }
      return { ...slot, id: `random-${seed}-p5`, questions: chosen };
    }
    // Mismo lugar en otro examen: misma parte, mismo número de preguntas y de textos.
    const candidates = sources
      .map((t) => t.sets[i])
      .filter((s) => s && s.part === slot.part && s.questions.length === slot.questions.length && (s.passages?.length ?? 0) === (slot.passages?.length ?? 0));
    return candidates.length ? pick(candidates) : slot;
  });
  const code = String(seed).slice(-4);
  return {
    id: `random-${seed}-${section}`,
    title: `Examen aleatorio ${code} · ${section === "listening" ? "Listening" : "Reading"}`,
    section,
    variant: "exam",
    description: "Grupos completos tomados al azar de los exámenes 1 a 10.",
    minutes: base.minutes,
    sets,
  };
}

const RANDOM_ID = /^random-(\d+)-(listening|reading)$/;

export const getTest = (id: string) => {
  const m = RANDOM_ID.exec(id);
  if (m) return randomTest(Number(m[1]), m[2] as "listening" | "reading");
  return allTests.find((t) => t.id === id);
};
