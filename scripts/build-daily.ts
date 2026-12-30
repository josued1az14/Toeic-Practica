// Genera src/data/daily.ts: 31 preguntas cortas de Part 5 para la «Pregunta del día» de la portada.
// Se copian aparte para que la portada no descargue todo el banco de práctica.
import { writeFileSync } from "node:fs";
import { practiceParts } from "../src/data/practice";

const pool = practiceParts.find((p) => p.part === 5)!.exercises.filter(
  (e) => e.notes?.every(Boolean) && e.prompt.includes("---") && !e.image && !e.audio && e.prompt.length < 115 && e.options.every((o) => o.length < 18) && e.level !== 900
);
const step = pool.length / 31;
const picked = Array.from({ length: 31 }, (_, i) => pool[Math.floor(i * step)]);
writeFileSync(
  "src/data/daily.ts",
  `// Generado por scripts/build-daily.ts. No editar a mano.\nimport type { Exercise } from "@/lib/types";\n\nexport const DAILY: Exercise[] = ${JSON.stringify(picked, null, 1)};\n`
);
console.log(pool.length, picked.length, new Set(picked.map((e) => e.id)).size);
