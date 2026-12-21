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
import { fullExams, tests } from "../src/data/tests";
import { diagnosticTests } from "../src/data/diagnostic";
import type { Test } from "../src/lib/types";
import { lessons } from "../src/data/lessons";
import { vocabTopics } from "../src/data/vocabulary";
import { practiceParts } from "../src/data/practice";
import { exerciseBatches } from "../src/data/practice-bank";
import { vocabBatches } from "../src/data/vocab-bank";
import { parseWords } from "../src/data/vocabulary-extra";
import { exampleUsesTerm, exerciseSignals, norm, questionSignals } from "./lib/item-checks";

const errors: string[] = [];
let legacyWarnings = 0;
const fail = (msg: string) => errors.push(msg);
const ids = new Set<string>();
const letters = ["A", "B", "C", "D"];

const independent = fullExams.filter((f) => f.independent).flatMap((f) => [f.listening, f.reading]);
const checked: Test[] = [...tests, ...independent, ...diagnosticTests];

for (const test of checked) {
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
  if (test.variant === "exam") checkEtsDistribution(test);
  // Calidad por ítem: bloquea en exámenes independientes y diagnóstico; en los simulacros viejos solo se cuenta
  const strict = test.variant === "exam" || test.id.startsWith("diag-");
  for (const set of test.sets)
    for (const q of set.questions) {
      const sig = questionSignals(q, set);
      if (!sig.length) continue;
      if (strict) fail(`${q.id}: ${sig.join("; ")}`);
      else legacyWarnings++;
    }
  checkAnswerPatterns(test);
  console.log(`\n${test.title}: ${total} preguntas`);
  console.log("  por parte:", Object.entries(perPart).map(([p, n]) => `P${p}=${n}`).join("  "));
  console.log("  respuestas:", Object.entries(dist).map(([l, n]) => `${l}=${n}`).join("  "));
}

/**
 * EX-01: un examen de 100 preguntas por sección solo se publica con la distribución de ETS.
 * Listening: P1 6 · P2 25 · P3 39 (13 conversaciones de 3) · P4 30 (10 charlas de 3).
 * Reading: P5 30 · P6 16 (4 textos de 4) · P7 54 = 10 textos individuales (29 preguntas) + 5 grupos de 2–3 textos con 5.
 */
function checkEtsDistribution(test: Test) {
  const sets = (p: number) => test.sets.filter((s) => s.part === p);
  const n = (p: number) => sets(p).reduce((a, s) => a + s.questions.length, 0);
  const expect = (cond: boolean, msg: string) => !cond && fail(`${test.id} (EX-01): ${msg}`);
  if (test.section === "listening") {
    expect(n(1) === 6 && sets(1).length === 6, `Part 1 debe tener 6 fotos (tiene ${n(1)})`);
    expect(n(2) === 25, `Part 2 debe tener 25 (tiene ${n(2)})`);
    expect(n(3) === 39 && sets(3).length === 13 && sets(3).every((s) => s.questions.length === 3), `Part 3 debe tener 13 conversaciones de 3 (tiene ${sets(3).length} con ${n(3)})`);
    expect(n(4) === 30 && sets(4).length === 10 && sets(4).every((s) => s.questions.length === 3), `Part 4 debe tener 10 charlas de 3 (tiene ${sets(4).length} con ${n(4)})`);
  } else {
    expect(n(5) === 30, `Part 5 debe tener 30 (tiene ${n(5)})`);
    expect(n(6) === 16 && sets(6).length === 4 && sets(6).every((s) => s.questions.length === 4), `Part 6 debe tener 4 textos de 4 (tiene ${sets(6).length} con ${n(6)})`);
    const single = sets(7).filter((s) => (s.passages ?? []).length === 1);
    const multi = sets(7).filter((s) => (s.passages ?? []).length >= 2);
    const singleQ = single.reduce((a, s) => a + s.questions.length, 0);
    expect(single.length === 10 && singleQ === 29, `Part 7 debe tener 10 textos individuales con 29 preguntas (tiene ${single.length} con ${singleQ})`);
    expect(multi.length === 5 && multi.every((s) => s.questions.length === 5), `Part 7 debe tener 5 grupos múltiples de 5 (tiene ${multi.length})`);
    const doubles = multi.filter((s) => s.passages!.length === 2).length;
    expect(doubles === 2 && multi.length - doubles === 3, `Part 7 debe tener 2 dobles y 3 triples (tiene ${doubles} dobles)`);
  }
}

