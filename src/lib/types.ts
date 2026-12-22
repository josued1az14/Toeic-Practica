// Tipos del contenido. Este archivo no importa nada externo para que
// el script de verificación (scripts/check-content.ts) pueda usarlo sin dependencias.

export type Choice = "A" | "B" | "C" | "D";
export type Part = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Section = "listening" | "reading";
export type Accent = "US" | "GB" | "AU" | "CA";

export interface Option {
  id: Choice;
  text: string;
}

export interface Question {
  id: string;
  /** Pregunta escrita. En Part 2 es la pregunta que se escucha (no se muestra en modo examen). En Part 1 no existe. */
  prompt?: string;
  options: Option[];
  answer: Choice;
  /** Explicación en español, visible al terminar. */
  explanation: string;
  /** Habilidad que evalúa: ayuda a agrupar errores. */
  skill: string;
}

export interface Speaker {
  id: string;
  label: string; // "Man", "Woman", "Man 2"
  accent: Accent;
  gender: "male" | "female";
  /** Voz de Kokoro asignada (la pone assignVoices); sin ella se usa la predeterminada. */
  voice?: string;
}

export interface AudioLine {
  speaker: string; // Speaker.id
  text: string;
  /** Silencio después de la línea en el simulacro estricto (ms), p. ej. 8 s para responder en Part 3 y 4. */
  pauseAfter?: number;
}

export interface Passage {
  /** "E-mail", "Article", "Text-message chain"... */
  kind: string;
  /** Encabezado (To/From/Subject, título del anuncio, etc.) */
  header?: string[];
  /**
   * Cuerpo. Párrafos separados por línea en blanco.
   * Part 6: {{1}} {{2}}… marcan el espacio de la pregunta 1, 2… del set.
   * Part 7: [1] [2] [3] [4] marcan posiciones para preguntas de insertar oración.
   * Tablas: líneas que empiezan con "|" separadas por "|".
   */
  body: string;
}

export interface QuestionSet {
  id: string;
  part: Part;
  /** "Questions refer to the following e-mail." — se numera automáticamente */
  intro?: string;
  passages?: Passage[];
  /** Part 1: ruta a la imagen en /public */
  image?: string;
  imageAlt?: string;
  speakers?: Speaker[];
  /** Part 3 y 4: guion del audio */
  script?: AudioLine[];
  questions: Question[];
}

export interface Test {
  id: string;
  title: string;
  section: Section;
  description: string;
  /** Minutos (solo Reading tiene cronómetro). */
  minutes: number;
  /** "challenge" = Desafío 900, "full" = examen completo de 100 preguntas por sección. */
  variant?: "standard" | "challenge" | "full" | "exam";
  sets: QuestionSet[];
}

/* ---------- Aprender ---------- */

export type LessonBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "tip"; text: string }
  | { type: "warning"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "example";
      title?: string;
      sentence: string;
      options?: string[];
      answer: string;
      steps: string[];
    };

export interface Exercise {
  id: string;
  prompt: string;
  /** Texto que se escucha (ejercicios de listening). */
  audio?: string;
  /** Imagen (ruta en /public), por ejemplo la foto de Part 1. */
  image?: string;
  imageAlt?: string;
  options: string[];
  answer: number; // índice en options
  explanation: string;
  /** Puntaje meta en Práctica (todo es nivel TOEIC): 600 directas, 785 paráfrasis y trampas, 900 inferencias y gráficos. */
  level?: 600 | 785 | 900;
  /** Habilidad (misma etiqueta que en los exámenes): sirve para dar un ejercicio nuevo tras un error. */
  skill?: string;
  /** Por qué cada opción es correcta o no (mismo orden que options). Se muestra al responder. */
  notes?: string[];
}

export interface Lesson {
  slug: string;
  category: "estrategia" | "gramatica";
  title: string;
  summary: string;
  parts?: Part[];
  blocks: LessonBlock[];
  exercises: Exercise[];
}

export interface VocabWord {
  term: string;
  pos: "noun" | "verb" | "adjective" | "adverb" | "phrase";
  es: string;
  example: string;
}

export interface VocabTopic {
  slug: string;
  title: string;
  words: VocabWord[];
}
