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
  /** Comentario de pronunciación: qué se une, qué se reduce y dónde cae el acento. */
  tip?: string;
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
  { id: "lab-d1", speaker: V.W_US, text: "The shuttle to the airport leaves every twenty minutes.", hint: "Transporte", tip: "«Shuttle to the» se encadena: la t de to casi desaparece. En EE. UU., twenty suena como «twenny»." },
  { id: "lab-d2", speaker: V.M_GB, text: "Could you forward me the minutes from this morning's meeting?", hint: "Una petición en la oficina", tip: "Minutes (actas) se pronuncia «MI-nits», con la i corta, no como el adjetivo minute (diminuto). «Could you» suena «couldja»." },
  { id: "lab-d3", speaker: V.W_AU, text: "We're running low on paper, so I've placed another order.", hint: "Material de oficina", tip: "«Running low» se une: «runninlow». «I've placed» suena «aivpleist»: la v de I've es suave pero se oye." },
  { id: "lab-d4", speaker: V.M_CA, text: "Applicants should submit their résumés by the end of the week.", hint: "Contratación", tip: "Résumés: «RE-zu-meis», con acento en la primera sílaba. «End of the» se une: «endofthe»." },
  { id: "lab-d5", speaker: V.W_GB, text: "The renovation should be finished before the holiday season.", hint: "Obras", tip: "«Should be» se reduce a «shudbi». Renovation lleva el acento en NA: «re-no-VEI-shon»." },
  { id: "lab-d6", speaker: V.M_US, text: "I'd like to reschedule my appointment for Thursday afternoon.", hint: "Citas", tip: "«I'd like to» suena casi «aidlaikta». Thursday afternoon: el acento fuerte cae en THURS y en NOON." },
  { id: "lab-d7", speaker: V.W_CA, text: "Our quarterly sales were higher than we had expected.", hint: "Resultados", tip: "Quarterly: «KWOR-ter-li». «Than we had» se reduce: «thanwi'd». Expected termina en «-tid»." },
  { id: "lab-d8", speaker: V.M_AU, text: "Please make sure the lights are off when you leave the lab.", hint: "Instrucciones", tip: "«Make sure the» se une: «meik-shur-the». Lights are off: la s de lights se encadena con are: «lait-sar-off»." },
  { id: "lab-d9", speaker: V.W_US, text: "The keynote speaker's flight has been delayed by two hours.", hint: "Un evento", tip: "Keynote speaker's: el acento va en KEY. «Has been» se reduce a «hazbin»; delayed termina en una d suave." },
  { id: "lab-d10", speaker: V.M_GB, text: "Have you had a chance to look over the revised contract?", hint: "Documentos", tip: "«Have you had a» se reduce mucho: «havya-hada». Revised: «ri-VAIZD», con la d final apenas marcada." },
  { id: "lab-d11", speaker: V.W_AU, text: "The warehouse will be closed for inventory on Saturday.", hint: "Avisos", tip: "Warehouse: «WER-haus». Inventory: «IN-ven-to-ri» en EE. UU.; en Reino Unido se oye «IN-ven-tri»." },
  { id: "lab-d12", speaker: V.M_CA, text: "Customers who sign up today receive free shipping for a year.", hint: "Promoción", tip: "«Sign up» se une: «sainup». Free shipping: dos palabras con acento; la i de shipping es corta." },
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

