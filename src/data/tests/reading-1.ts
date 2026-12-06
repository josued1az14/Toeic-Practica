import type { Option, Test } from "@/lib/types";

/** Atajo para escribir opciones: opts("they", "their", ...) → A, B, C, D */
const opts = (...texts: string[]): Option[] =>
  texts.map((text, i) => ({ id: (["A", "B", "C", "D"] as const)[i], text }));

export const reading1: Test = {
  id: "reading-1",
  title: "Simulacro 1 · Reading",
  section: "reading",
  description:
    "Media prueba (50 preguntas) con la misma proporción del examen real: Part 5, Part 6 y Part 7 con textos simples, dobles y triples.",
  minutes: 38,
  sets: [
    /* ======================= PART 5 ======================= */
    {
      id: "r1-p5",
      part: 5,
      intro:
        "A word or phrase is missing in each of the sentences below. Four answer choices are given below each sentence. Select the best answer to complete the sentence.",
      questions: [
        {
          id: "r1-101",
          prompt: "The marketing team will present ------- findings at Thursday's meeting.",
          options: opts("they", "their", "them", "theirs"),
          answer: "B",
          skill: "pronombres",
          explanation:
            "Antes de un sustantivo (findings) va un adjetivo posesivo: **their**. 'They' es sujeto, 'them' es objeto y 'theirs' reemplaza al sustantivo, no va antes de él.",
        },
        {
          id: "r1-102",
          prompt: "Ms. Alvarez was promoted because she handled the client's complaint very -------.",
          options: opts("profession", "professional", "professionally", "professionalism"),
          answer: "C",
          skill: "tipos de palabra",
          explanation:
            "La palabra describe CÓMO manejó la queja (el verbo 'handled'), así que necesitamos un adverbio: **professionally**. 'Very' + adverbio también es correcto.",
        },
        {
          id: "r1-103",
          prompt: "All employees must complete the safety training ------- the end of the month.",
          options: opts("by", "until", "since", "during"),
          answer: "A",
          skill: "preposiciones",
          explanation:
            "**By** marca una fecha límite (a más tardar). 'Until' se usa para algo que continúa hasta ese momento (work until 5), no para una tarea que se termina.",
        },
        {
          id: "r1-104",
          prompt: "The new software allows staff to track expenses more ------- than the old system.",
          options: opts("efficient", "efficiency", "efficiently", "efficiencies"),
          answer: "C",
          skill: "tipos de palabra",
          explanation:
            "'More ___ than' compara cómo se hace la acción 'track'. Una acción se describe con adverbio: **efficiently**.",
        },
        {
          id: "r1-105",
          prompt: "Since the company ------- its headquarters to Denver, travel costs have dropped significantly.",
          options: opts("moves", "is moving", "will move", "moved"),
          answer: "D",
          skill: "tiempos verbales",
          explanation:
            "Patrón clásico: 'Since + pasado simple' con la oración principal en present perfect ('have dropped'). La mudanza ocurrió en un momento del pasado: **moved**.",
        },
        {
          id: "r1-106",
          prompt: "Applicants should submit a résumé ------- two letters of reference to the human resources office.",
          options: opts("as well as", "in case", "so that", "even though"),
          answer: "A",
          skill: "conectores",
          explanation:
            "Se necesita algo que una dos sustantivos (résumé y letters): **as well as** = además de. Las otras opciones introducen oraciones completas con sujeto y verbo.",
        },
        {
          id: "r1-107",
          prompt: "The hotel's main ballroom can ------- up to 200 guests for banquets and receptions.",
          options: opts("participate", "attend", "accommodate", "arrive"),
          answer: "C",
          skill: "vocabulario",
          explanation:
            "**Accommodate** = tener capacidad para / alojar. 'Participate' y 'arrive' no llevan objeto directo, y 'attend' significa asistir (lo hacen las personas, no el salón).",
        },
        {
          id: "r1-108",
          prompt: "Customers who are not ------- satisfied with their purchase may return it within 30 days.",
          options: opts("complete", "completed", "completion", "completely"),
          answer: "D",
          skill: "tipos de palabra",
          explanation:
            "La palabra modifica al adjetivo 'satisfied'. Un adjetivo se modifica con un adverbio: **completely** satisfied.",
        },
        {
          id: "r1-109",
          prompt: "By the time the new shelves arrive, the warehouse staff ------- the storage area.",
          options: opts("will have cleaned", "clean", "have cleaned", "cleaning"),
          answer: "A",
          skill: "tiempos verbales",
          explanation:
            "'By the time + presente' habla del futuro, y la limpieza estará terminada antes de ese momento: future perfect, **will have cleaned**.",
        },
        {
          id: "r1-110",
          prompt: "The board approved the budget proposal ------- some members expressed concerns about the costs.",
          options: opts("although", "because of", "despite", "however"),
          answer: "A",
          skill: "conectores",
          explanation:
            "Después del espacio viene una oración completa (sujeto 'some members' + verbo 'expressed') y la idea es de contraste: **although**. 'Despite' y 'because of' van con sustantivos; 'however' no une dos oraciones así.",
        },
        {
          id: "r1-111",
          prompt: "Mr. Chen asked his assistant to ------- the meeting until next Tuesday because of a scheduling conflict.",
          options: opts("postpone", "prevent", "proceed", "persuade"),
          answer: "A",
          skill: "vocabulario",
          explanation:
            "**Postpone** = posponer. La pista es 'until next Tuesday' y 'scheduling conflict'. Las demás empiezan con 'p' a propósito: el TOEIC usa palabras parecidas para confundir.",
        },
        {
          id: "r1-112",
          prompt: "The quarterly report must be reviewed by the finance director before it is ------- to shareholders.",
          options: opts("distribute", "distributing", "distribution", "distributed"),
          answer: "D",
          skill: "voz pasiva",
          explanation:
            "'It is ___ to shareholders': el reporte no distribuye, ES distribuido. Voz pasiva = be + participio: **distributed**.",
        },
        {
          id: "r1-113",
          prompt: "Ridgeway Electronics has become one of the most ------- suppliers of computer parts in the region.",
          options: opts("reliable", "rely", "reliably", "reliance"),
          answer: "A",
          skill: "tipos de palabra",
          explanation:
            "Entre 'the most' y el sustantivo 'suppliers' va un adjetivo: **reliable** (confiable).",
        },
        {
          id: "r1-114",
          prompt: "------- the delay in delivery, the store offered all affected customers a 15 percent discount.",
          options: opts("Because", "Although", "Due to", "In order to"),
          answer: "C",
          skill: "conectores",
          explanation:
            "'The delay in delivery' es un sustantivo, no una oración (no tiene verbo). Con sustantivo se usa **due to** (debido a). 'Because' necesitaría sujeto + verbo.",
        },
        {
          id: "r1-115",
          prompt: "Interns are encouraged to ask questions ------- they are unsure about how to complete a task.",
          options: opts("whereas", "whenever", "unless", "whether"),
          answer: "B",
          skill: "conectores",
          explanation:
            "**Whenever** = cada vez que. Tiene sentido: pregunten cada vez que tengan dudas. 'Unless' (a menos que) diría lo contrario.",
        },
        {
          id: "r1-116",
          prompt: "The renovation of the main lobby is expected to be completed ------- three weeks.",
          options: opts("among", "along", "during", "within"),
          answer: "D",
          skill: "preposiciones",
          explanation:
            "**Within** + periodo = dentro de / en un plazo de. 'During' va con un evento o periodo concreto (during the meeting), no con una cantidad de tiempo como plazo.",
        },
        {
          id: "r1-117",
          prompt: "Of all the candidates interviewed, Ms. Okafor was the ------- qualified for the managerial role.",
          options: opts("most", "more", "much", "many"),
          answer: "A",
          skill: "comparativos",
          explanation:
            "'Of all the candidates' compara a una persona con todo el grupo: superlativo, 'the **most** qualified'. 'More' compara solo dos cosas.",
        },
      ],
    },

    /* ======================= PART 6 ======================= */
    {
      id: "r1-p6-1",
      part: 6,
      intro: "Read the text that follows. A word, phrase, or sentence is missing in parts of the text. Select the best answer to complete the text.",
      passages: [
        {
          kind: "E-mail",
          header: ["To: All staff", "From: Facilities Department", "Date: June 2", "Subject: North parking lot"],
          body:
            "Please be advised that the north parking lot will be closed from Monday, June 9, to Wednesday, June 11, while it is being {{1}}. During this period, employees are asked to park in the south lot or at the Greenfield Public Garage on Elm Street. {{2}}\n\nThe company will reimburse garage fees for these three days. Simply submit your receipts to the accounting department {{3}} Friday, June 13.\n\nWe apologize for any {{4}} this may cause and appreciate your patience.",
        },
      ],
      questions: [
        {
          id: "r1-118",
          options: opts("resurface", "resurfacing", "resurfaced", "resurfaces"),
          answer: "C",
          skill: "voz pasiva",
          explanation:
            "'While it is being ___': el estacionamiento recibe la acción. Pasiva continua = being + participio: **resurfaced** (repavimentado).",
        },
        {
          id: "r1-119",
          options: opts(
            "The new parking lot will open next year.",
            "The south lot has limited spaces, so we recommend arriving early.",
            "Thank you for attending last week's safety training.",
            "Our cafeteria menu has been updated for the summer."
          ),
          answer: "B",
          skill: "insertar oración",
          explanation:
            "La oración anterior habla de dónde estacionarse. La única que continúa ese tema es el consejo sobre el south lot. Las demás cambian de tema por completo.",
        },
        {
          id: "r1-120",
          options: opts("as soon as", "prior", "no later than", "until then"),
          answer: "C",
          skill: "preposiciones",
          explanation:
            "**No later than** + fecha = a más tardar. 'As soon as' necesita una oración, 'prior' necesitaría 'to', y 'until then' no puede ir antes de una fecha.",
        },
        {
          id: "r1-121",
          options: opts("inconvenient", "inconvenience", "inconveniently", "convenience"),
          answer: "B",
          skill: "tipos de palabra",
          explanation:
            "Después de 'any' va un sustantivo: **inconvenience**. 'Convenience' es sustantivo, pero significa lo contrario (comodidad).",
        },
      ],
    },
    {
      id: "r1-p6-2",
      part: 6,
      intro: "Read the text that follows. A word, phrase, or sentence is missing in parts of the text. Select the best answer to complete the text.",
      passages: [
        {
          kind: "Advertisement",
          header: ["Harbor View Catering"],
          body:
            "Harbor View Catering is pleased to announce that we are expanding our services. Starting next month, we {{1}} weekday lunch delivery to offices throughout the downtown area. Orders of ten meals or more will be delivered free of charge. {{2}}, first-time customers will receive 20 percent off their initial order.\n\nOur menu features fresh, locally sourced ingredients and includes vegetarian and gluten-free {{3}}. {{4}} Visit www.harborviewcatering.com to view the full menu.",
        },
      ],
      questions: [
        {
          id: "r1-122",
          options: opts("offered", "have offered", "were offering", "will offer"),
          answer: "D",
          skill: "tiempos verbales",
          explanation: "'Starting next month' indica futuro: **will offer**.",
        },
        {
          id: "r1-123",
          options: opts("However", "Instead", "Otherwise", "In addition"),
          answer: "D",
          skill: "conectores",
          explanation:
            "Se suma otro beneficio (entrega gratis + descuento): **In addition** (además). 'However' indicaría contraste.",
        },
        {
          id: "r1-124",
          options: opts("opinions", "operations", "options", "occasions"),
          answer: "C",
          skill: "vocabulario",
          explanation: "Un menú incluye **options** (opciones) vegetarianas y sin gluten.",
        },
        {
          id: "r1-125",
          options: opts(
            "Our dinner cruise departs every evening at 7 P.M.",
            "Orders must be placed by 10 A.M. for same-day delivery.",
            "Unfortunately, our office will be closed for renovations.",
            "Please return the completed form to human resources."
          ),
          answer: "B",
          skill: "insertar oración",
          explanation:
            "El anuncio trata del servicio de entrega de almuerzos. La hora límite para pedir encaja con eso; las otras opciones contradicen el anuncio o no tienen relación.",
        },
      ],
    },

    /* ======================= PART 7 – SINGLE ======================= */
    {
      id: "r1-p7-1",
      part: 7,
      intro: "Questions refer to the following text-message chain.",
      passages: [
        {
          kind: "Text-message chain",
          body:
            "**Daniel Ruiz (9:12 A.M.)**: Hi Priya, I'm stuck in traffic on Route 9. There was an accident near the bridge.\n\n**Priya Shah (9:13 A.M.)**: Oh no. The client from Novak Industries arrives at 9:30.\n\n**Daniel Ruiz (9:14 A.M.)**: I know. Could you take them to Conference Room B and start with the product video?\n\n**Priya Shah (9:15 A.M.)**: Sure thing. Is the laptop already set up in there?\n\n**Daniel Ruiz (9:15 A.M.)**: It should be. I tested it yesterday afternoon.\n\n**Priya Shah (9:16 A.M.)**: OK. I'll let them know you're on your way.",
        },
      ],
      questions: [
        {
          id: "r1-126",
          prompt: "Why is Mr. Ruiz late?",
          options: opts("He missed a train.", "He had a meeting with another client.", "His car broke down.", "He is delayed by traffic."),
          answer: "D",
          skill: "detalle",
          explanation: "Lo dice en el primer mensaje: 'I'm stuck in traffic… There was an accident'. Ojo: el accidente causa el tráfico, pero no fue su carro.",
        },
        {
          id: "r1-127",
          prompt: "At 9:15 A.M., what does Mr. Ruiz mean when he writes, \"It should be\"?",
          options: opts(
            "He believes the equipment is ready.",
            "He wants Ms. Shah to buy a new laptop.",
            "He is not sure which room is reserved.",
            "He thinks the video is too long."
          ),
          answer: "A",
          skill: "intención",
          explanation:
            "Responde a 'Is the laptop already set up?' y agrega 'I tested it yesterday'. 'It should be' = debería estar listo. Para estas preguntas siempre lee el mensaje anterior y el siguiente.",
        },
      ],
    },
    {
      id: "r1-p7-2",
      part: 7,
      intro: "Questions refer to the following advertisement.",
      passages: [
        {
          kind: "Advertisement",
          header: ["Lakeside Medical Center", "Administrative Assistant (Full-Time)"],
          body:
            "Lakeside Medical Center is seeking an organized and friendly administrative assistant to join our outpatient clinic. Responsibilities include scheduling patient appointments, answering phone inquiries, and maintaining patient records.\n\n**Requirements:**\n• At least two years of office experience, preferably in a healthcare setting\n• Strong computer skills, including familiarity with spreadsheet software\n• Ability to communicate clearly with patients and staff\n\nBilingual candidates (English and Spanish) are strongly preferred.\n\nWe offer competitive pay, health insurance, and paid vacation. To apply, send a cover letter and résumé to hr@lakesidemedical.org by March 15. Interviews will begin the following week.",
        },
      ],
      questions: [
        {
          id: "r1-128",
          prompt: "What is NOT mentioned as a responsibility of the position?",
          options: opts("Scheduling appointments", "Answering telephone calls", "Training new nurses", "Keeping patient records"),
          answer: "C",
          skill: "NOT question",
          explanation:
            "En preguntas con NOT, ve tachando: appointments ✓, phone inquiries ✓, records ✓. Capacitar enfermeras no aparece.",
        },
        {
          id: "r1-129",
          prompt: "What is indicated about the position?",
          options: opts(
            "Speaking Spanish is an advantage.",
            "It is a part-time job.",
            "A medical degree is required.",
            "It begins on March 15."
          ),
          answer: "A",
          skill: "detalle",
          explanation:
            "'Bilingual candidates (English and Spanish) are strongly preferred' = hablar español es una ventaja. Es full-time, no pide título médico y el 15 de marzo es la fecha límite para aplicar, no el inicio.",
        },
        {
          id: "r1-130",
          prompt: "When will interviews most likely begin?",
          options: opts("Before March 15", "During the week after March 15", "Next year", "On the day applications are received"),
          answer: "B",
          skill: "inferencia",
          explanation: "'Send… by March 15. Interviews will begin the following week' → la semana después del 15 de marzo.",
        },
      ],
    },
    {
      id: "r1-p7-3",
      part: 7,
      intro: "Questions refer to the following memo.",
      passages: [
        {
          kind: "Memo",
          header: ["MEMO", "To: All Sales Staff", "From: Linda Park, Regional Sales Manager", "Date: October 3", "Re: New expense reporting system"],
          body:
            "Beginning November 1, all travel and meal expenses must be submitted through ExpenseTrack, our new online reporting tool. Paper forms will no longer be accepted after October 31.\n\nTo help you get started, the IT department will hold two training sessions: Tuesday, October 14, at 10 A.M., and Thursday, October 16, at 3 P.M. Both sessions will take place in Room 204 and will last about one hour. Attendance at one session is required.\n\nPlease note that receipts must still be kept for all expenses over $25. These can be photographed with your phone and uploaded directly to ExpenseTrack.\n\nIf you have questions, contact Marcus Lee in IT at extension 418.",
        },
      ],
      questions: [
        {
          id: "r1-131",
          prompt: "What is the purpose of the memo?",
          options: opts(
            "To introduce a new sales manager",
            "To reduce the travel budget",
            "To schedule a sales conference",
            "To announce a change in how expenses are reported"
          ),
          answer: "D",
          skill: "idea principal",
          explanation: "El propósito casi siempre está en las primeras líneas: los gastos se reportarán con una nueva herramienta en línea.",
        },
        {
          id: "r1-132",
          prompt: "What are sales staff required to do?",
          options: opts("Attend one training session", "Attend both training sessions", "Submit paper forms by November 1", "Call Marcus Lee before October 14"),
          answer: "A",
          skill: "detalle",
          explanation: "'Attendance at one session is required.' Trampa: 'both sessions' aparece en el texto, pero para decir dónde son.",
        },
        {
          id: "r1-133",
          prompt: "What is suggested about receipts?",
          options: opts("They are no longer necessary.", "They can be submitted digitally.", "They must be mailed to the IT department.", "They are only needed for meals."),
          answer: "B",
          skill: "paráfrasis",
          explanation:
            "'Photographed with your phone and uploaded' = **submitted digitally**. El TOEIC casi nunca repite las palabras del texto: usa sinónimos.",
        },
      ],
    },
    {
      id: "r1-p7-4",
      part: 7,
      intro: "Questions refer to the following article.",
      passages: [
        {
          kind: "Article",
          body:
            "GREENVILLE (May 12) — Fresh Basket, the regional grocery chain, announced yesterday that it will open its first store in Greenville this fall. — [1] — The 40,000-square-foot store will be located in the former Hartley Furniture building on Main Street, which has been empty since 2022.\n\nCompany spokesperson Rachel Kim said the location was chosen because of its easy access from the highway and its large parking area. — [2] — The store is expected to create approximately 120 jobs, and hiring will begin in August.\n\nIn addition to groceries, the Greenville store will feature a bakery, a pharmacy, and a café with outdoor seating. — [3] — Fresh Basket currently operates 18 stores in three states.\n\nLocal business owners have mostly welcomed the news. \"More shoppers downtown means more customers for all of us,\" said Tom Bradley, owner of Bradley's Hardware. — [4] —",
        },
      ],
      questions: [
        {
          id: "r1-134",
          prompt: "What is the article mainly about?",
          options: opts("The closing of a furniture store", "The opening of a new grocery store", "A highway construction project", "A local job fair"),
          answer: "B",
          skill: "idea principal",
          explanation: "La primera oración lo dice: Fresh Basket abrirá su primera tienda en Greenville.",
        },
        {
          id: "r1-135",
          prompt: "What is indicated about the building on Main Street?",
          options: opts("It was built recently.", "It is owned by Tom Bradley.", "It has been vacant for some time.", "It has no parking area."),
          answer: "C",
          skill: "paráfrasis",
          explanation: "'Has been empty since 2022' = **vacant for some time**. Además, el artículo dice que tiene un estacionamiento grande.",
        },
        {
          id: "r1-136",
          prompt: "When will Fresh Basket start hiring employees?",
          options: opts("In May", "In August", "In the fall", "In 2022"),
          answer: "B",
          skill: "detalle",
          explanation: "'Hiring will begin in August.' Trampa: 'this fall' es cuando abre la tienda.",
        },
        {
          id: "r1-137",
          prompt:
            "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"It will also offer a home delivery service for customers within a ten-mile radius.\"",
          options: opts("[1]", "[2]", "[3]", "[4]"),
          answer: "C",
          skill: "insertar oración",
          explanation:
            "'It will **also** offer…' agrega otro servicio, así que va justo después de la lista de servicios (bakery, pharmacy, café): posición [3].",
        },
      ],
    },
    {
      id: "r1-p7-5",
      part: 7,
      intro: "Questions refer to the following online review.",
      passages: [
        {
          kind: "Online review",
          header: ["★★★★☆ Reviewed by Hannah Morris · April 2"],
          body:
            "I stayed at the Bayside Inn for three nights while attending a conference downtown. The room was clean and spacious, and the staff at the front desk were extremely helpful — they even arranged a taxi for me at 5 A.M. on my last day.\n\nThe free breakfast had plenty of choices, although the coffee was often cold by 8:30. My only real complaint is the Wi-Fi, which was slow in the evenings and made it difficult to prepare my presentation.\n\nStill, given its location just two blocks from the convention center, I would definitely stay here again.",
        },
      ],
      questions: [
        {
          id: "r1-138",
          prompt: "Why did Ms. Morris travel?",
          options: opts("To take a vacation", "To visit relatives", "To interview for a job", "To attend a conference"),
          answer: "D",
          skill: "detalle",
          explanation: "'While attending a conference downtown.'",
        },
        {
          id: "r1-139",
          prompt: "What did Ms. Morris mainly complain about?",
          options: opts("The internet connection", "The size of the room", "The hotel's location", "The front desk staff"),
          answer: "A",
          skill: "paráfrasis",
          explanation: "'My only real complaint is the Wi-Fi' → Wi-Fi = **internet connection**. El café frío es una queja menor.",
        },
        {
          id: "r1-140",
          prompt: "What is suggested about the Bayside Inn?",
          options: opts("It charges extra for breakfast.", "It was recently renovated.", "It offers an airport shuttle.", "It is close to the convention center."),
          answer: "D",
          skill: "inferencia",
          explanation: "'Just two blocks from the convention center.' El desayuno es gratis, y del taxi solo dice que lo pidieron, no que tengan transporte propio.",
        },
      ],
    },

    /* ======================= PART 7 – DOUBLE ======================= */
    {
      id: "r1-p7-6",
      part: 7,
      intro: "Questions refer to the following Web page and e-mail.",
      passages: [
        {
          kind: "Web page",
          header: ["Westbridge Business Center — Spring Workshops"],
          body:
            "| Workshop | Date | Time | Fee\n| Effective Presentations | April 3 | 9:00 A.M.–12:00 P.M. | $80\n| Time Management for Teams | April 10 | 1:00–4:00 P.M. | $75\n| Social Media Marketing Basics | April 17 | 9:00 A.M.–12:00 P.M. | $90\n| Negotiation Skills | April 24 | 1:00–5:00 P.M. | $110\n\nMembers of the Westbridge Business Association receive a 10% discount on all workshop fees. Registration closes three days before each workshop.",
        },
        {
          kind: "E-mail",
          header: ["To: registration@westbridgebc.com", "From: Olivia Grant", "Date: April 12", "Subject: Registration"],
          body:
            "Hello,\n\nI would like to register two employees from my company, Grant & Lowe Accounting, for the workshop on social media marketing. Our firm joined the Westbridge Business Association last year, so I understand we are eligible for a discount.\n\nCould you also tell me whether the workshop room has a projector? One of my employees would like to share a short sample of our current campaign during the session.\n\nThank you,\nOlivia Grant",
        },
      ],
      questions: [
        {
          id: "r1-141",
          prompt: "What is the purpose of the e-mail?",
          options: opts("To cancel a registration", "To offer to teach a workshop", "To request a refund", "To sign up staff for a workshop"),
          answer: "D",
          skill: "idea principal",
          explanation: "'I would like to register two employees' = inscribir personal.",
        },
        {
          id: "r1-142",
          prompt: "On what date will Ms. Grant's employees attend a workshop?",
          options: opts("April 3", "April 10", "April 17", "April 24"),
          answer: "C",
          skill: "cruzar textos",
          explanation: "El correo dice 'social media marketing'; la tabla de la página web dice que ese taller es el 17 de abril. Hay que cruzar los dos textos.",
        },
        {
          id: "r1-143",
          prompt: "How much will Ms. Grant most likely pay for each employee?",
          options: opts("$75", "$81", "$90", "$99"),
          answer: "B",
          skill: "cruzar textos",
          explanation: "El taller cuesta $90 y su empresa es miembro de la asociación (10% de descuento): 90 − 9 = **$81**. La trampa es $90.",
        },
        {
          id: "r1-144",
          prompt: "What does Ms. Grant ask about?",
          options: opts("Parking near the center", "Equipment in the workshop room", "Lunch options", "Certificates of completion"),
          answer: "B",
          skill: "paráfrasis",
          explanation: "Pregunta si hay un proyector: projector = **equipment**.",
        },
        {
          id: "r1-145",
          prompt: "What is true about registration for the workshop Ms. Grant mentions?",
          options: opts(
            "It had already closed when she wrote.",
            "It was still open when she wrote.",
            "It must be completed in person.",
            "It requires a membership card number."
          ),
          answer: "B",
          skill: "cruzar textos",
          explanation:
            "El registro cierra tres días antes del taller (17 − 3 = 14 de abril). Ella escribió el 12 de abril, así que todavía estaba abierto.",
        },
      ],
    },

    /* ======================= PART 7 – TRIPLE ======================= */
    {
      id: "r1-p7-7",
      part: 7,
      intro: "Questions refer to the following notice and e-mails.",
      passages: [
        {
          kind: "Notice",
          header: ["Corvan Tech Annual Volunteer Day — Saturday, September 20"],
          body:
            "Choose one of the following projects:\n\n| Project | Time | Location | Limit\n| Riverside Park Cleanup | 8:00 A.M.–12:00 P.M. | East entrance of Riverside Park | 30 volunteers\n| Food Bank Sorting | 9:00 A.M.–1:00 P.M. | Hillcrest Community Food Bank | 20 volunteers\n| School Garden Project | 10:00 A.M.–2:00 P.M. | Maple Street Elementary School | 15 volunteers\n\nLunch will be provided for all volunteers at 1:30 P.M. at the Corvan Tech main office. Sign up through the employee portal by September 12.",
        },
        {
          kind: "E-mail",
          header: ["To: Amanda Torres, Community Relations", "From: Jason Whitfield", "Date: September 10", "Subject: Volunteer Day"],
          body:
            "Hi Amanda,\n\nI tried to sign up for the food bank project on the portal, but it says it's already full. Is there a waiting list? If not, I'm happy to join another project, but I have a family event that afternoon, so I need to be finished by noon.\n\nAlso, my brother-in-law would like to volunteer with us. Is that allowed?\n\nThanks,\nJason",
        },
        {
          kind: "E-mail",
          header: ["To: Jason Whitfield", "From: Amanda Torres", "Date: September 11", "Subject: RE: Volunteer Day"],
          body:
            "Hi Jason,\n\nUnfortunately, there is no waiting list for the food bank project this year. Based on your schedule, the project that would work best for you still has a few spots, so I've signed you up for it.\n\nAs for your brother-in-law, family members are welcome, but they need to fill out a waiver form, which I've attached. Please return it by Friday.\n\nBest,\nAmanda",
        },
      ],
      questions: [
        {
          id: "r1-146",
          prompt: "What is indicated about the lunch on Volunteer Day?",
          options: opts(
            "It will be served at the food bank.",
            "Volunteers must bring their own food.",
            "It will be served at the company's office.",
            "It will begin at noon."
          ),
          answer: "C",
          skill: "detalle",
          explanation: "'Lunch will be provided… at 1:30 P.M. at the Corvan Tech main office.'",
        },
        {
          id: "r1-147",
          prompt: "Why did Mr. Whitfield write to Ms. Torres?",
          options: opts("To complain about the employee portal", "To organize a new project", "To ask about joining a project", "To cancel his registration"),
          answer: "C",
          skill: "idea principal",
          explanation: "El proyecto que quería estaba lleno y pregunta por una lista de espera o por otro proyecto: quiere unirse a uno.",
        },
        {
          id: "r1-148",
          prompt: "Which project has Ms. Torres most likely signed Mr. Whitfield up for?",
          options: opts("Riverside Park Cleanup", "Food Bank Sorting", "School Garden Project", "None of the projects"),
          answer: "A",
          skill: "cruzar textos",
          explanation:
            "Él necesita terminar antes del mediodía. Según la tabla, solo la limpieza del parque termina a las 12:00 P.M. Ella dice que eligió el que mejor encajaba con su horario.",
        },
        {
          id: "r1-149",
          prompt: "What does Ms. Torres ask Mr. Whitfield to do?",
          options: opts("Sign up again on the portal", "Return a form", "Contact the elementary school", "Pick up lunch for the team"),
          answer: "B",
          skill: "detalle",
          explanation: "'They need to fill out a waiver form… Please return it by Friday.'",
        },
        {
          id: "r1-150",
          prompt: "What can be inferred about Mr. Whitfield?",
          options: opts(
            "He is in charge of the food bank project.",
            "He works at Maple Street Elementary School.",
            "He volunteered at the food bank last year.",
            "He will probably not attend the volunteer lunch."
          ),
          answer: "D",
          skill: "cruzar textos",
          explanation:
            "El almuerzo es a la 1:30 P.M. y él tiene un evento familiar en la tarde. Para inferir esto hay que juntar la información de los dos primeros textos.",
        },
      ],
    },
  ],
};
