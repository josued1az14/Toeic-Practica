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
        audio: buildAudio(set, questions, numbers, gi),
        // cada página (conversación o pregunta de Part 2) suena con otras voces
        speakers: set.speakers ? assignVoices(set.speakers, `${set.id}-${gi}`) : undefined,
      });
    });
  });
  return pages;
}

function buildAudio(set: QuestionSet, questions: Question[], numbers: number[], groupIndex: number): AudioLine[] | undefined {
  const sp = set.speakers ?? [];
  if (set.part === 1) {
    const voice = sp[0]?.id ?? NARRATOR_ID;
    const q = questions[0];
    return [
      { speaker: NARRATOR_ID, text: `Number ${numbers[0]}. Look at the picture marked number ${numbers[0]} in your test book.` },
      ...q.options.map((o) => ({ speaker: voice, text: `${o.id}. ${o.text}` })),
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
      { speaker: asker, text: q.prompt ?? "" },
      ...q.options.map((o) => ({ speaker: responder, text: `${o.id}. ${o.text}` })),
    ];
  }
  if ((set.part === 3 || set.part === 4) && set.script) {
    const kind = set.part === 3 ? "conversation" : "talk";
    return [
      {
        speaker: NARRATOR_ID,
        text: `Questions ${numbers[0]} through ${numbers[numbers.length - 1]} refer to the following ${kind}.`,
      },
      ...set.script,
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