/** Shadowing: escuchar y repetir al mismo tiempo, imitando ritmo y entonación. */
export const shadowing: DictationItem[] = [
  { id: "lab-s1", speaker: V.W_US, text: "I'm calling to confirm your appointment for tomorrow at ten.", hint: "Llamada de confirmación", tip: "Calling to confirm: el acento fuerte cae en CON-FIRM y en TEN. Imita la subida y bajada al final." },
  { id: "lab-s2", speaker: V.M_GB, text: "Unfortunately, the item you ordered is out of stock.", hint: "Atención al cliente", tip: "Unfortunately empieza suave y sube en FOR. «Out of stock» se une: «aurastok» en EE. UU." },
  { id: "lab-s3", speaker: V.W_AU, text: "Could you send me the final version by the end of the day?", hint: "Petición", tip: "Pregunta de sí o no: la entonación sube al final, en DAY. «Could you send me» suena «couldja-sen-mi»." },
  { id: "lab-s4", speaker: V.M_US, text: "We've decided to move the launch to early next month.", hint: "Cambio de fecha", tip: "«We've decided to» se une: «wivdisaididta». Next month: la t de next casi no suena: «nex-month»." },
  { id: "lab-s5", speaker: V.W_GB, text: "Please make sure you sign in at the front desk.", hint: "Instrucción", tip: "«Make sure you» suena «meikshuryu». Sign in se encadena: «sainin». El acento cae en FRONT DESK." },
  { id: "lab-s6", speaker: V.M_CA, text: "The new system should save us a lot of time.", hint: "Opinión", tip: "«Should save us a lot of» fluye sin pausas: «shudseivasalotta». Acentúa NEW, SAVE y TIME." },
  { id: "lab-s7", speaker: V.W_CA, text: "Let me check whether the conference room is available.", hint: "Ofrecimiento", tip: "«Let me» se reduce a «lemme». Whether suena igual que weather. Available: «a-VEI-la-bl»." },
  { id: "lab-s8", speaker: V.M_AU, text: "Thanks for waiting. Your table is ready now.", hint: "Restaurante", tip: "Dos frases cortas con pausa en medio. «Your table is» se une: «yortei-blis». Acento en READY y NOW." },
  { id: "lab-s9", speaker: V.W_US, text: "If you have any questions, don't hesitate to contact me.", hint: "Cierre de correo", tip: "«Don't hesitate to» se reduce: la t de don't casi no suena. Acento en QUES-tions y CON-tact." },
  { id: "lab-s10", speaker: V.M_GB, text: "I'm afraid the director is in a meeting until three.", hint: "Recepción", tip: "«I'm afraid» abre con tono amable. «In a meeting» se une: «inamiting». Termina firme en THREE." },
];

/** Habla enlazada: las palabras se unen y algunas casi desaparecen (want to → wanna, did you → didja). */
export const connected: ChoiceItem[] = [
  { id: "lab-c1", speaker: V.M_US, text: "Did you get a chance to look at it?", question: "¿Qué frase oíste?", options: ["Did you get a chance to look at it?", "Did she get a chance to look at it?", "Do you get a chance to look at it?"], answer: 0, explanation: "Did you se une como «didju». Got a / get a se unen: «geta»." },
  { id: "lab-c2", speaker: V.W_GB, text: "I'd like to set up a meeting.", question: "¿Qué frase oíste?", options: ["I like to set up a meeting.", "I'd like to set up a meeting.", "I'd like to sit up at the meeting."], answer: 1, explanation: "La d de I'd casi no suena: escucha el ritmo «aid-laik»." },
  { id: "lab-c3", speaker: V.M_AU, text: "What are you going to do about it?", question: "¿Qué frase oíste?", options: ["What do you do about it?", "What are you going to do about it?", "What were you doing about it?"], answer: 1, explanation: "Going to se reduce a algo como «gonna»; what are you, a «whaddaya»." },
  { id: "lab-c4", speaker: V.W_CA, text: "Let me know if you need anything else.", question: "¿Qué frase oíste?", options: ["Let me know if you need anything else.", "Let me know if you needed anything.", "Let's know if you need anything else."], answer: 0, explanation: "Let me suena «lemme» y need anything se une: «needanything»." },
  { id: "lab-c5", speaker: V.M_GB, text: "We should have called them earlier.", question: "¿Qué frase oíste?", options: ["We should call them earlier.", "We should have called them earlier.", "We could have called them earlier."], answer: 1, explanation: "Should have suena «shoulda». El participio called confirma el pasado." },
  { id: "lab-c6", speaker: V.W_US, text: "I'm not sure what time it starts.", question: "¿Qué frase oíste?", options: ["I'm not sure what time it starts.", "I'm not sure what time it started.", "I'm sure what time it starts."], answer: 0, explanation: "What time se une: la t de what casi no suena. La s final de starts sí se oye." },
  { id: "lab-c7", speaker: V.M_CA, text: "Can you hand me that folder?", question: "¿Qué frase oíste?", options: ["Can you hand me that folder?", "Can't you hand me that folder?", "Can you hand in that folder?"], answer: 0, explanation: "Can se reduce («k'n»); can't conserva la vocal fuerte. Hand me suena «hanme»." },
  { id: "lab-c8", speaker: V.W_AU, text: "It's been a while since we last met.", question: "¿Qué frase oíste?", options: ["It's been a while since we last met.", "It's been awhile since we met last week.", "It was a while since we last met."], answer: 0, explanation: "It's been se une («itsbin») y last met pierde la t de last." },
];

