import type { Exercise, Part } from "@/lib/types";
import { bankFor } from "./practice-bank";
import { levelExercises } from "./practice-levels";
import { OPTION_NOTES } from "./option-notes";

/**
 * Práctica por parte: ejercicios cortos y propios para cada parte del examen.
 * No se repiten en los simulacros ni en las lecciones.
 */
export interface PracticePart {
  part: Part;
  title: string;
  summary: string;
  tip: string;
  lesson: string; // slug de la lección relacionada
  banner: string; // ilustración de la parte
  exercises: Exercise[];
}

const ex = (id: string, prompt: string, options: string[], answer: number, explanation: string, audio?: string): Exercise => ({
  id,
  prompt,
  options,
  answer,
  explanation,
  ...(audio ? { audio } : {}),
});

/** Imagen de contexto para algunos ejercicios (no reemplaza al texto ni da la respuesta). */
const withImage = (image: string, alt: string, e: Exercise): Exercise => ({ ...e, image: `/images/${image}.svg`, imageAlt: alt });

/** Part 1: la descripción se vuelve el texto alternativo de la imagen. */
const photoEx = (image: string, e: Exercise): Exercise => ({
  ...e,
  // Foto real (960 × 720) en lugar de la ilustración pequeña de antes
  image: `/photos/${image}.jpg`,
  imageAlt: e.prompt.replace(/^Foto:\s*/, ""),
  prompt: "Mira la foto y escucha las cuatro frases. ¿Cuál la describe mejor?",
  // Misma etiqueta que en los exámenes: con o sin personas en la foto (AP-05)
  skill: e.skill ?? (/No hay personas/.test(e.prompt) ? "fotografía: estado" : "fotografía: acción"),
});

const L4 = ["A", "B", "C", "D"];
const L3 = ["A", "B", "C"];

