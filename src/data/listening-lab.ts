import type { Speaker } from "@/lib/types";
import { V } from "./tests/helpers";

/**
 * AP-03 · Laboratorio de listening: entrenamiento por microhabilidad con audio de Kokoro.
 * Las frases son propias del laboratorio (no aparecen en simulacros ni exámenes).
 */
export interface DictationItem {
  id: string;
  speaker: Speaker;
  text: string;
  /** Pista en español: de qué trata la frase. */
  hint: string;
}

export interface ChoiceItem {
  id: string;
  speaker: Speaker;
  text: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const dictation: DictationItem[] = [
  { id: "lab-d1", speaker: V.W_US, text: "The shuttle to the airport leaves every twenty minutes.", hint: "Transporte" },
  { id: "lab-d2", speaker: V.M_GB, text: "Could you forward me the minutes from this morning's meeting?", hint: "Una petición en la oficina" },
  { id: "lab-d3", speaker: V.W_AU, text: "We're running low on paper, so I've placed another order.", hint: "Material de oficina" },
  { id: "lab-d4", speaker: V.M_CA, text: "Applicants should submit their résumés by the end of the week.", hint: "Contratación" },
  { id: "lab-d5", speaker: V.W_GB, text: "The renovation should be finished before the holiday season.", hint: "Obras" },
  { id: "lab-d6", speaker: V.M_US, text: "I'd like to reschedule my appointment for Thursday afternoon.", hint: "Citas" },
  { id: "lab-d7", speaker: V.W_CA, text: "Our quarterly sales were higher than we had expected.", hint: "Resultados" },
  { id: "lab-d8", speaker: V.M_AU, text: "Please make sure the lights are off when you leave the lab.", hint: "Instrucciones" },
  { id: "lab-d9", speaker: V.W_US, text: "The keynote speaker's flight has been delayed by two hours.", hint: "Un evento" },
  { id: "lab-d10", speaker: V.M_GB, text: "Have you had a chance to look over the revised contract?", hint: "Documentos" },
  { id: "lab-d11", speaker: V.W_AU, text: "The warehouse will be closed for inventory on Saturday.", hint: "Avisos" },
  { id: "lab-d12", speaker: V.M_CA, text: "Customers who sign up today receive free shipping for a year.", hint: "Promoción" },
];

export const numbers: ChoiceItem[] = [
  { id: "lab-n1", speaker: V.M_US, text: "Your table will be ready in about fifteen minutes.", question: "¿Cuánto tiempo?", options: ["15 minutos", "50 minutos", "5 minutos", "25 minutos"], answer: 0, explanation: "Fifteen: el acento cae al final (fif-TEEN). Fifty lo lleva al principio (FIF-ty)." },
  { id: "lab-n2", speaker: V.W_GB, text: "The conference room on the thirtieth floor is available.", question: "¿Qué piso?", options: ["13", "30", "33", "3"], answer: 1, explanation: "Thirtieth (30.º): THIR-ti-eth. Thirteenth sería thir-TEENTH." },
  { id: "lab-n3", speaker: V.M_AU, text: "The total comes to three hundred and forty dollars.", question: "¿Cuánto es?", options: ["$314", "$340", "$304", "$430"], answer: 1, explanation: "Three hundred and forty = 340. En inglés británico y australiano se dice 'and' después de hundred." },
  { id: "lab-n4", speaker: V.W_CA, text: "The workshop starts on April twenty-second.", question: "¿Qué fecha?", options: ["2 de abril", "22 de abril", "20 de abril", "12 de abril"], answer: 1, explanation: "Twenty-second = 22. Las fechas se dicen con ordinales." },
  { id: "lab-n5", speaker: V.M_GB, text: "Please call me back on oh-two-oh, seven-nine-four-six.", question: "¿Qué número?", options: ["020 7946", "020 7496", "002 7946", "020 9746"], answer: 0, explanation: "'Oh' es el cero en los teléfonos, y cada cifra se dice por separado." },
  { id: "lab-n6", speaker: V.W_US, text: "The train departs at a quarter to nine.", question: "¿A qué hora?", options: ["9:15", "8:45", "9:45", "8:15"], answer: 1, explanation: "A quarter to nine = faltan 15 para las 9 = 8:45." },
  { id: "lab-n7", speaker: V.M_CA, text: "Sales increased by eighteen percent last year.", question: "¿Cuánto subieron?", options: ["80 %", "18 %", "8 %", "88 %"], answer: 1, explanation: "Eigh-TEEN, con acento al final: 18." },
  { id: "lab-n8", speaker: V.W_AU, text: "The building was completed in nineteen ninety-eight.", question: "¿Qué año?", options: ["1989", "1998", "1918", "1898"], answer: 1, explanation: "Los años se leen en dos bloques: nineteen / ninety-eight." },
  { id: "lab-n9", speaker: V.M_US, text: "We'll need about two and a half thousand brochures.", question: "¿Cuántos folletos?", options: ["2,050", "2,500", "250", "25,000"], answer: 1, explanation: "Two and a half thousand = 2,500." },
  { id: "lab-n10", speaker: V.W_GB, text: "The meeting has been moved to half past two.", question: "¿A qué hora?", options: ["2:30", "1:30", "2:15", "12:30"], answer: 0, explanation: "Half past two = las dos y media." },
  { id: "lab-n11", speaker: V.M_AU, text: "Room rates start at ninety-nine dollars a night.", question: "¿Precio por noche?", options: ["$19", "$99", "$90", "$909"], answer: 1, explanation: "Ninety-nine = 99." },
  { id: "lab-n12", speaker: V.W_CA, text: "The deadline is the thirty-first of May.", question: "¿Fecha límite?", options: ["13 de mayo", "31 de mayo", "30 de mayo", "3 de mayo"], answer: 1, explanation: "The thirty-first of May = 31 de mayo." },
];

export const minimalPairs: ChoiceItem[] = [
  { id: "lab-m1", speaker: V.W_US, text: "Could you check the list before lunch?", question: "¿Qué palabra oíste?", options: ["list", "least"], answer: 0, explanation: "List tiene la i corta; least, la i larga (iii)." },
  { id: "lab-m2", speaker: V.M_GB, text: "They plan to leave the office at six.", question: "¿Qué palabra oíste?", options: ["live", "leave"], answer: 1, explanation: "Leave alarga la vocal; live es corta y relajada." },
  { id: "lab-m3", speaker: V.W_AU, text: "The new manager will walk you through the process.", question: "¿Qué palabra oíste?", options: ["work", "walk"], answer: 1, explanation: "En walk la l no suena y la vocal es abierta; work tiene una r suave." },
  { id: "lab-m4", speaker: V.M_US, text: "The shipment arrived a week ago.", question: "¿Qué palabra oíste?", options: ["ship", "sheep"], answer: 0, explanation: "Ship: i corta. Además, sheep no tiene sentido aquí: el contexto te confirma la palabra." },
  { id: "lab-m5", speaker: V.W_CA, text: "Please hold the elevator for me.", question: "¿Qué palabra oíste?", options: ["hold", "hole"], answer: 0, explanation: "Hold termina en d. La consonante final cambia el significado." },
  { id: "lab-m6", speaker: V.M_AU, text: "We need to lower the price of this model.", question: "¿Qué palabra oíste?", options: ["lower", "lawyer"], answer: 0, explanation: "Lower: LOU-er. Lawyer: LOI-er. En Part 1 y 2 estas palabras se usan como trampa." },
  { id: "lab-m7", speaker: V.W_GB, text: "The copier on the third floor is broken.", question: "¿Qué palabra oíste?", options: ["copier", "coffee"], answer: 0, explanation: "Copier: CO-pi-er, tres sílabas; coffee tiene dos." },
  { id: "lab-m8", speaker: V.M_CA, text: "I'll send you the file this afternoon.", question: "¿Qué palabra oíste?", options: ["file", "fill"], answer: 0, explanation: "File tiene el diptongo ai; fill es una i corta." },
  { id: "lab-m9", speaker: V.W_US, text: "The report was written by the sales team.", question: "¿Qué palabra oíste?", options: ["written", "ridden"], answer: 0, explanation: "Written: la t suena casi como una pausa (wri'en). Ridden tiene una d clara." },
  { id: "lab-m10", speaker: V.M_GB, text: "She was hired as a full-time assistant.", question: "¿Qué palabra oíste?", options: ["hired", "higher"], answer: 0, explanation: "Hired termina en d. Higher no la tiene y aquí no tendría sentido." },
  { id: "lab-m11", speaker: V.W_AU, text: "The staff will meet in the main hall.", question: "¿Qué palabra oíste?", options: ["hall", "whole"], answer: 0, explanation: "Hall tiene una a abierta; whole suena como 'houl'." },
  { id: "lab-m12", speaker: V.M_US, text: "Our sales rose by ten percent.", question: "¿Qué palabra oíste?", options: ["rose", "rows"], answer: 0, explanation: "Rose y rows suenan igual: decide el contexto. 'Sales rose' = las ventas subieron." },
];

export const labLines = [...dictation, ...numbers, ...minimalPairs].map((i) => ({ speaker: i.speaker, text: i.text }));
