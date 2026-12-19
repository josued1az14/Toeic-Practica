import type { Lesson } from "@/lib/types";

/** Gramática que aparece todo el tiempo en el TOEIC (consejo 5 del video de Teacher Karol). */
export const coreGrammarLessons: Lesson[] = [
  {
    slug: "perfecto-vs-pasado",
    category: "gramatica",
    title: "Present perfect vs. past simple",
    summary: "La confusión de tiempos más frecuente de la Part 5: ¿has worked o worked? La respuesta casi siempre está en una palabra de tiempo.",
    parts: [5, 6],
    blocks: [
      {
        type: "p",
        text: "Los dos hablan del pasado, pero de forma distinta. El **past simple** cuenta algo terminado en un momento que ya pasó. El **present perfect** une el pasado con hoy: algo que empezó antes y sigue, o que pasó sin decir cuándo y todavía importa.",
      },
      {
        type: "table",
        headers: ["", "Past simple", "Present perfect"],
        rows: [
          ["Forma", "verbo en pasado (worked, went)", "have / has + participio (has worked, has gone)"],
          ["¿Cuándo pasó?", "En un momento terminado y conocido", "Sin fecha, o desde antes hasta hoy"],
          ["Palabras pista", "**yesterday, last week, in 2019, ago, when…**", "**since, for, already, yet, just, so far, recently, ever, never**"],
          ["Ejemplo", "She **joined** the company **in 2019**.", "She **has worked** here **since 2019**."],
        ],
      },
      { type: "h", text: "La regla que resuelve el 90 % de las preguntas" },
      {
        type: "list",
        items: [
          "Si ves una **fecha o momento terminado** (yesterday, last month, two years ago, in 2020) → **past simple**. Nunca present perfect.",
          "Si ves **since + momento** o **for + periodo** que llega hasta hoy → **present perfect**.",
          "**already, yet, just, so far, recently** → casi siempre present perfect.",
          "En pasiva funciona igual: *was approved* (con fecha) vs. *has been approved* (sin fecha o hasta hoy).",
        ],
      },
      {
        type: "example",
        sentence: "Mr. Patel ------- the Tokyo office three years ago.",
        options: ["has opened", "opened", "has been opening", "opens"],
        answer: "opened",
        steps: [
          "Pista: 'three years ago' es un momento terminado.",
          "Con 'ago' nunca va present perfect: descarta has opened y has been opening.",
          "La acción ya pasó, así que tampoco es presente: opened.",
        ],
      },
      {
        type: "warning",
        text: "**Trampa común:** *since* también es conector de causa (= because). *Since the store is closed, we'll order online* no pide present perfect.",
      },
    ],
    exercises: [
      {
        id: "pp-1",
        prompt: "The company ------- record profits so far this year.",
        options: ["reported", "has reported", "reports", "was reporting"],
        answer: 1,
        explanation: "'So far this year' = desde el inicio del año hasta hoy → present perfect: has reported.",
      },
      {
        id: "pp-2",
        prompt: "We ------- the new software last Monday.",
        options: ["have installed", "has installed", "installed", "have been installing"],
        answer: 2,
        explanation: "'Last Monday' es un momento terminado → past simple: installed.",
      },
      {
        id: "pp-3",
        prompt: "Ms. Ortiz ------- in the accounting department for six years.",
        options: ["has worked", "worked", "works", "is working"],
        answer: 0,
        explanation: "'For six years' y sigue trabajando ahí → present perfect: has worked. Si ya no trabajara ahí, el texto lo diría (worked there for six years before leaving).",
      },
      {
        id: "pp-4",
        prompt: "The shipment ------- yet, so please call the supplier.",
        options: ["didn't arrive", "hasn't arrived", "doesn't arrive", "wasn't arrived"],
        answer: 1,
        explanation: "'Yet' en negativo va con present perfect: hasn't arrived.",
      },
    ],
  },
  {
    slug: "verbos-modales",
    category: "gramatica",
    title: "Modales: might, may, should, would, must, can, could",
    summary: "Qué expresa cada modal (posibilidad, consejo, obligación, cortesía) y la regla de oro: después de un modal va el verbo en forma base.",
    parts: [2, 3, 5],
    blocks: [
      {
        type: "p",
        text: "Los modales cambian el sentido del verbo: no dicen *qué* pasa, sino *qué tan seguro, obligatorio o amable* es. Salen en la Part 5 (gramática) y mucho en Listening, sobre todo en peticiones y sugerencias.",
      },
      {
        type: "table",
        headers: ["Modal", "Qué expresa", "Ejemplo"],
        rows: [
          ["**can / could**", "Habilidad, permiso, petición (could = más amable)", "**Could** you send me the file?"],
          ["**may / might**", "Posibilidad (might = menos seguro); may = permiso formal", "The flight **might** be delayed."],
          ["**should**", "Consejo, lo recomendable; también expectativa", "You **should** arrive 30 minutes early."],
          ["**must**", "Obligación fuerte o conclusión segura", "All visitors **must** sign in."],
          ["**would**", "Cortesía, hipótesis (condicionales), ofrecer", "**Would** you like some coffee?"],
          ["**will**", "Futuro, decisión, promesa", "I **will** call you back."],
        ],
      },
      { type: "h", text: "Reglas que se evalúan" },
      {
        type: "list",
        items: [
          "Después del modal, **verbo en forma base**: *should arrive*, nunca *should arrives* ni *should to arrive*.",
          "En pasiva: **modal + be + participio**: *The form must be signed*, *The order will be shipped*.",
          "Para el pasado: **modal + have + participio**: *You should have called* (debiste llamar), *She might have left* (quizá ya se fue).",
          "*have to* es como *must*, pero se conjuga: *She has to leave*, *We had to wait*.",
        ],
      },
      {
        type: "example",
        sentence: "All employees must ------- their ID badges at all times.",
        options: ["wears", "to wear", "wear", "wearing"],
        answer: "wear",
        steps: [
          "Después de 'must' va el verbo en forma base.",
          "Descarta 'wears' (-s), 'to wear' (to) y 'wearing' (-ing).",
          "Respuesta: wear.",
        ],
      },
      {
        type: "tip",
        text: "En la Part 2, una pregunta con **Would you / Could you / Why don't you** es una petición o sugerencia: la respuesta suele ser *Sure*, *I'd be happy to*, *Sorry, I'm busy*… no una razón.",
      },
    ],
    exercises: [
      {
        id: "mod-1",
        prompt: "Passengers should ------- their boarding passes ready.",
        options: ["have", "has", "having", "to have"],
        answer: 0,
        explanation: "Should + forma base: have.",
      },
      {
        id: "mod-2",
        prompt: "The contract must ------- by both parties before Friday.",
        options: ["sign", "signing", "be signed", "signed"],
        answer: 2,
        explanation: "El contrato no firma, lo firman → pasiva con modal: must be signed.",
      },
      {
        id: "mod-3",
        prompt: "Take an umbrella. It ------- rain this afternoon.",
        options: ["must", "might", "should to", "would have"],
        answer: 1,
        explanation: "Posibilidad, no certeza → might rain.",
      },
      {
        id: "mod-4",
        prompt: "We missed the deadline. We ------- started the project earlier.",
        options: ["should have", "should", "must", "would"],
        answer: 0,
        explanation: "Crítica sobre el pasado → should have + participio: should have started.",
      },
    ],
  },
];
