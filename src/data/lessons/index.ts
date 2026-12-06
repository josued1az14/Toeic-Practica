import { strategyLessons as baseStrategies } from "./strategies";
import { grammarLessons as baseGrammar } from "./grammar";
import { moreGrammarLessons, moreStrategyLessons } from "./more";

export const strategyLessons = [...baseStrategies, ...moreStrategyLessons];
export const grammarLessons = [...baseGrammar, ...moreGrammarLessons];
export const lessons = [...strategyLessons, ...grammarLessons];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);
