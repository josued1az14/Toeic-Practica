import type { Lesson } from "@/lib/types";

/** Lecciones adicionales: más gramática de Part 5/6, trampas del examen y un plan de estudio. */

export const moreGrammarLessons: Lesson[] = [
  {
    slug: "comparativos-superlativos",
    category: "gramatica",
    title: "Comparativos y superlativos",
    summary: "-er / more, -est / most, much + comparativo y as… as: aparecen en casi todos los exámenes.",
    parts: [5, 6],
    blocks: [
      {
        type: "table",
        headers: ["Adjetivo", "Comparativo (2 cosas)", "Superlativo (3 o más)"],
        rows: [
          ["corto: fast, cheap, large", "faster, cheaper, larger + than", "the fastest, the cheapest, the largest"],
          ["termina en -y: easy, busy", "easier, busier", "the easiest, the busiest"],
          ["largo: expensive, efficient", "more expensive, more efficient", "the most expensive, the most efficient"],
          ["irregular: good / bad / far", "better / worse / farther", "the best / the worst / the farthest"],
        ],
      },
      { type: "h", text: "Pistas que te dicen cuál usar" },
      {
        type: "list",
        items: [
          "**than** → comparativo: *faster than*, *more reliable than*.",
          "**the … of all / in the region / ever** → superlativo: *the largest in the region*.",
          "**much / far / significantly + comparativo** para intensificar: *much cheaper* (nunca *very cheaper*).",
          "**as + adjetivo base + as** para igualdad: *as fast as*, *not as expensive as*.",
          "**the + comparativo…, the + comparativo**: *The earlier you register, the lower the price.*",
        ],
      },
      {
        type: "example",
        sentence: "This year's conference attracted ------- participants than last year's.",
        options: ["many", "more", "most", "much"],
        answer: "more",
        steps: ["Hay 'than' → comparativo.", "'Participants' es contable → more (no much).", "Respuesta: more."],
      },
    ],
    exercises: [
      { id: "g-cs-1", prompt: "The new model is ------- than the previous one.", options: ["light", "lighter", "lightest", "more light"], answer: 1, explanation: "Adjetivo corto + than → lighter." },
      { id: "g-cs-2", prompt: "Ms. Ito is the ------- experienced engineer on our team.", options: ["more", "most", "much", "very"], answer: 1, explanation: "'The … on our team' compara con todo el grupo → the most." },
      { id: "g-cs-3", prompt: "Online sales were ------- higher than store sales this quarter.", options: ["very", "much", "most", "more"], answer: 1, explanation: "Para intensificar un comparativo: much higher." },
      { id: "g-cs-4", prompt: "The second hotel is not as ------- as the first one.", options: ["comfortable", "more comfortable", "most comfortable", "comfortably"], answer: 0, explanation: "As + adjetivo en forma base + as." },
      { id: "g-cs-5", prompt: "The ------- you submit your form, the sooner you will receive a reply.", options: ["early", "earliest", "earlier", "more early"], answer: 2, explanation: "Estructura 'the + comparativo…, the + comparativo'." },
    ],
  },
  {
    slug: "gerundio-infinitivo",
    category: "gramatica",
    title: "Gerundio (-ing) o infinitivo (to + verbo)",
    summary: "Algunos verbos piden -ing, otros to + verbo, y después de una preposición una acción va en -ing.",
    parts: [5, 6],
    blocks: [
      {
        type: "table",
        headers: ["Llevan -ing", "Llevan to + verbo", "Aceptan los dos"],
        rows: [
          ["avoid, consider, suggest, recommend, finish, enjoy, mind, keep", "agree, decide, plan, hope, offer, refuse, need, want, expect, afford", "begin, start, continue, prefer, like"],
        ],
      },
      { type: "h", text: "Reglas clave" },
      {
        type: "list",
        items: [
          "**Después de una preposición** puede ir un sustantivo (*after lunch*), un pronombre (*after him*) o una acción en -ing (*after eating*). Si es una acción, va en -ing: before signing, by using, without asking, interested in joining.",
          "**Look forward to + -ing** (aquí 'to' es preposición): compara *We look forward to meeting you* con *We plan to meet you*.",
          "**Propósito** (para…): to + verbo → *She called to confirm the order.* También **in order to**.",
          "**Be used to + -ing** (estar acostumbrado) vs. **used to + verbo** (solía).",
        ],
      },
      {
        type: "example",
        sentence: "The committee is considering ------- the deadline by one week.",
        options: ["extend", "to extend", "extending", "extended"],
        answer: "extending",
        steps: ["El verbo principal es 'consider' y aquí significa evaluar una acción.", "Si la acción va justo después de consider, usamos -ing.", "Respuesta: extending. Ojo: consider también va con una cosa (We considered the proposal) o con un juicio (We consider the plan risky)."],
      },
    ],
    exercises: [
      { id: "g-gi-1", prompt: "The manager decided ------- two more sales representatives.", options: ["hire", "hiring", "to hire", "hired"], answer: 2, explanation: "Decide + to + verbo." },
      { id: "g-gi-2", prompt: "Please avoid ------- the printer during the maintenance period.", options: ["use", "to use", "using", "used"], answer: 2, explanation: "Avoid + -ing." },
      { id: "g-gi-3", prompt: "Thank you for ------- our customer survey.", options: ["complete", "completing", "to complete", "completed"], answer: 1, explanation: "Después de la preposición 'for' → -ing." },
      { id: "g-gi-4", prompt: "Mr. Davis called the hotel ------- his reservation.", options: ["confirm", "confirming", "to confirm", "confirmed"], answer: 2, explanation: "Propósito (para confirmar) → to + verbo." },
      { id: "g-gi-5", prompt: "We look forward to ------- with your company again.", options: ["work", "working", "worked", "be work"], answer: 1, explanation: "Look forward to + -ing." },
    ],
  },
  {
    slug: "pronombres-relativos",
    category: "gramatica",
    title: "Pronombres relativos: who, which, that, whose, whom",
    summary: "Unen dos ideas en una oración. El TOEIC pregunta casi siempre whose y who vs. which.",
    parts: [5, 6],
    blocks: [
      {
        type: "table",
        headers: ["Relativo", "Se usa para", "Ejemplo"],
        rows: [
          ["who", "personas (sujeto)", "The woman **who** called is our client."],
          ["whom", "personas (objeto, formal)", "The candidate **whom** we hired starts Monday."],
          ["which", "cosas (también entre comas)", "The report, **which** is due Friday, is long."],
          ["that", "personas o cosas (sin comas)", "The laptop **that** I bought is fast."],
          ["whose", "posesión (de quien / cuyo)", "The client **whose** order was late called."],
          ["where / when", "lugar / tiempo", "The hotel **where** we stayed… · The day **when**…"],
        ],
      },
      { type: "tip", text: "**Truco para whose:** si después del espacio viene un sustantivo que 'pertenece' a la palabra anterior (*the company ___ products*), la respuesta es **whose**." },
      { type: "warning", text: "Entre comas no se usa **that**: *Our office, which opened in 2010, …* (no 'that')." },
    ],
    exercises: [
      { id: "g-rel-1", prompt: "The engineer ------- designed the bridge received an award.", options: ["which", "who", "whose", "whom"], answer: 1, explanation: "Persona + sujeto del verbo 'designed' → who." },
      { id: "g-rel-2", prompt: "We work with a supplier ------- prices are very competitive.", options: ["who", "which", "whose", "that"], answer: 2, explanation: "Los precios DEL proveedor → whose." },
      { id: "g-rel-3", prompt: "The new software, ------- was installed last week, is easy to use.", options: ["that", "which", "who", "where"], answer: 1, explanation: "Cosa entre comas → which (no that)." },
      { id: "g-rel-4", prompt: "This is the conference room ------- the board meets every month.", options: ["which", "where", "who", "whose"], answer: 1, explanation: "Lugar + oración completa (the board meets) → where." },
    ],
  },
  {
    slug: "concordancia-sujeto-verbo",
    category: "gramatica",
    title: "Concordancia sujeto-verbo",
    summary: "Encuentra el sujeto real: las frases con 'of', 'with' o 'who' entre el sujeto y el verbo son trampas.",
    parts: [5, 6],
    blocks: [
      { type: "p", text: "El verbo concuerda con el **sujeto principal**, no con la palabra que está más cerca del espacio." },
      {
        type: "table",
        headers: ["Sujeto", "Verbo", "Ejemplo"],
        rows: [
          ["each / every / either / neither", "singular", "Each of the rooms **has** a view."],
          ["the number of", "singular", "The number of applicants **is** growing."],
          ["a number of", "plural", "A number of employees **are** on vacation."],
          ["sustantivo + of + plural", "según el primero", "The list of names **is** on the desk."],
          ["two subjects with and", "plural", "The manager and her assistant **are** here."],
        ],
      },
      {
        type: "example",
        sentence: "The results of the customer survey ------- very encouraging.",
        options: ["is", "are", "was", "has been"],
        answer: "are",
        steps: ["El sujeto real es 'the results' (plural).", "'Of the customer survey' solo lo describe.", "Plural → are."],
      },
    ],
    exercises: [
      { id: "g-sv-1", prompt: "The price of these laptops ------- increased by 10 percent.", options: ["have", "has", "are", "were"], answer: 1, explanation: "Sujeto 'the price' (singular) → has." },
      { id: "g-sv-2", prompt: "Every employee ------- required to attend the meeting.", options: ["are", "is", "were", "be"], answer: 1, explanation: "'Every' → singular." },
      { id: "g-sv-3", prompt: "A number of customers ------- complained about the delay.", options: ["has", "is", "have", "was"], answer: 2, explanation: "'A number of' = varios → plural." },
      { id: "g-sv-4", prompt: "The director, together with two managers, ------- visiting the factory today.", options: ["are", "is", "were", "have"], answer: 1, explanation: "'Together with…' no suma sujetos: el sujeto sigue siendo 'the director' → is." },
    ],
  },
  {
    slug: "condicionales",
    category: "gramatica",
    title: "Condicionales e if",
    summary: "if + presente / will, if + pasado / would, y las alternativas unless, provided that, should.",
    parts: [5, 6],
    blocks: [
      {
        type: "table",
        headers: ["Tipo", "Estructura", "Ejemplo"],
        rows: [
          ["Real (futuro posible)", "If + presente, will + verbo", "If it **rains**, the event **will move** indoors."],
          ["Hipotético", "If + pasado, would + verbo", "If we **had** more staff, we **would open** on Sundays."],
          ["Pasado (no pasó)", "If + had + participio, would have + participio", "If you **had called**, we **would have waited**."],
          ["Instrucción", "If + presente, imperativo", "If you **have** questions, **call** us."],
        ],
      },
      {
        type: "list",
        items: [
          "**Unless** = if not: *We will ship today unless you cancel.*",
          "**Provided that / as long as** = siempre que.",
          "**Should you…** = If you… (formal, muy común en correos): *Should you need help, call us.*",
        ],
      },
      { type: "warning", text: "Nunca **will** inmediatamente después de **if** cuando hablas del futuro: *If the shipment ~~will arrive~~ arrives…*" },
    ],
    exercises: [
      { id: "g-if-1", prompt: "If the client ------- the proposal, we will start next month.", options: ["approve", "approves", "will approve", "approved"], answer: 1, explanation: "Condicional real: if + presente (tercera persona → approves)." },
      { id: "g-if-2", prompt: "If I ------- you, I would accept the offer.", options: ["am", "was being", "were", "will be"], answer: 2, explanation: "Hipotético: 'If I were you' (forma fija)." },
      { id: "g-if-3", prompt: "------- you have any questions, please contact our help desk.", options: ["Should", "Would", "Unless", "Whether"], answer: 0, explanation: "'Should you…' = If you… (formal)." },
      { id: "g-if-4", prompt: "The order will be shipped today ------- payment is received by 3 P.M.", options: ["unless", "provided that", "although", "whereas"], answer: 1, explanation: "**Provided that** = siempre que. Se envía hoy siempre que el pago llegue antes de las 3. 'Unless' diría lo contrario." },
    ],
  },
  {
    slug: "palabras-que-confunden",
    category: "gramatica",
    title: "Palabras que se confunden",
    summary: "rise/raise, lend/borrow, affect/effect, among/between y otras parejas que el TOEIC usa como trampa.",
    parts: [5, 6],
    blocks: [
      {
        type: "table",
        headers: ["Pareja", "Diferencia", "Ejemplo"],
        rows: [
          ["rise / raise", "rise = subir (sin objeto) · raise = subir algo", "Prices **rose**. · They **raised** prices."],
          ["lend / borrow", "lend = prestar · borrow = pedir prestado", "Can you **lend** me a pen? · May I **borrow** it?"],
          ["affect / effect", "affect = verbo · effect = sustantivo", "Rain **affected** sales. · The **effect** was small."],
          ["among / between", "between = 2 · among = 3 o más", "**between** two offices · **among** the staff"],
          ["remind / remember", "remind = recordarle a alguien", "**Remind** me to call. · I **remember** the call."],
          ["say / tell", "tell + persona · say (sin persona)", "**Tell** Ms. Kim… · She **said** that…"],
          ["late / lately", "late = tarde · lately = últimamente", "The train is **late**. · Sales are up **lately**."],
          ["hard / hardly", "hard = duro · hardly = casi no", "She works **hard**. · I **hardly** slept."],
        ],
      },
      { type: "tip", text: "Cuando las 4 opciones tienen sentido parecido, revisa si el verbo necesita **objeto** y qué **preposición** viene después." },
    ],
    exercises: [
      { id: "g-cw-1", prompt: "The company plans to ------- prices next year.", options: ["rise", "raise", "arise", "rose"], answer: 1, explanation: "'Prices' es el objeto → raise (subir algo)." },
      { id: "g-cw-2", prompt: "Could you ------- me your calculator for a minute?", options: ["borrow", "lend", "loan to", "rent"], answer: 1, explanation: "Lend + persona = prestarle a alguien." },
      { id: "g-cw-3", prompt: "The new policy will not ------- your vacation days.", options: ["effect", "affect", "effective", "affection"], answer: 1, explanation: "Se necesita un verbo después de 'will not' → affect." },
      { id: "g-cw-4", prompt: "The bonus will be divided ------- the five members of the team.", options: ["between", "among", "along", "within"], answer: 1, explanation: "Cinco personas (más de dos) → among." },
      { id: "g-cw-5", prompt: "Please ------- Mr. Lee that the meeting starts at 9.", options: ["say", "tell", "speak", "talk"], answer: 1, explanation: "Tell + persona + that." },
    ],
  },
];

