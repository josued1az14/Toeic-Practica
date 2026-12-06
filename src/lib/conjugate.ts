import type { Verb } from "@/data/verbs";

/** Conjugación de los 12 tiempos verbales (afirmativa, negativa y pregunta). */

export type Subject = "I" | "you" | "he" | "she" | "it" | "we" | "they";
export type Form = "affirmative" | "negative" | "question";
export type TenseGroup = "present" | "past" | "future";

export interface TenseInfo {
  id: string;
  group: TenseGroup;
  name: string; // nombre en inglés
  es: string; // nombre en español
  structure: string;
  use: string;
}

export const TENSES: TenseInfo[] = [
  { id: "present-simple", group: "present", name: "Present Simple", es: "Presente simple", structure: "verbo (+s con he/she/it)", use: "Hábitos, rutinas, verdades y horarios" },
  { id: "present-continuous", group: "present", name: "Present Continuous", es: "Presente continuo", structure: "am/is/are + verbo-ing", use: "Algo que pasa ahora o planes cercanos" },
  { id: "present-perfect", group: "present", name: "Present Perfect", es: "Presente perfecto", structure: "have/has + participio", use: "Pasado que importa hoy, o desde… hasta hoy" },
  { id: "present-perfect-continuous", group: "present", name: "Present Perfect Continuous", es: "Presente perfecto continuo", structure: "have/has been + verbo-ing", use: "Acción que empezó antes y sigue (duración)" },
  { id: "past-simple", group: "past", name: "Past Simple", es: "Pasado simple", structure: "verbo-ed / forma irregular", use: "Acción terminada en un momento del pasado" },
  { id: "past-continuous", group: "past", name: "Past Continuous", es: "Pasado continuo", structure: "was/were + verbo-ing", use: "Acción en progreso en el pasado" },
  { id: "past-perfect", group: "past", name: "Past Perfect", es: "Pasado perfecto", structure: "had + participio", use: "Algo que pasó antes de otro pasado" },
  { id: "past-perfect-continuous", group: "past", name: "Past Perfect Continuous", es: "Pasado perfecto continuo", structure: "had been + verbo-ing", use: "Duración antes de otro momento pasado" },
  { id: "future-simple", group: "future", name: "Future Simple", es: "Futuro simple", structure: "will + verbo", use: "Decisiones, promesas y predicciones" },
  { id: "future-continuous", group: "future", name: "Future Continuous", es: "Futuro continuo", structure: "will be + verbo-ing", use: "Acción en progreso en un momento futuro" },
  { id: "future-perfect", group: "future", name: "Future Perfect", es: "Futuro perfecto", structure: "will have + participio", use: "Algo terminado antes de un momento futuro" },
  { id: "future-perfect-continuous", group: "future", name: "Future Perfect Continuous", es: "Futuro perfecto continuo", structure: "will have been + verbo-ing", use: "Duración hasta un momento futuro" },
];

const third = (s: Subject) => s === "he" || s === "she" || s === "it";
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** am / is / are */
function beNow(s: Subject) {
  return s === "I" ? "am" : third(s) ? "is" : "are";
}
/** was / were */
function bePast(s: Subject) {
  return s === "I" || third(s) ? "was" : "were";
}
const haveNow = (s: Subject) => (third(s) ? "has" : "have");

const NEG: Record<string, string> = {
  am: "'m not", is: "isn't", are: "aren't", was: "wasn't", were: "weren't",
  have: "haven't", has: "hasn't", had: "hadn't", will: "won't", do: "don't", does: "doesn't", did: "didn't",
};

/**
 * Construye una oración con un auxiliar y el resto del verbo.
 * aux = primer auxiliar (am, has, will…), rest = lo que sigue ("working", "been working", "have worked"…)
 */
function withAux(s: Subject, aux: string, rest: string, form: Form) {
  const subj = s;
  if (form === "affirmative") return `${cap(subj)} ${aux}${rest ? " " + rest : ""}.`;
  if (form === "negative") {
    const neg = aux === "am" ? "am not" : NEG[aux] ?? `${aux} not`;
    return `${cap(subj)} ${neg}${rest ? " " + rest : ""}.`;
  }
  return `${cap(aux)} ${subj}${rest ? " " + rest : ""}?`;
}

export function conjugate(v: Verb, tense: string, s: Subject, form: Form): string {
  const isBe = v.base === "be";
  switch (tense) {
    case "present-simple":
      if (isBe) return withAux(s, beNow(s), "", form);
      if (form === "affirmative") return `${cap(s)} ${third(s) ? v.s3 : v.base}.`;
      return withAux(s, third(s) ? "does" : "do", v.base, form);
    case "present-continuous":
      return withAux(s, beNow(s), v.ing, form);
    case "present-perfect":
      return withAux(s, haveNow(s), v.pp, form);
    case "present-perfect-continuous":
      return withAux(s, haveNow(s), `been ${v.ing}`, form);
    case "past-simple": {
      if (isBe) return withAux(s, bePast(s), "", form);
      if (form === "affirmative") return `${cap(s)} ${v.past}.`;
      return withAux(s, "did", v.base, form);
    }
    case "past-continuous":
      return withAux(s, bePast(s), v.ing, form);
    case "past-perfect":
      return withAux(s, "had", v.pp, form);
    case "past-perfect-continuous":
      return withAux(s, "had", `been ${v.ing}`, form);
    case "future-simple":
      return withAux(s, "will", v.base, form);
    case "future-continuous":
      return withAux(s, "will", `be ${v.ing}`, form);
    case "future-perfect":
      return withAux(s, "will", `have ${v.pp}`, form);
    case "future-perfect-continuous":
      return withAux(s, "will", `have been ${v.ing}`, form);
  }
  return "";
}