/** El mismo texto con dos acentos; sirve para reconocerlos (las voces son de EE. UU. y Reino Unido). */
export const accentPairs = [
  { id: "lab-a1", text: "The schedule for the new project is on the shared drive.", us: V.W_US, gb: V.W_GB, hint: "schedule: «SKE-dʒul» en EE. UU., «SHE-djul» en Reino Unido." },
  { id: "lab-a2", text: "Can I ask a quick question about the advertisement?", us: V.M_US, gb: V.M_GB, hint: "ask: a abierta y larga en Reino Unido; advertisement lleva el acento en otra sílaba (ad-VER-tis-ment)." },
  { id: "lab-a3", text: "We'll need a better water heater for the laboratory.", us: V.W2_US, gb: V.W_GB, hint: "better y water: la t suena como una d suave en EE. UU." },
  { id: "lab-a4", text: "Either option is fine, but the garage is closer.", us: V.M_US, gb: V.M2_GB, hint: "either («I-dher» / «EE-dher») y garage cambian según el país." },
  { id: "lab-a5", text: "Our new tomato supplier can deliver on Tuesday.", us: V.W_US, gb: V.W_GB, hint: "tomato: «to-MEI-to» en EE. UU. y «to-MAA-to» en Reino Unido. Tuesday empieza con «tu» en EE. UU. y con «chu» o «tiu» en Reino Unido." },
  { id: "lab-a6", text: "I can't find the data for the last quarter.", us: V.M_US, gb: V.M_GB, hint: "can't: a abierta y larga («kaant») en Reino Unido. data: «DEI-ta» en los dos, pero la t es suave en EE. UU. («dei-da»)." },
  { id: "lab-a7", text: "The car park is just around the corner from the hotel.", us: V.W2_US, gb: V.W_GB, hint: "La r después de vocal (car, park, corner) suena en EE. UU. y desaparece en Reino Unido: «kaa paak», «KO-na»." },
  { id: "lab-a8", text: "We were hoping to get a better route to the airport.", us: V.M_US, gb: V.M2_GB, hint: "route: «raut» o «ruut» en EE. UU., siempre «ruut» en Reino Unido. better: «BE-der» frente a «BE-ta»." },
  { id: "lab-a9", text: "Could you leave the documents on my desk at half past four?", us: V.W_US, gb: V.W_GB, hint: "half y past: a larga en Reino Unido («haaf paast»). En EE. UU. es más corta y abierta, como en «cat»." },
  { id: "lab-a10", text: "The new financial advisor will start in the autumn.", us: V.M_US, gb: V.M_GB, hint: "financial: «fai-NAN-shal» o «fi-NAN-shal». La o de autumn es abierta en Reino Unido; en EE. UU. también se dice «fall»." },
];

export const labLines = [
  ...[...dictation, ...numbers, ...minimalPairs, ...shadowing, ...connected].map((i) => ({ speaker: i.speaker, text: i.text })),
  ...accentPairs.flatMap((a) => [
    { speaker: a.us, text: a.text },
    { speaker: a.gb, text: a.text },
  ]),
];
