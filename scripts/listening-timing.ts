/**
 * AU-01 · Mide cuánto dura el Listening estricto de cada examen independiente con los MP3 reales:
 * suma la duración de cada audio (ffprobe) y las pausas que aplica el reproductor
 * (pauseAfter de cada línea, o 450 ms entre líneas). Escribe public/audio/timing.json.
 * Se ejecuta en GitHub Actions después de generar el audio.
 */
import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { allTests, fullExams } from "../src/data/tests";
import { buildPages } from "../src/lib/exam";
import { clipKey, voiceFor } from "../src/lib/tts-voices";
import type { Speaker } from "../src/lib/types";

// Copia de NARRATOR (speech.ts es solo para el navegador).
const NARRATOR: Speaker = { id: "narrator", label: "Narrator", accent: "US", gender: "female" };

const DEFAULT_PAUSE = 450;
const cache = new Map<string, number>();
function seconds(file: string): number {
  if (!cache.has(file)) {
    const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString();
    cache.set(file, parseFloat(out));
  }
  return cache.get(file)!;
}

const report: Record<string, unknown> = { measuredAt: new Date().toISOString(), tolerance: "43–47 min" };
const tests = [...fullExams.filter((f) => f.independent).map((f) => f.listening), ...allTests.filter((t) => t.id === "diag-listening")];
for (const test of tests) {
  const byPart: Record<number, number> = {};
  let speech = 0;
  let silence = 0;
  let missing = 0;
  let longestSilence = 0;
  for (const page of buildPages(test)) {
    if (!page.audio) continue;
    const speakers = [...(page.speakers ?? []), NARRATOR];
    for (const line of page.audio) {
      const sp = speakers.find((s) => s.id === line.speaker)!;
      const file = `public/audio/${clipKey(voiceFor(sp), line.text)}.mp3`;
      const pause = (line.pauseAfter ?? DEFAULT_PAUSE) / 1000;
      const d = existsSync(file) ? seconds(file) : (missing++, 0);
      speech += d;
      silence += pause;
      longestSilence = Math.max(longestSilence, pause);
      byPart[page.set.part] = (byPart[page.set.part] ?? 0) + d + pause;
    }
  }
  const total = speech + silence;
  report[test.id] = {
    minutes: +(total / 60).toFixed(1),
    speechMinutes: +(speech / 60).toFixed(1),
    pauseMinutes: +(silence / 60).toFixed(1),
    longestPauseSeconds: longestSilence,
    missingClips: missing,
    byPartMinutes: Object.fromEntries(Object.entries(byPart).map(([p, s]) => [p, +(s / 60).toFixed(1)])),
  };
  console.log(test.id, JSON.stringify(report[test.id]));
}
writeFileSync("public/audio/timing.json", JSON.stringify(report, null, 1));
