/**
 * Tablero de avance: cuenta el contenido real y escribe docs/AVANCE.md.
 * Uso: npm run report (al terminar cada paso).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fullExams } from "../src/data/tests";
import { lessons } from "../src/data/lessons";
import { practiceParts } from "../src/data/practice";
import { vocabTopics } from "../src/data/vocabulary";
import { wordLists } from "../src/data/word-lists";

const steps = JSON.parse(readFileSync("docs/pasos.json", "utf8")) as { paso: number; titulo: string; estado: string }[];
const exams = fullExams.filter((f) => f.independent);
const examQuestions = exams.reduce((n, f) => n + [f.listening, f.reading].reduce((m, t) => m + t.sets.reduce((k, s) => k + s.questions.length, 0), 0), 0);
const terms = new Set<string>();
for (const t of vocabTopics) for (const w of t.words) terms.add(w.term.toLowerCase());
for (const l of wordLists) for (const w of l.words) terms.add(w.term.toLowerCase());
const exercises = new Set([...lessons.flatMap((l) => l.exercises), ...practiceParts.flatMap((p) => p.exercises)].map((e) => e.id)).size;
const withSkill = practiceParts.flatMap((p) => p.exercises).filter((e) => e.skill).length;

const bar = (n: number, goal: number) => {
  const pct = Math.min(100, Math.round((n / goal) * 100));
  return `${"█".repeat(Math.round(pct / 5))}${"░".repeat(20 - Math.round(pct / 5))} ${pct} %`;
};
const icon = (e: string) => (e === "hecho" ? "✅" : e === "en curso" ? "🟡" : "⬜");

const md = `# Avance del contenido

Generado con \`npm run report\` el ${new Date().toISOString().slice(0, 10)}. No se edita a mano.

| Contenido | Ahora | Meta | Avance |
| --- | ---: | ---: | --- |
| Exámenes independientes de 200 | ${exams.length} | 10 | ${bar(exams.length, 10)} |
| Preguntas de examen inéditas | ${examQuestions} | 2,000 | ${bar(examQuestions, 2000)} |
| Palabras de vocabulario (sin repetir) | ${terms.size} | 3,000 | ${bar(terms.size, 3000)} |
| Ejercicios (lecciones y práctica) | ${exercises} | 1,500 | ${bar(exercises, 1500)} |
| Ejercicios con habilidad (para errores) | ${withSkill} | 1,250 | ${bar(withSkill, 1250)} |

## Pasos

${steps.map((s) => `- ${icon(s.estado)} **Paso ${s.paso}.** ${s.titulo}`).join("\n")}

## Cómo se trabaja cada paso

1. Crear el contenido con la plantilla de \`docs/plantillas/\`.
2. \`npm run check:content\`: distribución oficial, claves sin patrón, sin pistas de longitud, citas reales, sin repetidos entre bancos.
3. \`npm run audit\`: fichas de revisión de los exámenes (\`docs/auditoria-examenes.csv\`).
4. Publicar; el despliegue genera los audios y mide la duración del Listening (\`/audio/timing.json\`, meta 43–47 min).
5. Marcar el paso en \`docs/pasos.json\` y correr \`npm run report\`.
`;
writeFileSync("docs/AVANCE.md", md);
console.log(md.split("## Pasos")[0]);