export const moreStrategyLessons: Lesson[] = [
  {
    slug: "trampas-comunes",
    category: "estrategia",
    title: "Las 10 trampas más comunes del TOEIC",
    summary: "Reconocerlas te hace ganar puntos sin estudiar más inglés: solo dejas de caer en ellas.",
    blocks: [
      {
        type: "list",
        ordered: true,
        items: [
          "**Palabra repetida (Part 2, 3, 4):** la opción repite una palabra del audio, pero no responde. *meeting → meeting room*.",
          "**Sonido parecido:** copy/coffee, mail/male, fare/fair, contract/contact, walk/work.",
          "**Yes/No ante WH:** una pregunta con Where/When/Who/Why nunca se responde con Yes/No.",
          "**Objeto correcto, acción falsa (Part 1):** sale la taza, pero nadie está bebiendo.",
          "**Pasiva continua sin personas (Part 1):** 'is being painted' exige que alguien pinte en ese momento.",
          "**El dato correcto en la pregunta equivocada (Part 7):** el texto menciona '25', pero es el cupo, no el precio.",
          "**Copia exacta (Part 3, 4, 7):** la opción que copia palabras del texto suele ser la trampa; la correcta parafrasea.",
          "**Fecha o número cercano:** la apertura es 'this fall', pero la contratación empieza 'in August'.",
          "**Why don't we…? (Part 2):** es una sugerencia; responder 'Because…' es la trampa.",
          "**Despite vs. although (Part 5):** misma idea, pero una va con sustantivo y la otra con oración.",
        ],
      },
      { type: "tip", text: "Cada vez que falles en un simulacro, pregúntate: **¿en qué trampa caí?** Si es siempre la misma, ya sabes qué repasar." },
    ],
    exercises: [
      {
        id: "tr-1",
        prompt: "Escucha y elige la mejor respuesta (cuidado con las palabras repetidas).",
        audio: "Did you book the meeting room for Friday? A. Yes, it's reserved from two to four. B. The meeting was very productive. C. I read that book last week.",
        options: ["A", "B", "C"],
        answer: 0,
        explanation: "La segunda opción repite 'meeting' y la tercera usa 'book' con otro significado. Solo la primera responde.",
      },
      {
        id: "tr-2",
        prompt: "Texto: \"Space is limited to 30 participants. The fee is $45.\" ¿Cuánto cuesta inscribirse?",
        options: ["$30", "$45", "$75", "Es gratis"],
        answer: 1,
        explanation: "El 30 es el cupo, no el precio. Trampa: el número correcto en la pregunta equivocada.",
      },
      {
        id: "tr-3",
        prompt: "Mira la foto: una oficina vacía con una pared recién pintada. ¿Cuál frase NO puede ser correcta?",
        image: "/images/ex-painted.svg",
        imageAlt: "Una oficina vacía con una pared recién pintada y un letrero de pintura fresca",
        options: ["The office is empty.", "The wall is being painted.", "Some desks are arranged in rows.", "The lights are on."],
        answer: 1,
        explanation: "'Is being painted' significa que alguien la está pintando ahora, y no hay personas.",
      },
      {
        id: "tr-4",
        prompt: "Escucha y elige la mejor respuesta.",
        audio: "Why don't we order lunch from the new Thai place? A. Because I was hungry. B. Sure, I've heard it's good. C. It opened last week.",
        options: ["A", "B", "C"],
        answer: 1,
        explanation: "Es una sugerencia: se acepta o se rechaza. 'Because…' es la trampa clásica.",
      },
    ],
  },
  {
    slug: "plan-de-estudio",
    category: "estrategia",
    title: "Plan de estudio de 4 semanas",
    summary: "Cómo usar esta página día a día para subir tu puntaje, con 45–60 minutos diarios.",
    blocks: [
      { type: "p", text: "La idea: **aprender → practicar → medir → corregir**. No hagas simulacros todos los días; lo que más sube el puntaje es repasar tus errores." },
      {
        type: "table",
        headers: ["Semana", "Objetivo", "Qué hacer"],
        rows: [
          ["1", "Conocer el examen", "Simulacro 1 (Listening y Reading) para tener tu punto de partida. Lecciones de Part 1, 2 y 5. Práctica de esas partes."],
          ["2", "Gramática de Part 5", "Lecciones de gramática (tipos de palabra, tiempos, conectores, preposiciones). 15 minutos de vocabulario diario. Simulacro 2."],
          ["3", "Part 3, 4 y 7", "Lecciones de conversaciones y lectura. Práctica Part 3, 4, 6 y 7. Simulacro 3 en modo práctica, repitiendo audios."],
          ["4", "Velocidad y repaso", "Simulacros 4 y 5 en modo examen con cronómetro. Repasa toda la página Errores. Lección de manejo del tiempo y trampas."],
        ],
      },
      { type: "h", text: "Un día típico (45–60 min)" },
      {
        type: "list",
        items: [
          "**10 min:** vocabulario (tarjetas, en voz alta).",
          "**20 min:** una lección o la práctica de una parte.",
          "**15–20 min:** repasar errores, o media sección de un simulacro.",
          "**5 min:** anotar la trampa en la que más caíste ese día.",
        ],
      },
      { type: "tip", text: "Escucha inglés de negocios todos los días aunque sea 10 minutos (podcasts, noticias). El Listening es la sección que más sube con exposición diaria." },
    ],
    exercises: [
      {
        id: "plan-1",
        prompt: "Hiciste tu primer simulacro y fallaste sobre todo preguntas de 'tipos de palabra'. ¿Qué haces primero?",
        options: ["Otro simulacro completo", "La lección de tipos de palabra y su práctica", "Vocabulario de viajes", "Nada, seguir con Listening"],
        answer: 1,
        explanation: "Corrige lo que más fallas: la lección específica rinde más que repetir simulacros.",
      },
      {
        id: "plan-2",
        prompt: "¿Qué modo de simulacro conviene en la semana 4, cerca del examen?",
        options: ["Modo práctica, repitiendo audios", "Modo examen con cronómetro", "Solo leer las transcripciones", "Ninguno"],
        answer: 1,
        explanation: "Cerca del examen necesitas entrenar las condiciones reales: audio una sola vez y tiempo limitado.",
      },
    ],
  },
];
