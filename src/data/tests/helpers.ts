import type { Choice, Option, Passage, Question, QuestionSet, Speaker } from "@/lib/types";

/**
 * Atajos para escribir simulacros de forma compacta.
 * Regla: las explicaciones nunca mencionan letras (A, B, C…) para que se puedan reordenar opciones.
 */

const L = ["A", "B", "C", "D"] as const;

export const opts = (...texts: string[]): Option[] => texts.map((text, i) => ({ id: L[i], text }));

export const q = (
  id: string,
  prompt: string | undefined,
  options: string[],
  answer: Choice,
  skill: string,
  explanation: string
): Question => ({ id, ...(prompt ? { prompt } : {}), options: opts(...options), answer, skill, explanation });

export const psg = (kind: string, body: string, header?: string[]): Passage => ({ kind, body, ...(header ? { header } : {}) });

/* ---------- Voces ---------- */
const sp = (id: string, label: string, accent: Speaker["accent"], gender: Speaker["gender"]): Speaker => ({ id, label, accent, gender });

export const V = {
  W_US: sp("w", "Woman", "US", "female"),
  W_GB: sp("w", "Woman", "GB", "female"),
  W_AU: sp("w", "Woman", "AU", "female"),
  W_CA: sp("w", "Woman", "CA", "female"),
  M_US: sp("m", "Man", "US", "male"),
  M_GB: sp("m", "Man", "GB", "male"),
  M_AU: sp("m", "Man", "AU", "male"),
  M_CA: sp("m", "Man", "CA", "male"),
  M2_CA: sp("m2", "Man 2", "CA", "male"),
  M2_GB: sp("m2", "Man 2", "GB", "male"),
  W2_US: sp("w2", "Woman 2", "US", "female"),
  W2_AU: sp("w2", "Woman 2", "AU", "female"),
};

/** Part 2: dos parejas de voces que se alternan (q1/r1 y q2/r2). */
export const P2_VOICES: Speaker[] = [
  sp("q1", "Woman", "US", "female"),
  sp("r1", "Man", "GB", "male"),
  sp("q2", "Man", "AU", "male"),
  sp("r2", "Woman", "CA", "female"),
];

/* ---------- Instrucciones oficiales (formato) ---------- */
export const INTRO = {
  p1: "Part 1. In this part of the test, each question comes with a photograph in your test book. You will hear four short statements about the photograph. Choose the statement that best describes what you see, and mark your answer on your answer sheet. The statements are not printed, and you will hear them only once.",
  p2: "Part 2. In this part, you will hear a question or a statement, followed by three possible responses. Choose the response that best fits the question or statement, and mark it on your answer sheet. Nothing is printed in your test book, and each item is spoken only once.",
  p3: "Part 3. In this part, you will hear short conversations between two or more people. After each conversation, you will hear three questions about it. The questions and answer choices are printed in your test book. Choose the best answer to each question and mark it on your answer sheet. The conversations are spoken only once.",
  p4: "Part 4. In this part, you will hear short talks given by one speaker, such as announcements, messages, and reports. After each talk, you will hear three questions about it. The questions and answer choices are printed in your test book. Choose the best answer and mark it on your answer sheet. The talks are spoken only once.",
  p5: "A word or phrase is missing in each of the sentences below. Four answer choices are given below each sentence. Select the best answer to complete the sentence.",
  p6: "Read the text that follows. A word, phrase, or sentence is missing in parts of the text. Select the best answer to complete the text.",
};

/* ---------- Constructores de sets ---------- */
export const photo = (id: string, image: string, imageAlt: string, speaker: Speaker, question: Question, first = false): QuestionSet => ({
  id,
  part: 1,
  ...(first ? { intro: INTRO.p1 } : {}),
  image,
  imageAlt,
  speakers: [speaker],
  questions: [question],
});

export const questionResponse = (id: string, questions: Question[]): QuestionSet => ({
  id,
  part: 2,
  intro: INTRO.p2,
  speakers: P2_VOICES,
  questions,
});

export const convo = (id: string, speakers: Speaker[], lines: [string, string][], questions: Question[], intro?: string): QuestionSet => ({
  id,
  part: 3,
  ...(intro ? { intro } : {}),
  speakers,
  script: lines.map(([speaker, text]) => ({ speaker, text })),
  questions,
});

export const talk = (id: string, speaker: Speaker, text: string, questions: Question[], intro?: string): QuestionSet => ({
  id,
  part: 4,
  ...(intro ? { intro } : {}),
  speakers: [speaker],
  script: [{ speaker: speaker.id, text }],
  questions,
});

export const sentences = (id: string, questions: Question[]): QuestionSet => ({ id, part: 5, intro: INTRO.p5, questions });

export const textCompletion = (id: string, passage: Passage, questions: Question[]): QuestionSet => ({
  id,
  part: 6,
  intro: INTRO.p6,
  passages: [passage],
  questions,
});

export const reading = (id: string, intro: string, passages: Passage[], questions: Question[]): QuestionSet => ({
  id,
  part: 7,
  intro,
  passages,
  questions,
});

/** Para las preguntas de insertar oración en Part 7. */
export const POSITIONS = ["[1]", "[2]", "[3]", "[4]"];
