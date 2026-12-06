import { z } from "zod";

/* =========================================================
   1) Esquemas del CONTENIDO
   Validan los bancos de preguntas al cargarlos. Si alguien agrega
   una pregunta con una respuesta que no existe, Zod lo dice
   con un mensaje claro, sin if/else.
   ========================================================= */

const choice = z.enum(["A", "B", "C", "D"]);

const option = z.object({ id: choice, text: z.string().min(1) });

const question = z
  .object({
    id: z.string().min(1),
    prompt: z.string().optional(),
    options: z.array(option).min(3).max(4),
    answer: choice,
    explanation: z.string().min(10, "Cada pregunta necesita una explicación"),
    skill: z.string().min(1),
  })
  .refine((q) => q.options.some((o) => o.id === q.answer), {
    message: "La respuesta correcta no está entre las opciones",
    path: ["answer"],
  });

const speaker = z.object({
  id: z.string(),
  label: z.string(),
  accent: z.enum(["US", "GB", "AU", "CA"]),
  gender: z.enum(["male", "female"]),
});

const questionSet = z.object({
  id: z.string(),
  part: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6), z.literal(7)]),
  intro: z.string().optional(),
  passages: z
    .array(z.object({ kind: z.string(), header: z.array(z.string()).optional(), body: z.string() }))
    .optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  speakers: z.array(speaker).optional(),
  script: z.array(z.object({ speaker: z.string(), text: z.string() })).optional(),
  questions: z.array(question).min(1),
});

export const testSchema = z.object({
  id: z.string(),
  title: z.string(),
  section: z.enum(["listening", "reading"]),
  description: z.string(),
  minutes: z.number().positive(),
  sets: z.array(questionSet).min(1),
});

/* =========================================================
   2) Esquemas de FORMULARIOS (React Hook Form + zodResolver)
   ========================================================= */

export const examConfigSchema = z.object({
  testId: z.string().min(1, "Elige un simulacro"),
  mode: z.enum(["examen", "practica"]),
  timer: z.boolean(),
  voiceRate: z.enum(["0.85", "0.95", "1"]),
});
export type ExamConfig = z.infer<typeof examConfigSchema>;

/** Campo de texto que debe contener un número entero entre min y max. */
const intField = (min: number, max: number, maxMsg: string) =>
  z
    .string()
    .trim()
    .min(1, "Escribe un número")
    .transform(Number)
    .pipe(
      z
        .number({ error: "Escribe un número" })
        .int("Debe ser un número entero")
        .min(min, `Mínimo ${min}`)
        .max(max, maxMsg)
    );

export const scoreEstimatorSchema = z.object({
  listening: intField(0, 100, "Máximo 100 respuestas correctas"),
  reading: intField(0, 100, "Máximo 100 respuestas correctas"),
});
export type ScoreEstimatorInput = z.input<typeof scoreEstimatorSchema>;
export type ScoreEstimatorOutput = z.output<typeof scoreEstimatorSchema>;

export const goalSchema = z.object({
  target: intField(10, 990, "El puntaje máximo del TOEIC es 990").refine(
    (n) => n % 5 === 0,
    "Los puntajes del TOEIC van de 5 en 5"
  ),
  examDate: z.string().optional(),
});
export type GoalInput = z.input<typeof goalSchema>;
export type GoalOutput = z.output<typeof goalSchema>;
