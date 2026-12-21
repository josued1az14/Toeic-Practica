/**
 * Crea el esqueleto de un examen nuevo: src/data/tests/exam{N}-listening.ts y exam{N}-reading.ts.
 * Uso: npm run new-exam -- 3
 * Después: escribir el contenido siguiendo docs/plantillas/examen.md y registrarlo en src/data/tests/index.ts.
 */
import { existsSync, writeFileSync } from "node:fs";

const n = Number(process.argv[2]);
if (!Number.isInteger(n) || n < 3) throw new Error("Indica el número del examen (3 o más).");
const files = {
  listening: `src/data/tests/exam${n}-listening.ts`,
  reading: `src/data/tests/exam${n}-reading.ts`,
};
for (const f of Object.values(files)) if (existsSync(f)) throw new Error(`Ya existe ${f}`);

writeFileSync(
  files.listening,
  `import type { Test } from "@/lib/types";
// import { convo, INTRO, photo, psg, q, questionResponse, talk, V } from "./helpers";

/**
 * Examen ${n} · Listening. Material inédito (ver docs/plantillas/examen.md).
 * IDs: e${n}-p1-1…6 / e${n}-p2 / e${n}-p3-1…13 / e${n}-p4-1…10; preguntas e${n}-l-1 … e${n}-l-100.
 * Fotos de Part 1: /photos/e${n}-photo-1.jpg … 6 (docs/plantillas/fotos.md).
 */
export const exam${n}Listening: Test = {
  id: "exam${n}-listening",
  title: "Examen ${n} · Listening",
  section: "listening",
  variant: "exam",
  description: "100 preguntas inéditas (Part 1 a 4) con la distribución oficial: 6 fotografías, 25 de pregunta-respuesta, 13 conversaciones y 10 charlas.",
  minutes: 45,
  sets: [],
};
`
);
writeFileSync(
  files.reading,
  `import type { Test } from "@/lib/types";
// import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen ${n} · Reading. Material inédito (ver docs/plantillas/examen.md).
 * IDs: e${n}-p5 / e${n}-p6-1…4 / e${n}-p7-1…15; preguntas e${n}-r-101 … e${n}-r-200.
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam${n}Reading: Test = {
  id: "exam${n}-reading",
  title: "Examen ${n} · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [],
};
`
);
console.log(`Creados ${files.listening} y ${files.reading}.
Al terminar el contenido, regístralo en src/data/tests/index.ts:
  import { exam${n}Listening } from "./exam${n}-listening";
  import { exam${n}Reading } from "./exam${n}-reading";
  { id: "${n}", title: "Examen ${n}", independent: true, listening: exam${n}Listening, reading: exam${n}Reading },`);
