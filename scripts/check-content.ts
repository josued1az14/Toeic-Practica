/**
 * Verifica el contenido antes de publicarlo:  npm run check:content
 * - IDs únicos, respuestas válidas, opciones A–D en orden
 * - Part 6: un espacio {{n}} por pregunta · Part 7: marcas [1]–[4] si hay pregunta de insertar
 * - Hablantes del guion definidos · imágenes existentes
 * - Ejercicios de Aprender con respuesta válida y sin repetir preguntas de los simulacros
 */
import { wordLists } from "../src/data/word-lists";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { tests } from "../src/data/tests";
import { lessons } from "../src/data/lessons";
import { vocabTopics } from "../src/data/vocabulary";
import { practiceParts } from "../src/data/practice";

const errors: string[] = [];
const fail = (msg: string) => errors.push(msg);
const ids = new Set<string>();
const letters = ["A", "B", "C", "D"];

for (const test of tests) {
  const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  const perPart: Record<number, number> = {};
  for (const set of test.sets) {
    const speakerIds = new Set((set.speakers ?? []).map((s) => s.id));
    if (set.part === 1 && !set.image) fail(`${set.id}: Part 1 sin imagen`);
    if (set.image && !existsSync(join(process.cwd(), "public", set.image))) fail(`${set.id}: no existe public${set.image}`);
    if ((set.part === 3 || set.part === 4) && !set.script?.length) fail(`${set.id}: falta guion`);
    for (const line of set.script ?? []) if (!speakerIds.has(line.speaker)) fail(`${set.id}: hablante "${line.speaker}" no definido`);
    if (set.part === 6) {
      const text = (set.passages ?? []).map((p) => p.body).join(" ");
      const blanks = text.match(/\{\{\d+\}\}/g) ?? [];
      if (blanks.length !== set.questions.length) fail(`${set.id}: ${blanks.length} espacios para ${set.questions.length} preguntas`);
    }
    for (const q of set.questions) {
      if (ids.has(q.id)) fail(`ID repetido: ${q.id}`);
      ids.add(q.id);
      const expected = set.part === 2 ? 3 : 4;
      if (q.options.length !== expected) fail(`${q.id}: ${q.options.length} opciones (se esperaban ${expected})`);
      q.options.forEach((o, i) => o.id !== letters[i] && fail(`${q.id}: opción ${i} debería ser ${letters[i]}`));
      if (!q.options.some((o) => o.id === q.answer)) fail(`${q.id}: respuesta ${q.answer} no existe`);
      if (new Set(q.options.map((o) => o.text)).size !== q.options.length) fail(`${q.id}: opciones repetidas`);
      if (q.explanation.length < 15) fail(`${q.id}: explicación muy corta`);
      if (set.part >= 3 && set.part !== 6 && !q.prompt) fail(`${q.id}: falta la pregunta`);
      if (q.prompt?.includes("[1]")) {
        const text = (set.passages ?? []).map((p) => p.body).join(" ");
        ["[1]", "[2]", "[3]", "[4]"].forEach((m) => !text.includes(m) && fail(`${q.id}: falta la marca ${m} en el texto`));
      }
      dist[q.answer]++;
      perPart[set.part] = (perPart[set.part] ?? 0) + 1;
    }
  }
  const total = Object.values(perPart).reduce((a, b) => a + b, 0);
  console.log(`\n${test.title}: ${total} preguntas`);
  console.log("  por parte:", Object.entries(perPart).map(([p, n]) => `P${p}=${n}`).join("  "));
  console.log("  respuestas:", Object.entries(dist).map(([l, n]) => `${l}=${n}`).join("  "));
}

// Oraciones repetidas entre simulacros (Part 2 y 5; en Part 3, 4 y 7 las preguntas genéricas se repiten como en el real)
const seenPrompts = new Map<string, string>();
for (const t of tests) for (const s of t.sets) for (const q of s.questions) {
  const key = q.prompt?.trim().toLowerCase();
  if (!key || (s.part !== 2 && s.part !== 5)) continue;
  if (seenPrompts.has(key)) fail(`${q.id}: misma pregunta que ${seenPrompts.get(key)}`);
  seenPrompts.set(key, q.id);
}

const allPrompts = new Set(
  tests.flatMap((t) => t.sets.flatMap((s) => s.questions.map((q) => q.prompt?.trim().toLowerCase()).filter(Boolean)))
);
const exIds = new Set<string>();
let exCount = 0;
const exerciseGroups = [...lessons.map((l) => l.exercises), ...practiceParts.map((p) => p.exercises)];
for (const group of exerciseGroups) {
  for (const ex of group) {
    exCount++;
    if (exIds.has(ex.id)) fail(`Ejercicio con ID repetido: ${ex.id}`);
    exIds.add(ex.id);
    if (ex.answer < 0 || ex.answer >= ex.options.length) fail(`${ex.id}: índice de respuesta inválido`);
    // Las preguntas de listening ("Why is the speaker calling?") son genéricas; lo que importa es el audio.
    if (!ex.audio && allPrompts.has(ex.prompt.trim().toLowerCase())) fail(`${ex.id}: repite una pregunta de los simulacros`);
    if (ex.image && !existsSync(join(process.cwd(), "public", ex.image))) fail(`${ex.id}: no existe public${ex.image}`);
  }
}
const words = vocabTopics.reduce((n, t) => n + t.words.length, 0);
for (const l of wordLists) {
  const seen = new Set<string>();
  for (const w of l.words) {
    if (!w.term || !w.es || !w.example) fail(`Lista ${l.slug}: palabra incompleta "${w.term}"`);
    if (seen.has(w.term)) fail(`Lista ${l.slug}: "${w.term}" está repetida`);
    seen.add(w.term);
  }
}
if (new Set(wordLists.map((l) => l.slug)).size !== wordLists.length) fail("Listas con slug repetido");
for (const t of vocabTopics) {
  const seen = new Set<string>();
  for (const w of t.words) {
    if (!w.term || !w.pos || !w.es || !w.example) fail(`Vocabulario ${t.slug}: palabra incompleta "${w.term}"`);
    if (seen.has(w.term)) fail(`Vocabulario ${t.slug}: "${w.term}" está repetida`);
    seen.add(w.term);
  }
}
for (const l of lessons)
  for (const b of l.blocks)
    if (b.type === "image" && !existsSync(join(process.cwd(), "public", b.src))) fail(`${l.slug}: no existe public${b.src}`);
const lessonSlugs = new Set(lessons.map((l) => l.slug));
for (const p of practiceParts) if (!lessonSlugs.has(p.lesson)) fail(`Práctica Part ${p.part}: la lección "${p.lesson}" no existe`);
const practiceCount = practiceParts.reduce((n, p) => n + p.exercises.length, 0);
console.log(`\nAprender: ${lessons.length} lecciones · Práctica: ${practiceCount} ejercicios · Total ejercicios: ${exCount} · Vocabulario: ${words} palabras`);

if (errors.length) {
  console.error(`\n✗ ${errors.length} problema(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("\n✓ Contenido válido");
