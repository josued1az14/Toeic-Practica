/**
 * Lista todas las frases que se pueden escuchar en la web (simulacros, exámenes completos,
 * ejercicios y vocabulario) con la voz de Kokoro que les toca.
 * Uso: npx tsx scripts/audio-manifest.ts > audio-jobs.json
 * Después: python3 scripts/generate-audio.py audio-jobs.json (lo hace GitHub Actions).
 */
import { allTests } from "../src/data/tests";
import { lessons } from "../src/data/lessons";
import { practiceParts } from "../src/data/practice";
import { vocabTopics } from "../src/data/vocabulary";
import { wordLists } from "../src/data/word-lists";
import { buildPages, SOUND_CHECK } from "../src/lib/exam";
import { labLines } from "../src/data/listening-lab";
import { exerciseLines, exerciseSpeakers } from "../src/lib/exercise-audio";
import { clipKey, voiceFor } from "../src/lib/tts-voices";
import type { AudioLine, Speaker } from "../src/lib/types";

// Copia de NARRATOR (speech.ts es solo para el navegador).
const NARRATOR: Speaker = { id: "narrator", label: "Narrator", accent: "US", gender: "female" };

/**
 * Prioridad (p): 0 exámenes y simulacros, 1 laboratorio y prueba de sonido, 2 ejercicios, 3 vocabulario.
 * Si Kokoro no alcanza a generar todo en una publicación, primero quedan listos los exámenes;
 * lo demás se completa en las siguientes (la caché guarda el avance).
 */
let priority = 0;
const jobs = new Map<string, { key: string; voice: string; text: string; p: number }>();
let missing = 0;

function add(lines: AudioLine[], speakers: Speaker[]) {
  for (const line of lines) {
    const speaker = speakers.find((s) => s.id === line.speaker);
    if (!speaker) {
      missing++;
      continue;
    }
    const voice = voiceFor(speaker);
    const key = clipKey(voice, line.text);
    const prev = jobs.get(key);
    jobs.set(key, { key, voice, text: line.text.trim(), p: Math.min(prev?.p ?? priority, priority) });
  }
}

for (const test of allTests) {
  if (test.section !== "listening") continue;
  for (const page of buildPages(test)) if (page.audio) add(page.audio, [...(page.speakers ?? []), NARRATOR]);
}
priority = 2;
for (const ex of [...lessons.flatMap((l) => l.exercises), ...practiceParts.flatMap((p) => p.exercises)]) {
  if (ex.audio) add(exerciseLines(ex.audio), [...exerciseSpeakers(ex.id), NARRATOR]);
}
priority = 3;
for (const topic of vocabTopics) {
  for (const w of topic.words) add([{ speaker: NARRATOR.id, text: `${w.term}. ${w.example}` }], [NARRATOR]);
}
// Listas del curso: palabra + ejemplo (estudiar) y palabra sola (dictado y botón de escuchar en la práctica).
for (const list of wordLists) {
  for (const w of list.words) {
    add([{ speaker: NARRATOR.id, text: `${w.term}. ${w.example}` }], [NARRATOR]);
    add([{ speaker: NARRATOR.id, text: w.term }], [NARRATOR]);
  }
}

priority = 1;
add([{ speaker: NARRATOR.id, text: SOUND_CHECK }], [NARRATOR]);
// Laboratorio de listening: cada frase con su hablante (acento y voz).
for (const l of labLines) add([{ speaker: l.speaker.id, text: l.text }], [l.speaker]);

const list = [...jobs.values()].sort((a, b) => a.voice.localeCompare(b.voice) || a.key.localeCompare(b.key));
process.stdout.write(JSON.stringify(list, null, 1));
const chars = list.reduce((n, j) => n + j.text.length, 0);
console.error(`${list.length} frases · ${chars} caracteres · ${new Set(list.map((j) => j.voice)).size} voces${missing ? ` · ${missing} sin hablante` : ""}`);
