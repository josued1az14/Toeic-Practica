import { assignVoices } from "./tts-voices";
import type { AudioLine, Part, Question, QuestionSet, Speaker, Test } from "./types";

export const PART_NAMES: Record<Part, string> = {
  1: "Photographs",
  2: "Question-Response",
  3: "Conversations",
  4: "Talks",
  5: "Incomplete Sentences",
  6: "Text Completion",
  7: "Reading Comprehension",
};

export const NARRATOR_ID = "narrator";

/** Una "página" del examen: lo que se ve en pantalla a la vez. */
export interface ExamPage {
  key: string;
  set: QuestionSet;
  questions: Question[];
  /** número de pregunta (1–200) de cada pregunta en la página */
  numbers: number[];
  audio?: AudioLine[];
  speakers?: Speaker[];
}

const startNumber = (test: Test) => (test.section === "listening" ? 1 : 101);

/** Part 2 y Part 5 se muestran pregunta por pregunta; el resto, por set. */
export function buildPages(test: Test): ExamPage[] {
  let n = startNumber(test);
  const pages: ExamPage[] = [];

  test.sets.forEach((set) => {
    const split = set.part === 2 || set.part === 5;
    const groups = split ? set.questions.map((q) => [q]) : [set.questions];

    groups.forEach((questions, gi) => {
      const numbers = questions.map(() => n++);
      pages.push({
        key: `${set.id}-${gi}`,
        set,
        questions,
        numbers,
        audio: withOpening(pages.length === 0 && test.section === "listening", withIntro(set, gi, buildAudio(set, questions, numbers, gi))),
        // cada página (conversación o pregunta de Part 2) suena con otras voces
        speakers: set.speakers ? assignVoices(set.speakers, `${set.id}-${gi}`) : undefined,
      });
    });
  });
  return pages;
}

/** Tiempo para responder después de cada pregunta, como en el examen real. */
export const ANSWER_PAUSE = { short: 5000, group: 8000 };
/** Silencios entre opciones habladas (Part 1 y 2) y alrededor de cada conversación o charla. */
export const GAP = { option: 2000, beforeScript: 2000, afterScript: 2000 };

/** Apertura del Listening (palabras propias, no el texto de ETS). */
export const LISTENING_OPENING =
  "Listening test. In this section, you will show how well you understand spoken English. The Listening section lasts about forty-five minutes and has four parts, with directions before each part. Mark all of your answers on the separate answer sheet.";

function withOpening(first: boolean, audio?: AudioLine[]): AudioLine[] | undefined {
  if (!first || !audio) return audio;
  return [{ speaker: NARRATOR_ID, text: LISTENING_OPENING, pauseAfter: GAP.beforeScript }, ...audio];
}

/** Las instrucciones de la parte se narran al inicio de su primera página. */
function withIntro(set: QuestionSet, groupIndex: number, audio?: AudioLine[]): AudioLine[] | undefined {
  if (!audio || !set.intro || groupIndex > 0 || set.part > 4) return audio;
  return [{ speaker: NARRATOR_ID, text: set.intro, pauseAfter: GAP.beforeScript }, ...audio];
}

function buildAudio(set: QuestionSet, questions: Question[], numbers: number[], groupIndex: number): AudioLine[] | undefined {
  const sp = set.speakers ?? [];
  if (set.part === 1) {
    const voice = sp[0]?.id ?? NARRATOR_ID;
    const q = questions[0];
    return [
      { speaker: NARRATOR_ID, text: `Number ${numbers[0]}. Look at the picture marked number ${numbers[0]} in your test book.` },
      ...q.options.map((o, i, all) => ({ speaker: voice, text: `${o.id}. ${o.text}`, pauseAfter: i === all.length - 1 ? ANSWER_PAUSE.short : GAP.option })),
    ];
  }
  if (set.part === 2) {
    // se alternan dos parejas de voces: q1/r1 y q2/r2
    const pair = groupIndex % 2 === 0 ? 1 : 2;
    const asker = sp.find((s) => s.id === `q${pair}`)?.id ?? sp[0]?.id ?? NARRATOR_ID;
    const responder = sp.find((s) => s.id === `r${pair}`)?.id ?? sp[1]?.id ?? NARRATOR_ID;
    const q = questions[0];
    return [
      { speaker: NARRATOR_ID, text: `Number ${numbers[0]}.` },
      { speaker: asker, text: q.prompt ?? "", pauseAfter: GAP.option },
      ...q.options.map((o, i, all) => ({ speaker: responder, text: `${o.id}. ${o.text}`, pauseAfter: i === all.length - 1 ? ANSWER_PAUSE.short : GAP.option })),
    ];
  }
  if ((set.part === 3 || set.part === 4) && set.script) {
    const kind = set.part === 3 ? "conversation" : "talk";
    return [
      {
        speaker: NARRATOR_ID,
        text: `Questions ${numbers[0]} through ${numbers[numbers.length - 1]} refer to the following ${kind}.`,
        pauseAfter: GAP.beforeScript,
      },
      ...set.script.map((l, i, all) => (i === all.length - 1 ? { ...l, pauseAfter: GAP.afterScript } : l)),
      // El narrador lee cada pregunta y deja 8 segundos para responder (como ETS).
      ...questions.map((q, i) => ({ speaker: NARRATOR_ID, text: `Number ${numbers[i]}. ${q.prompt ?? ""}`.trim(), pauseAfter: ANSWER_PAUSE.group })),
    ];
  }
  return undefined;
}

/** Busca una pregunta en todos los simulacros (para la página de errores). */
export function findQuestion(tests: Test[], questionId: string) {
  for (const test of tests) {
    const pages = buildPages(test);
    for (const page of pages) {
      const i = page.questions.findIndex((q) => q.id === questionId);
      if (i >= 0) return { test, page, question: page.questions[i], number: page.numbers[i] };
    }
  }
  return null;
}

export function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

/** Prueba de sonido antes del Listening estricto (también está en el manifiesto de audio). */
export const SOUND_CHECK = "This is a sound check. If you can hear this clearly, you are ready to begin.";
