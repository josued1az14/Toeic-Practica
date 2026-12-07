import type { Test } from "@/lib/types";
import { listening1 } from "./listening-1";
import { listening2 } from "./listening-2";
import { listening3 } from "./listening-3";
import { listening4 } from "./listening-4";
import { listening5 } from "./listening-5";
import { listening6 } from "./listening-6";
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

/** Examen completo de 200 preguntas: Listening (1–100) + Reading (101–200). */
export const fullExams = [
  {
    id: "a",
    title: "Examen completo A",
    listening: mergeTests("full-a-listening", "Examen completo A · Listening", listening1, listening2, 46, FULL_L),
    reading: mergeTests("full-a-reading", "Examen completo A · Reading", reading1, reading2, 75, FULL_R),
  },
  {
    id: "b",
    title: "Examen completo B",
    listening: mergeTests("full-b-listening", "Examen completo B · Listening", listening3, listening4, 46, FULL_L),
    reading: mergeTests("full-b-reading", "Examen completo B · Reading", reading3, reading4, 75, FULL_R),
  },
];

/** Todos los exámenes que se pueden abrir por id (simulacros + secciones de los completos). */
export const allTests: Test[] = [...tests, ...fullExams.flatMap((f) => [f.listening, f.reading])];

export const getTest = (id: string) => allTests.find((t) => t.id === id);
