import type { Lesson, LessonBlock } from "@/lib/types";
import { strategyLessons as baseStrategies } from "./strategies";
import { grammarLessons as baseGrammar } from "./grammar";
import { moreGrammarLessons, moreStrategyLessons } from "./more";
import { tenseLessons } from "./tenses";
import { coreGrammarLessons } from "./core-grammar";

/** Ilustraciones de cada lección (public/images, generadas con scripts/generate-images.py). */
const LESSON_IMAGES: Record<string, { src: string; alt: string; caption?: string }> = {
  "part-1-fotografias": { src: "/photos/part1-office.jpg", alt: "Mujer escribiendo en el teclado de una computadora en su escritorio", caption: "Correcta: She's typing on a keyboard. Trampa: She's closing a window (la ventana está, pero nadie la cierra)." },
  "part-2-pregunta-respuesta": { src: "/images/lesson-part2.svg", alt: "Palabras interrogativas y el tipo de respuesta que piden" },
  "part-3-4-conversaciones": { src: "/images/lesson-part34.svg", alt: "Dónde están las respuestas en el audio: inicio, centro y final" },
  "part-5-oraciones": { src: "/images/lesson-wordforms.svg", alt: "Familia de palabras: decide, decision, decisive, decisively" },
  "part-6-textos": { src: "/images/lesson-connectors.svg", alt: "Conectores con oración o con sustantivo" },
  "part-7-lectura": { src: "/images/lesson-part7.svg", alt: "Textos simples, dobles y triples en Part 7" },
  "manejo-del-tiempo": { src: "/images/lesson-time.svg", alt: "Reparto de los 75 minutos de Reading" },
  "trampas-comunes": { src: "/photos/l3-restaurant.jpg", alt: "Restaurante vacío con mesas puestas", caption: "Sin personas en la foto: 'Tables have been set' ✓ · 'A waiter is clearing a table' ✗" },
  "plan-de-estudio": { src: "/images/lesson-plan.svg", alt: "Plan de estudio de cuatro semanas" },
  "tipos-de-palabra": { src: "/images/lesson-wordforms.svg", alt: "Familia de palabras: decide, decision, decisive, decisively" },
  "tiempos-verbales": { src: "/images/lesson-tenses.svg", alt: "Línea de tiempo de los tiempos verbales" },
  preposiciones: { src: "/images/lesson-prepositions.svg", alt: "At, on, in, y la diferencia entre by y until" },
  conectores: { src: "/images/lesson-connectors.svg", alt: "Conectores con oración o con sustantivo" },
  "voz-pasiva": { src: "/images/lesson-passive.svg", alt: "De voz activa a voz pasiva" },
  "comparativos-superlativos": { src: "/images/lesson-comparatives.svg", alt: "Fast, faster, the fastest" },
  "tiempos-presentes": { src: "/images/lesson-present.svg", alt: "Línea de tiempo de los 4 tiempos presentes" },
  "tiempos-pasados": { src: "/images/lesson-past.svg", alt: "Línea de tiempo de los 4 tiempos pasados" },
  "tiempos-futuros": { src: "/images/lesson-future.svg", alt: "Línea de tiempo de los 4 tiempos futuros" },
  "perfecto-vs-pasado": { src: "/images/lesson-past.svg", alt: "Línea de tiempo: pasado terminado frente a pasado que llega hasta hoy" },
  "partes-de-la-oracion": { src: "/images/lesson-parts.svg", alt: "Sustantivo, verbo, adjetivo y adverbio en una oración" },
  pronombres: { src: "/images/lesson-pronouns.svg", alt: "Dónde va cada pronombre: sujeto, objeto, posesivo y reflexivo" },
  "gerundio-infinitivo": { src: "/images/lesson-gerund.svg", alt: "Verbos que llevan -ing y verbos que llevan to + verbo" },
  "pronombres-relativos": { src: "/images/lesson-relatives.svg", alt: "Who, which, whose y where" },
  "concordancia-sujeto-verbo": { src: "/images/lesson-agreement.svg", alt: "Encontrar el sujeto real para elegir el verbo" },
  condicionales: { src: "/images/lesson-conditionals.svg", alt: "Tipos de oraciones condicionales" },
  "palabras-que-confunden": { src: "/images/lesson-confusing.svg", alt: "Parejas de palabras que se confunden" },
};

/** Inserta la ilustración después del primer párrafo de la lección. */
function withImage(lesson: Lesson): Lesson {
  const img = LESSON_IMAGES[lesson.slug];
  if (!img) return lesson;
  const block: LessonBlock = { type: "image", ...img };
  const at = lesson.blocks[0]?.type === "p" ? 1 : 0;
  return { ...lesson, blocks: [...lesson.blocks.slice(0, at), block, ...lesson.blocks.slice(at)] };
}

export const strategyLessons = [...baseStrategies, ...moreStrategyLessons].map(withImage);
export const grammarLessons = [...tenseLessons, ...coreGrammarLessons, ...baseGrammar, ...moreGrammarLessons].map(withImage);
export const lessons = [...strategyLessons, ...grammarLessons];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);

/** Imagen principal de una lección (para miniaturas). */
export const lessonImage = (slug: string) => LESSON_IMAGES[slug];