/** EV-05: la clave no debe tener ciclos (AB AB AB, ABC ABC ABC, ABCD ABCD ABCD) ni rachas largas de la misma letra. */
function checkAnswerPatterns(test: Test) {
  const key = test.sets.flatMap((s) => s.questions.map((q) => q.answer)).join("");
  for (const k of [2, 3, 4]) {
    for (let i = 0; i + 3 * k <= key.length; i++) {
      const chunk = key.slice(i, i + k);
      if (new Set(chunk).size === k && key.slice(i, i + 3 * k) === chunk.repeat(3)) {
        fail(`${test.id} (EV-05): ciclo ${chunk} repetido 3 veces desde la pregunta ${i + 1}`);
        break;
      }
    }
  }
  const run = key.match(/(.)\1{4,}/);
  if (run) fail(`${test.id} (EV-05): ${run[0].length} respuestas "${run[1]}" seguidas`);
}

/**
 * EX-02: los exámenes independientes no comparten nada con ningún otro banco.
 * Se comparan ítems completos (pregunta + opciones), oraciones de Part 2 y 5, líneas de audio,
 * textos de lectura e imágenes. El reporte debe salir vacío.
 */
{
  const norm = (t: string) => t.toLowerCase().replace(/\s+/g, " ").trim();
  type Bank = { name: string; keys: Set<string> };
  const keysOf = (ts: Test[]) => {
    const keys = new Set<string>();
    for (const t of ts)
      for (const s of t.sets) {
        if (s.image) keys.add(`img:${s.image}`);
        for (const l of s.script ?? []) keys.add(`line:${norm(l.text)}`);
        for (const p of s.passages ?? []) if (p.kind !== "Graphic") keys.add(`text:${norm(p.body)}`);
        for (const q of s.questions) {
          keys.add(`item:${norm(q.prompt ?? "")}|${q.options.map((o) => norm(o.text)).join("|")}`);
          if (q.prompt && (s.part === 2 || s.part === 5)) keys.add(`sentence:${norm(q.prompt)}`);
        }
      }
    return keys;
  };
  const exerciseKeys = new Set<string>();
  for (const ex of [...lessons.flatMap((l) => l.exercises), ...practiceParts.flatMap((p) => p.exercises)]) {
    exerciseKeys.add(`sentence:${norm(ex.prompt)}`);
    if (ex.audio) exerciseKeys.add(`line:${norm(ex.audio)}`);
    if (ex.image) exerciseKeys.add(`img:${ex.image}`);
  }
  const banks: Bank[] = [
    { name: "simulacros", keys: keysOf(tests) },
    { name: "Aprender y Práctica", keys: exerciseKeys },
    ...fullExams.filter((f) => f.independent).map((f) => ({ name: f.title, keys: keysOf([f.listening, f.reading]) })),
    { name: "diagnóstico", keys: keysOf(diagnosticTests) },
  ];
  const report: string[] = [];
  for (const own of banks.filter((b) => b.name !== "simulacros" && b.name !== "Aprender y Práctica")) {
    for (const other of banks) {
      if (other === own) continue;
      for (const k of own.keys) if (other.keys.has(k)) report.push(`${own.name} comparte con ${other.name}: ${k.slice(0, 90)}`);
    }
  }
  console.log(`\nReporte de cruce entre bancos (EX-02): ${report.length ? report.length + " coincidencias" : "vacío"}`);
  report.forEach((r) => fail(r));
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


// ---------- Bancos nuevos (pasos 10–19): reglas más estrictas que el contenido anterior ----------
{
  // Vocabulario: sin repetidos en todo el sitio, campos completos y ejemplo que use la palabra
  const legacyTerms = new Map<string, string>();
  for (const t of vocabTopics) for (const w of t.words) if (!legacyTerms.has(norm(w.term))) legacyTerms.set(norm(w.term), t.slug);
  const bankTerms = new Set<string>();
  for (const b of vocabBatches)
    for (const t of b.topics)
      for (const w of parseWords(t.words)) {
        const key = norm(w.term);
        if (!w.term || !w.pos || !w.es || !w.example) fail(`${b.id}/${t.slug}: palabra incompleta "${w.term}"`);
        if (bankTerms.has(key)) fail(`${b.id}/${t.slug}: "${w.term}" repetida en el banco`);
        bankTerms.add(key);
        if (w.example && !exampleUsesTerm(w.term, w.example)) fail(`${b.id}/${t.slug}: el ejemplo de "${w.term}" no usa la palabra`);
        if (w.example && w.example.split(/\s+/).length < 6) fail(`${b.id}/${t.slug}: ejemplo muy corto para "${w.term}"`);
      }
  // Ejercicios del banco: habilidad obligatoria y sin pistas de longitud
  for (const b of exerciseBatches)
    for (const list of Object.values(b.exercises))
      for (const ex of list ?? []) {
        if (!ex.skill) fail(`${ex.id}: falta la habilidad (skill)`);
        const sig = exerciseSignals(ex);
        if (sig.length) fail(`${ex.id}: ${sig.join("; ")}`);
      }
}
console.log(`\nContenido anterior con señales de calidad (no bloquea): ${legacyWarnings}`);

if (errors.length) {
  console.error(`\n✗ ${errors.length} problema(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("\n✓ Contenido válido");