const baseParts: PracticePart[] = [
  {
    part: 1,
    banner: "/images/banner-p1.svg",
    title: "Part 1 · Photographs",
    summary: "Mira la foto, escucha las cuatro frases y elige la que la describe.",
    tip: "Si no hay personas, desconfía de cualquier frase con alguien haciendo algo. Busca 'has/have been + participio'.",
    lesson: "part-1-fotografias",
    exercises: [
      photoEx("pr1-handshake", ex("pr1-1", "Foto: dos personas en una oficina dándose la mano.", L4, 1, "Se dan la mano: 'shaking hands'. No hay tarjetas, escritorio ni puerta en uso.",
        "A. They're exchanging business cards. B. They're shaking hands. C. They're sitting at a desk. D. They're opening a door.")),
      photoEx("pr1-parking", ex("pr1-2", "Foto: un estacionamiento con muchos carros en filas. No hay personas.", L4, 2, "Sin personas → estado: 'are parked in rows'. Las otras necesitan a alguien haciendo la acción.",
        "A. Some cars are being washed. B. A man is parking a car. C. Some vehicles are parked in rows. D. A road is being repaved.")),
      photoEx("pr1-menu", ex("pr1-3", "Foto: una mujer sentada en un restaurante leyendo el menú.", L4, 3, "'Looking at a menu' describe lo que hace. No cocina, no paga ni pone la mesa.",
        "A. She's cooking a meal. B. She's paying the bill. C. She's setting the table. D. She's looking at a menu.")),
      photoEx("pr1-library", ex("pr1-4", "Foto: libros ordenados en los estantes de una biblioteca vacía.", L4, 0, "'Have been arranged' = están ordenados. No hay nadie leyendo ni empacando.",
        "A. Some books have been arranged on shelves. B. A woman is reading a book. C. Shelves are being installed. D. Books are being packed into boxes.")),
      photoEx("pr1-phone", ex("pr1-5", "Foto: un hombre de pie junto a una ventana hablando por teléfono.", L4, 1, "La ventana aparece en la foto, pero él no la limpia: habla por teléfono.",
        "A. He's cleaning a window. B. He's talking on the phone. C. He's writing a letter. D. He's hanging up a coat.")),
      photoEx("pr1-construction", ex("pr1-6", "Foto: trabajadores con casco en una obra; uno carga una tabla de madera en el hombro.", L4, 0, "'Carrying a board' = carga una tabla. Los cascos los llevan puestos, no están en un estante.",
        "A. A worker is carrying a board. B. Some workers are eating lunch. C. A building is being demolished. D. Some helmets are on a shelf.")),
      photoEx("pr1-dock", ex("pr1-7", "Foto: botes amarrados en un muelle con el agua tranquila. No hay personas.", L4, 2, "Hay un bote a cada lado del muelle. No navegan ni hay gente.",
        "A. Some people are swimming. B. Boats are sailing in the ocean. C. There's a boat on each side of the dock. D. A ship is being loaded.")),
      photoEx("pr1-pouring", ex("pr1-8", "Foto: una mujer sirviendo agua de una jarra en un vaso.", L4, 2, "'Filling a glass' = llenando el vaso. 'Drinking' y 'washing' usan el vaso de otra forma.",
        "A. She's drinking from a cup. B. She's washing a glass. C. She's filling a glass with water. D. She's carrying a tray.")),
    ],
  },
  {
    part: 2,
    banner: "/images/banner-p2.svg",
    title: "Part 2 · Question-Response",
    summary: "Escucha una pregunta, un comentario o una propuesta y elige la respuesta que mejor continúa la conversación. Nada está escrito.",
    tip: "Las tres primeras palabras deciden todo. Ante Where/When/Who/Why, descarta cualquier 'Yes/No'.",
    lesson: "part-2-pregunta-respuesta",
    exercises: [
      ex("pr2-1", "Escucha y elige la mejor respuesta.", L3, 0, "'Where' pide un lugar.", "Where is the marketing department? A. On the fourth floor. B. Next Tuesday. C. A new market."),
      ex("pr2-2", "Escucha y elige la mejor respuesta.", L3, 1, "'When' pide un momento: hace dos años.", "When did you start working here? A. In the accounting office. B. About two years ago. C. Yes, I work here."),
      ex("pr2-3", "Escucha y elige la mejor respuesta.", L3, 2, "'Why don't you…?' es una sugerencia, no pide una razón. Se acepta o se rechaza.",
        "Why don't you take the afternoon off? A. Because I'm tired. B. It's off the main road. C. Thanks, I think I will."),
      ex("pr2-4", "Escucha y elige la mejor respuesta.", L3, 1, "Respuesta con duda pero válida: 'I'd guess it was Ms. Ito'.", "Who approved this order? A. The order arrived today. B. I'd guess it was Ms. Ito. C. In a few days."),
      ex("pr2-5", "Escucha y elige la mejor respuesta.", L3, 0, "'How do you like…?' pide una opinión.", "How do you like your new apartment? A. It's much bigger than my old one. B. On Elm Street. C. I like to cook."),
      ex("pr2-6", "Escucha y elige la mejor respuesta.", L3, 0, "Respuesta indirecta: al cliente le gustan las llamadas → mejor llamar.",
        "Should I call the client or send an e-mail? A. He prefers phone calls. B. Yes, you should. C. I sent it yesterday."),
      ex("pr2-7", "Escucha y elige la mejor respuesta.", L3, 2, "Ante una afirmación con información nueva, lo natural es agradecer.",
        "The meeting has been moved to Thursday. A. I moved last year. B. In the meeting room. C. Thanks for letting me know."),
      ex("pr2-8", "Escucha y elige la mejor respuesta.", L3, 1, "Pide una recomendación y recibe una concreta.",
        "Can you recommend a good restaurant nearby? A. I'd recommend him. B. Try the Thai place on Main Street. C. It's a nice neighborhood."),
      ex("pr2-9", "Escucha y elige la mejor respuesta.", L3, 0, "Pregunta negativa: se responde igual que una normal. 'No, hay una más nueva'.",
        "Isn't this the latest version of the software? A. No, there's a newer one. B. It's very late. C. A software engineer."),
      ex("pr2-10", "Escucha y elige la mejor respuesta.", L3, 2, "'What's the best way to get to…?' pide un medio de transporte.",
        "What's the best way to get to the convention center? A. It's a big center. B. About two hundred people. C. The subway is fastest."),
      ex("pr2-11", "Escucha y elige la mejor respuesta.", L3, 1, "Ofrecimiento → se acepta con agradecimiento.",
        "Would you like me to make copies of the report? A. Twenty pages. B. That would help a lot. C. I like the report."),
      ex("pr2-12", "Escucha y elige la mejor respuesta.", L3, 2, "'How long has…been' pide duración desde un punto: since last spring.",
        "How long has Ms. Kim been the manager? A. She manages very well. B. It's a long way. C. Since last spring."),
    ],
  },
  {
    part: 3,
    banner: "/images/banner-p3.svg",
    title: "Part 3 · Conversations",
    summary: "Diálogos cortos con una pregunta. Lee la pregunta antes de escuchar.",
    tip: "Tema y lugar: primeras líneas. ¿Qué hará después?: últimas líneas. La respuesta correcta suele usar sinónimos.",
    lesson: "part-3-4-conversaciones",
    exercises: [
      ex("pr3-1", "¿Qué quiere la mujer?", ["A refund", "A new receipt", "A different size", "A different color"], 2, "Al final pide 'a larger size' = otra talla.",
        "Woman: Hi, I'd like to return this jacket. It's too small. Man: Do you have your receipt? Woman: Yes, here it is. Man: Would you like a refund or a different size? Woman: A larger size, please."),
      ex("pr3-2", "¿Por qué se movió la reunión?", ["The room was unavailable", "A director's flight is late", "The slides aren't ready", "It conflicts with lunch"], 1, "'The director's flight is delayed.'",
        "Man: The quarterly meeting is at three, right? Woman: It was moved to four because the director's flight is delayed. Man: Good, that gives me time to finish the slides."),
      ex("pr3-3", "¿Qué hará probablemente la mujer?", ["Walk to the library", "Cross the street", "Take a taxi", "Buy a ticket from the man"], 1, "El autobús correcto para enfrente: cruzará la calle.",
        "Woman: Excuse me, does this bus go to the city library? Man: No, you need the number twelve. It stops right across the street. Woman: Thank you so much."),
      ex("pr3-4", "¿Qué le piden al hombre?", ["Come for an interview", "Call back on Friday", "Visit the office", "Send samples of his work"], 3, "Portfolio = muestras de su trabajo.",
        "Man: I'm calling about the job advertisement for a graphic designer. Is the position still open? Woman: Yes, it is. Please send your portfolio to our e-mail address by Friday."),
      withImage("pr-x-printer", "Una impresora de oficina con una hoja atascada y una luz roja de aviso.", ex("pr3-5", "¿Qué sugiere el hombre?", ["Buying a new printer", "Calling the manufacturer", "Extending a warranty", "Using another office's printer"], 0, "'Maybe it's time to buy a new one.'",
        "Woman: Our printer keeps jamming. Man: I'll call the repair service. Woman: Actually, the warranty expired last month. Man: Then maybe it's time to buy a new one.")),
      ex("pr3-6", "¿Qué hará probablemente el hombre?", ["Finish the report himself", "Call Tom", "Send the woman some figures", "Visit Tom"], 2, "'I can send them to you' = le enviará las cifras.",
        "Man: Have you finished the budget report? Woman: Almost. I'm just waiting for the sales figures from Tom. Man: He's out sick today, but I can send them to you."),
    ],
  },
  {
    part: 4,
    banner: "/images/banner-p4.svg",
    title: "Part 4 · Talks",
    summary: "Anuncios y mensajes de una sola persona, con una pregunta.",
    tip: "Identifica el tipo de mensaje (anuncio, buzón de voz, tour, noticia) en la primera frase: te dice qué preguntas esperar.",
    lesson: "part-3-4-conversaciones",
    exercises: [
      ex("pr4-1", "¿Dónde se escucha probablemente este anuncio?", ["At an airport", "In a store", "At a library", "In an office"], 1, "'Shoppers', 'purchases', 'registers' → una tienda.",
        "Attention, shoppers. The store will close in fifteen minutes. Please bring your purchases to the front registers."),
      ex("pr4-2", "¿Qué debe llevar el oyente?", ["A payment", "A photo ID", "A medical report", "An insurance card"], 3, "'Please bring your insurance card.'",
        "Hello, this is Doctor Lee's office calling to remind you of your appointment tomorrow at ten A.M. Please bring your insurance card."),
      ex("pr4-3", "¿Qué no está permitido?", ["Taking pictures in an exhibit", "Joining the tour", "Using the staircase", "Eating in the lobby"], 0, "Photography = tomar fotos; prohibido en la exhibición especial.",
        "Welcome to the City Art Museum. Our guided tour begins in five minutes at the main staircase. Photography is not allowed in the special exhibition."),
      ex("pr4-4", "¿Cuál es el propósito de la charla?", ["To announce a promotion", "To explain a sales goal", "To introduce a new colleague", "To describe Chicago"], 2, "Da la bienvenida a una persona que se une al equipo.",
        "Good morning, everyone. Before we start, I'd like to welcome Jessica Ford, who joins our sales team today from our Chicago office."),
      withImage("pr-x-streetmap", "Mapa: Main Street cerrada entre 1st y 5th Avenue; Oak Street, paralela, está abierta.", ex("pr4-5", "¿Por qué está cerrada Main Street?", ["Road repairs", "An accident", "A parade", "Flooding"], 2, "'Closed… for a parade until noon.'",
        "This is a traffic update. Main Street is closed between First and Fifth Avenue for a parade until noon. Drivers should use Oak Street instead.")),
      ex("pr4-6", "¿Para qué debe presionar uno quien llama?", ["To open an account", "To report a lost card", "To hear the hours", "To speak to a manager"], 1, "'To report a lost card, press one.'",
        "Thank you for calling Westside Bank. Our offices are currently closed. Our regular hours are Monday through Friday, nine to five. To report a lost card, press one."),
    ],
  },
  {
    part: 5,
    banner: "/images/banner-p5.svg",
    title: "Part 5 · Incomplete Sentences",
    summary: "Quince oraciones rápidas. Meta: menos de 20 segundos por pregunta.",
    tip: "Primero mira las opciones: si son la misma palabra con distinta terminación, solo necesitas las palabras alrededor del espacio.",
    lesson: "part-5-oraciones",
    exercises: [
      ex("pr5-1", "The report must be submitted ------- Friday at noon.", ["by", "until", "since", "during"], 0, "Fecha límite para algo que se entrega una vez → by."),
      ex("pr5-2", "Our new assistant is very ------- and always finishes her work on time.", ["rely", "reliable", "reliably", "reliance"], 1, "Very + adjetivo después de 'is'."),
      ex("pr5-3", "Mr. Grant ------- in this department since 2019.", ["works", "worked", "has worked", "is working"], 2, "'Since 2019' hasta hoy → present perfect."),
      ex("pr5-4", "The conference was ------- by more than 500 people.", ["attend", "attending", "attendance", "attended"], 3, "Was + participio + by → pasiva."),
      ex("pr5-5", "Please contact Ms. Ruiz ------- you have any questions.", ["if", "despite", "during", "unless"], 0, "Condición: si tienes preguntas → if."),
      ex("pr5-6", "The new manager spoke ------- about the company's future.", ["confident", "confidence", "confidently", "confide"], 2, "Modifica al verbo 'spoke' → adverbio."),
      ex("pr5-7", "------- the heavy traffic, we arrived at the meeting on time.", ["Although", "Despite", "Because", "Unless"], 1, "Contraste + sustantivo ('the heavy traffic') → Despite."),
      ex("pr5-8", "This is the ------- hotel in the city.", ["expensive", "more expensive", "expensively", "most expensive"], 3, "'In the city' compara con todos → superlativo."),
      ex("pr5-9", "Each employee ------- a parking permit.", ["receive", "receives", "receiving", "have received"], 1, "'Each' es singular → receives."),
      ex("pr5-10", "The package will be delivered ------- three business days.", ["within", "among", "along", "between"], 0, "Plazo → within."),
      ex("pr5-11", "She suggested ------- the meeting to next week.", ["move", "moving", "to moving", "moved"], 1, "Suggest + -ing (o suggest that…)."),
      ex("pr5-12", "The manager ------- office is on the third floor is Mr. Lin.", ["who", "whom", "whose", "which"], 2, "La oficina DEL gerente → whose."),
      ex("pr5-13", "We need to hire someone ------- can speak Japanese.", ["which", "whose", "what", "who"], 3, "Persona + sujeto del verbo 'can speak' → who."),
      ex("pr5-14", "The company plans to ------- its operations to South America.", ["expand", "expect", "expose", "explain"], 0, "Expand = expandir. Las demás empiezan igual para confundir."),
      ex("pr5-15", "If you ------- any problems, please call the help desk.", ["will have", "had", "having", "have"], 3, "Condición posible + petición: después de 'if' usamos el presente y la petición va en imperativo (please call). Ojo: en 'Please check if the office will open tomorrow', 'if' introduce una pregunta indirecta (= whether) y ahí 'will' sí es correcto."),
    ],
  },
  {
    part: 6,
    banner: "/images/banner-p6.svg",
    title: "Part 6 · Text Completion",
    summary: "Fragmentos de correos y avisos con un espacio. Lee la oración anterior.",
    tip: "Revisa el tiempo verbal del resto del texto y la relación con la oración anterior (contraste, suma, resultado).",
    lesson: "part-6-textos",
    exercises: [
      ex("pr6-1", "\"The store will be closed on Monday for inventory. -------, all online orders will still be shipped as usual.\"", ["However", "Therefore", "For example", "Similarly"], 0,
        "La tienda cierra, pero los pedidos en línea siguen: contraste → However."),
      ex("pr6-2", "\"Thank you for your application. We ------- it carefully and will contact you within two weeks.\"", ["reviewed", "will review", "reviewing", "have been reviewed"], 1,
        "Va unido a 'will contact you' → también futuro: will review."),
      ex("pr6-3", "\"The training session has been rescheduled. -------\" ¿Qué oración sigue?", ["It will now take place on May 3.", "Our cafeteria serves lunch daily.", "The CEO enjoys golf.", "Please pay your invoice."], 0,
        "Si se reprogramó, lo lógico es dar la nueva fecha."),
      ex("pr6-4", "\"All visitors must sign in at the front desk. Visitor badges must be worn ------- at all times.\"", ["visible", "visibly", "visibility", "vision"], 1,
        "Modifica al verbo 'be worn' → adverbio: visibly."),
      ex("pr6-5", "\"We are pleased to announce that Ms. Han has been ------- to senior manager.\"", ["promote", "promoting", "promoted", "promotion"], 2, "Has been + participio → pasiva."),
      ex("pr6-6", "\"Our new branch is located on Fifth Avenue. It is easy to reach ------- public transportation.\"", ["with", "at", "on", "by"], 3, "Medio de transporte → by (by bus, by train, by public transportation)."),
    ],
  },
  {
    part: 7,
    banner: "/images/banner-p7.svg",
    title: "Part 7 · Reading Comprehension",
    summary: "Textos cortos con una pregunta: propósito, detalle, inferencia, sinónimo y cruce de datos.",
    tip: "Lee la pregunta primero, busca la palabra clave en el texto y desconfía de la opción que copia palabras exactas.",
    lesson: "part-7-lectura",
    exercises: [
      ex("pr7-1", "**NOTICE** — The north elevator will be out of service from June 3 to June 5 for maintenance. Please use the south elevator or the stairs.\n\n¿Cuál es el propósito del aviso?",
        ["To announce a temporary closure", "To advertise a new building", "To introduce new staff", "To request repairs"], 0, "Out of service por tres días = cierre temporal."),
      ex("pr7-2", "**From:** Ana Ruiz · **To:** All staff\nI'll be out of the office until Monday. For urgent matters, please contact Peter Wong at extension 245.\n\n¿Qué debe hacer el personal si algo es urgente?",
        ["Wait until Monday", "Call Ms. Ruiz", "Contact Mr. Wong", "Send an e-mail to all staff"], 2, "'For urgent matters, please contact Peter Wong.'"),
      ex("pr7-3", "**SALE!** All winter jackets 40% off this weekend only. Members receive an extra 10% off.\n\n¿Qué se indica sobre la oferta?",
        ["It lasts one month.", "It is for a limited time.", "It includes all products.", "It is only for members."], 1, "'This weekend only' = tiempo limitado. Los miembros reciben un descuento extra, pero la oferta es para todos."),
      ex("pr7-4", "Ms. Lee — Your car is **ready** for pickup. We replaced the front tires and changed the oil. Total: $320. We're open until 6 P.M.\n\nLa palabra \"ready\" significa casi lo mismo que:",
        ["prepared", "willing", "quick", "early"], 0, "Ready for pickup = listo/preparado para recogerse."),
      ex("pr7-5", "**Lisa (1:05 P.M.):** Hi Tom, the client moved our call to 3 P.M. Can you still join?\n**Tom (1:07 P.M.):** I have a dentist appointment then.\n\n¿Qué quiere decir Tom?",
        ["He will call the client.", "He agrees with the time.", "He can't join the call.", "He needs a dentist recommendation."], 2, "Tiene cita a esa hora: indirectamente dice que no puede."),
      ex("pr7-6", "Greenway Café is hiring part-time baristas. Experience preferred but not required. Apply in person with your résumé.\n\n¿Qué es cierto sobre el empleo?",
        ["It is full-time.", "Experience is necessary.", "Applicants must visit the café.", "Applications are online only."], 2, "'Apply in person' = ir al café en persona."),
      ex("pr7-7", "**Invoice #881** — Office chairs (5): $750 · Delivery: $50 · Total: $800\n\n¿Cuánto costó cada silla?", ["$50", "$160", "$750", "$150"], 3,
        "$750 ÷ 5 sillas = $150. El envío no cuenta en el precio de cada silla."),
      withImage("pr-x-rooms", "Plano de dos salas: una pequeña para 10 personas ($100 al día) y una grande para 40 ($300 al día).", ex("pr7-8", "**Ad:** Conference rooms — Small room (10 people): $100/day · Large room (40 people): $300/day\n**E-mail:** We need a room for 25 people for one day.\n\n¿Cuánto pagará probablemente?",
        ["$100", "$200", "$300", "$400"], 2, "Para 25 personas no alcanza el salón pequeño (10); necesita el grande: $300. Hay que cruzar los dos textos.")),
    ],
  },
];

/** Los ejercicios originales son meta 600; se suman los de 785 y 900 de practice-levels.ts. */
/** Explicación por opción (scripts/notes): se une por el texto de la opción, porque el banco reordena las opciones. */
const withNotes = (e: Exercise): Exercise => {
  const n = OPTION_NOTES[e.id];
  return n ? { ...e, notes: e.options.map((o) => n[o] ?? "") } : e;
};

export const practiceParts: PracticePart[] = baseParts.map((p) => ({
  ...p,
  exercises: [...p.exercises.map((e) => ({ ...e, level: e.level ?? (600 as const) })), ...levelExercises[p.part], ...bankFor(p.part)].map(withNotes),
}));

export const LEVELS = [
  { value: 600, label: "Meta 600", short: "600", description: "Preguntas TOEIC directas: detalle, vocabulario de oficina, tiempos verbales y tipo de palabra." },
  { value: 785, label: "Meta 785", short: "785", description: "Paráfrasis, trampas de sonido parecido, colocaciones y datos que hay que cruzar entre textos." },
  { value: 900, label: "Meta 900+", short: "900+", description: "Lo más difícil del examen: inferencias, intención del hablante, gráficos, inversiones y sinónimos poco obvios." },
] as const;
