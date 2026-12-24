import type { Lesson } from "@/lib/types";

/** Estrategias por parte. Los ejercicios son propios: no se repiten en los simulacros. */
export const strategyLessons: Lesson[] = [
  {
    slug: "part-1-fotografias",
    category: "estrategia",
    title: "Part 1 · Fotografías",
    summary: "Describe lo que ves, no lo que imaginas. Las trampas mencionan objetos de la foto con acciones falsas.",
    parts: [1],
    blocks: [
      { type: "p", text: "Ves una foto y escuchas 4 frases. Solo una describe la foto con exactitud. Son 6 preguntas en el examen real." },
      { type: "h", text: "Método en 3 pasos" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Antes del audio (3 segundos):** mira la foto y pregúntate: ¿hay personas? ¿qué hacen? ¿dónde están las cosas?",
          "**Mientras escuchas:** marca mentalmente ✓ o ✗ en cada frase. No esperes a oír las 4 para decidir.",
          "**Si dudas:** elige la frase más simple y segura. La respuesta correcta casi nunca adivina cosas que no se ven.",
        ],
      },
      { type: "h", text: "Las 3 trampas favoritas" },
      {
        type: "table",
        headers: ["Trampa", "Ejemplo", "Por qué es falsa"],
        rows: [
          ["Objeto correcto, acción falsa", "She's drinking coffee (hay una taza, pero ella escribe)", "La taza existe, pero nadie la usa"],
          ["Pasiva continua sin personas", "The boxes are being moved", "'Are being + participio' = alguien lo hace AHORA"],
          ["Palabra que suena parecida", "She's walking / She's working", "Escucha la frase completa, no una palabra"],
        ],
      },
      {
        type: "tip",
        text: "**Regla de oro:** si NO hay personas en la foto, la respuesta suele usar **has/have been + participio** (estado): *The chairs have been arranged in a circle.*",
      },
      {
        type: "example",
        title: "Ejemplo resuelto",
        sentence: "Foto: un hombre parado frente a un pizarrón, señalando un gráfico. Nadie más.",
        options: ["The man is erasing the board.", "The man is pointing at a chart.", "Some people are taking notes.", "The chart is being printed."],
        answer: "The man is pointing at a chart.",
        steps: [
          "¿Hay personas? Sí, un hombre. ¿Qué hace? Señala.",
          "A: el pizarrón está, pero no lo borra ✗",
          "C: no hay más personas ✗",
          "D: nadie está imprimiendo ✗ → B ✓",
        ],
      },
    ],
    exercises: [
      {
        id: "ex-p1-1",
        prompt: "Mira la foto (un salón de reuniones vacío). ¿Cuál frase la describe?",
        image: "/images/ex-meeting-room.svg",
        imageAlt: "Un salón de reuniones vacío con sillas alrededor de una mesa",
        audio: "A. Some people are sitting at a table. B. Chairs have been placed around a table. C. A table is being cleaned. D. A man is moving some chairs.",
        options: ["A", "B", "C", "D"],
        answer: 1,
        explanation: "No hay personas → descarta A, C (alguien la limpia) y D. 'Have been placed' describe un estado: B.",
      },
      {
        id: "ex-p1-2",
        prompt: "Mira la foto y escucha las cuatro frases.",
        image: "/images/ex-watering.svg",
        imageAlt: "Una mujer regando plantas en una oficina",
        audio: "A. She's watering some plants. B. She's planting a tree. C. She's opening a window. D. She's washing a cup.",
        options: ["A", "B", "C", "D"],
        answer: 0,
        explanation: "Watering = regando. 'Planting' suena parecido pero significa sembrar.",
      },
      {
        id: "ex-p1-3",
        prompt: "¿Qué frase describe una acción que está ocurriendo ahora?",
        options: ["The lights have been turned off.", "The road is being repaired.", "Some cars are parked on the street.", "The shelves are full of books."],
        answer: 1,
        explanation: "'Is being repaired' (pasiva continua) describe una reparación en curso. Las otras describen estados. Ojo: la pasiva no nombra a quien lo hace y esa persona puede quedar fuera de la foto; elígela solo si la imagen muestra señales de la acción (máquinas, conos, trabajo a medias).",
      },
    ],
  },
  {
    slug: "part-2-pregunta-respuesta",
    category: "estrategia",
    title: "Part 2 · Pregunta y respuesta",
    summary: "Las primeras palabras de la pregunta deciden todo. Aprende a descartar respuestas que repiten palabras.",
    parts: [2],
    blocks: [
      { type: "p", text: "Escucharás una pregunta, un comentario o una propuesta, y 3 respuestas. Elige la que mejor continúa la conversación. Nada está escrito. Son 25 preguntas y es donde más se pierde la concentración." },
      { type: "p", text: "No todo es pregunta: *The heating in the conference room isn't working* puede responderse con *Let's use the room next door*, que propone una solución." },
      { type: "h", text: "Escucha las 3 primeras palabras" },
      {
        type: "table",
        headers: ["Empieza con…", "Buscas…", "Ejemplo de respuesta"],
        rows: [
          ["Where", "lugar", "In the lobby. / On your desk."],
          ["When", "tiempo", "Next Monday. / After lunch."],
          ["Who", "persona o departamento", "Ms. Lee. / The sales team."],
          ["Why", "razón", "Because… / To save money."],
          ["How long / How often", "duración / frecuencia", "About an hour. / Twice a week."],
          ["Would you like / Could you", "aceptar o rechazar", "Sure. / Thanks, but I'm busy."],
        ],
      },
      { type: "h", text: "Descarta así" },
      {
        type: "list",
        items: [
          "**Yes/No ante WH:** si empieza con Where/When/Who/Why, cualquier respuesta con *Yes* o *No* está mal.",
          "**Palabra repetida:** si una respuesta repite una palabra de la pregunta (*meeting → meeting*), comprueba si de verdad resuelve la pregunta. A veces es trampa, pero no siempre: *Are these the final designs or just drafts?* → *They're drafts for now* repite *drafts* y es la correcta.",
          "**Sonido parecido:** *copy / coffee*, *contract / contact*, *fair / fare*.",
        ],
      },
      {
        type: "warning",
        text: "En el TOEIC actual, muchas respuestas correctas son **indirectas**: *'I haven't decided yet', 'Let me check', 'Ask Mr. Kim'*. No esperes siempre una respuesta directa.",
      },
    ],
    exercises: [
      {
        id: "ex-p2-1",
        prompt: "Escucha y elige la mejor respuesta.",
        audio: "When is the report due? A. In the top drawer. B. By the end of the week. C. Yes, I reported it.",
        options: ["A", "B", "C"],
        answer: 1,
        explanation: "'When' pide tiempo. A responde 'where'; C repite 'report' y usa 'Yes'.",
      },
      {
        id: "ex-p2-2",
        prompt: "Escucha y elige la mejor respuesta.",
        audio: "Who's going to lead the training session? A. It hasn't been decided yet. B. The train leaves at six. C. In Room 3.",
        options: ["A", "B", "C"],
        answer: 0,
        explanation: "Respuesta indirecta válida: 'todavía no se ha decidido'. B usa 'train' (sonido parecido a training).",
      },
      {
        id: "ex-p2-3",
        prompt: "Escucha y elige la mejor respuesta.",
        audio: "Why don't we order some lunch for the team? A. Because it was late. B. That's a great idea. C. I ordered it yesterday.",
        options: ["A", "B", "C"],
        answer: 1,
        explanation: "'Why don't we…?' NO pregunta una razón: es una sugerencia (¿por qué no…?). Se responde aceptando o rechazando.",
      },
    ],
  },
  {
    slug: "part-3-4-conversaciones",
    category: "estrategia",
    title: "Part 3 y 4 · Conversaciones y charlas",
    summary: "Lee las preguntas antes del audio y escucha con un objetivo. El orden de las preguntas sigue el orden del audio.",
    parts: [3, 4],
    blocks: [
      { type: "p", text: "Part 3: diálogos de 2 o 3 personas (39 preguntas). Part 4: una sola persona habla: anuncios, mensajes, tours (30 preguntas). Cada audio tiene 3 preguntas escritas." },
      { type: "h", text: "La técnica del pre-lectura" },
      {
        type: "list",
        ordered: true,
        items: [
          "Mientras el narrador lee las instrucciones o las preguntas anteriores, **lee rápido las 3 preguntas siguientes** (no las opciones).",
          "**No intentes entender cada palabra.** Escucha para responder tres cosas: **quién habla, dónde están y cuál es el problema o la acción**. Con eso respondes la mayoría de las preguntas.",
          "Subraya mentalmente la palabra clave: *Where… / What problem… / What will the man do next…*",
          "Las respuestas aparecen **en orden**: pregunta 1 al inicio, pregunta 3 casi al final.",
          "Marca en cuanto escuches la respuesta y pasa a leer las siguientes 3 preguntas.",
        ],
      },
      {
        type: "table",
        headers: ["Tipo de pregunta", "Dónde está la respuesta"],
        rows: [
          ["Tema / propósito / ¿dónde están?", "Primeras 1–2 frases"],
          ["Problema, detalle, ¿por qué…?", "La parte central"],
          ["¿Qué hará después? / ¿Qué pide?", "Últimas frases (I'll…, Please…, Could you…)"],
        ],
      },
      {
        type: "tip",
        text: "**Paráfrasis:** la opción correcta casi nunca repite las palabras del audio. Si escuchas *pick it up*, la respuesta dirá *collect the order*. Si una opción repite exacto lo que oíste, revísala dos veces.",
      },
      {
        type: "p",
        text: "**Preguntas de intención** (*Why does the woman say, '…'?*): la frase citada se interpreta por lo que viene antes y después. *'I'm fully booked'* después de *'Can you deliver at 11?'* = no puedo.",
      },
    ],
    exercises: [
      {
        id: "ex-p34-1",
        prompt: "Escucha el diálogo. ¿Qué va a hacer el hombre después?",
        audio: "Woman: The copier on the second floor is jammed again. Man: Really? I need to make fifty copies for the board meeting. Woman: You could use the one in the marketing office. Man: Good idea. I'll go there right now.",
        options: ["Fix the copier", "Go to another office", "Cancel the meeting", "Call a technician"],
        answer: 1,
        explanation: "La última frase responde la pregunta de 'después': 'I'll go there' = va a la oficina de marketing.",
      },
      {
        id: "ex-p34-2",
        prompt: "Escucha el anuncio. ¿Dónde se escucha probablemente?",
        audio: "Attention, passengers. Flight 208 to Miami will now depart from Gate 14 instead of Gate 9. Boarding will begin in twenty minutes.",
        options: ["At a train station", "At an airport", "At a hotel", "At a bus stop"],
        answer: 1,
        explanation: "Palabras clave: flight, gate, boarding. El lugar se responde con las primeras palabras.",
      },
      {
        id: "ex-p34-3",
        prompt: "Escuchas: \"I'm afraid all our technicians are out on calls today.\" ¿Qué intenta decir la persona?",
        options: ["The technicians are sick.", "Nobody can come today.", "The phones are not working.", "The technicians are in a meeting."],
        answer: 1,
        explanation: "'Out on calls' = atendiendo otros servicios. La intención: no hay nadie disponible hoy.",
      },
    ],
  },
  {
    slug: "part-5-oraciones",
    category: "estrategia",
    title: "Part 5 · Oraciones incompletas",
    summary: "Mira primero las opciones: te dicen qué tipo de pregunta es. Muchas se resuelven en 10 segundos sin traducir.",
    parts: [5],
    blocks: [
      { type: "p", text: "30 oraciones con un espacio. Es la parte donde **ganas tiempo** para la Part 7. Meta: 10–20 segundos por pregunta." },
      { type: "h", text: "Paso 1: clasifica por las opciones" },
      {
        type: "table",
        headers: ["Si las opciones son…", "Es una pregunta de…", "Qué mirar"],
        rows: [
          ["decide / decision / decisive / decisively", "Tipo de palabra", "Solo las palabras alrededor del espacio"],
          ["moves / moved / will move / has moved", "Tiempo verbal", "Pistas de tiempo: since, by the time, next, ago"],
          ["in / on / by / within", "Preposición", "La palabra después del espacio"],
          ["although / despite / because of", "Conector", "¿Viene una oración o un sustantivo?"],
          ["4 palabras distintas con sentido parecido", "Vocabulario", "Hay que entender la oración completa"],
        ],
      },
      {
        type: "example",
        title: "Tipo de palabra en 5 segundos",
        sentence: "The new policy will be implemented ------- across all departments.",
        options: ["gradual", "gradually", "graduate", "gradualness"],
        answer: "gradually",
        steps: [
          "Las opciones son la misma raíz → tipo de palabra.",
          "Antes del espacio: 'will be implemented' (un verbo en pasiva).",
          "Lo que modifica a un verbo es un adverbio (-ly) → gradually.",
          "No hizo falta traducir toda la oración.",
        ],
      },
      {
        type: "tip",
        text: "**Regla del 30%:** si no sabes la respuesta en 30 segundos, marca tu mejor opción y sigue. Una pregunta difícil de Part 5 vale lo mismo que una fácil de Part 7.",
      },
    ],
    exercises: [
      {
        id: "ex-p5-1",
        prompt: "Our sales figures have increased ------- since we launched the new campaign.",
        options: ["dramatic", "dramatically", "drama", "dramatize"],
        answer: 1,
        explanation: "Modifica al verbo 'have increased' → adverbio.",
      },
      {
        id: "ex-p5-2",
        prompt: "The museum will be closed ------- the holiday weekend.",
        options: ["while", "during", "within", "since"],
        answer: 1,
        explanation: "'The holiday weekend' es un sustantivo (periodo) → during. 'While' necesitaría sujeto + verbo.",
      },
      {
        id: "ex-p5-3",
        prompt: "Ms. Tanaka ------- for the company for over ten years.",
        options: ["works", "is working", "has worked", "will work"],
        answer: 2,
        explanation: "'For over ten years' hasta hoy → present perfect.",
      },
      {
        id: "ex-p5-4",
        prompt: "Please ------- the attached document before tomorrow's meeting.",
        options: ["review", "remind", "require", "reply"],
        answer: 0,
        explanation: "Vocabulario: 'review a document' = revisar. 'Reply' necesitaría 'to'; 'remind' requiere una persona.",
      },
    ],
  },
  {
    slug: "part-6-textos",
    category: "estrategia",
    title: "Part 6 · Completar textos",
    summary: "Como Part 5, pero el contexto importa: tiempo verbal, conectores y una oración que hay que insertar.",
    parts: [6],
    blocks: [
      { type: "p", text: "4 textos cortos (correos, avisos, anuncios) con 4 espacios cada uno = 16 preguntas. Uno de los espacios de cada texto pide **insertar una oración completa**." },
      { type: "h", text: "Lo que cambia respecto a Part 5" },
      {
        type: "list",
        items: [
          "**Tiempo verbal según el texto:** si el correo habla de un evento que ya pasó, el verbo va en pasado, aunque la oración sola acepte otros tiempos.",
          "**Conectores entre oraciones:** However, In addition, Therefore, As a result, For example. Lee la oración anterior para saber la relación.",
          "**Pronombres:** *it, they, this* tienen que coincidir con algo mencionado antes.",
        ],
      },
      { type: "h", text: "Pregunta de insertar oración" },
      {
        type: "list",
        ordered: true,
        items: [
          "Lee la oración ANTES y DESPUÉS del espacio.",
          "Descarta opciones que cambian de tema o mencionan cosas que no existen en el texto.",
          "Busca enlaces: pronombres (*this*, *these*), palabras como *also*, *however*, o la continuación lógica.",
        ],
      },
      {
        type: "warning",
        text: "Haz las preguntas de insertar oración **al final** de cada texto: con las otras 3 ya resueltas, entiendes mejor el contexto.",
      },
    ],
    exercises: [
      {
        id: "ex-p6-1",
        prompt:
          "\"Thank you for attending last Friday's product launch. The event was a great success. ------- , more than 300 guests attended.\" ¿Qué va en el espacio?",
        options: ["However", "In fact", "Otherwise", "Instead"],
        answer: 1,
        explanation: "La oración refuerza que fue un éxito con un dato → 'In fact' (de hecho). 'However' indicaría contraste.",
      },
      {
        id: "ex-p6-2",
        prompt:
          "\"Last month, our team ------- a new filing system. Since then, documents have been much easier to find.\"",
        options: ["introduces", "will introduce", "introduced", "is introducing"],
        answer: 2,
        explanation: "'Last month' = pasado terminado → introduced.",
      },
      {
        id: "ex-p6-3",
        prompt:
          "\"Our office will move to 45 Pine Street on May 1. -------. Please update your records accordingly.\" ¿Qué oración encaja?",
        options: [
          "The new address is easy to reach by subway.",
          "We hope you enjoyed the company picnic.",
          "Our prices will increase next year.",
          "The meeting has been cancelled.",
        ],
        answer: 0,
        explanation: "El texto habla del cambio de dirección. Solo la A sigue el tema y conecta con 'update your records'.",
      },
    ],
  },
  {
    slug: "part-7-lectura",
    category: "estrategia",
    title: "Part 7 · Comprensión lectora",
    summary: "54 preguntas y poco tiempo. Lee la pregunta primero, busca la palabra clave y aprende a reconocer paráfrasis.",
    parts: [7],
    blocks: [
      { type: "p", text: "Textos simples (29 preguntas), dobles y triples (25 preguntas). Es la parte más larga y donde la mayoría se queda sin tiempo." },
      { type: "h", text: "Orden de trabajo" },
      {
        type: "list",
        ordered: true,
        items: [
          "Mira el **tipo de texto** (e-mail, memo, anuncio) y el encabezado: quién escribe, a quién, fecha y asunto.",
          "Lee la **primera pregunta** y busca su palabra clave en el texto.",
          "Lee solo alrededor de la palabra clave y elige. Pasa a la siguiente pregunta.",
          "Preguntas de idea principal (*What is the purpose…?*): primer párrafo.",
        ],
      },
      {
        type: "table",
        headers: ["Tipo de pregunta", "Cómo atacarla"],
        rows: [
          ["NOT / true", "Verifica cada opción en el texto y táchala. Deja estas para el final del set."],
          ["Inferencia (suggested, most likely)", "La respuesta no está escrita, pero se deduce de 1–2 frases. Nada inventado."],
          ["Sinónimo (closest in meaning to)", "Reemplaza la palabra en la oración por cada opción. El sentido cambia según el contexto."],
          ["Insertar oración [1]–[4]", "Busca pistas: also, this, these, however. Lee antes y después de cada posición."],
          ["Doble/triple", "Al menos 1–2 preguntas exigen cruzar datos: fecha + horario, precio + descuento."],
        ],
      },
      {
        type: "tip",
        text: "**Tiempo meta:** 55 minutos para Part 7. Si al empezar la Part 7 te quedan menos de 50 minutos, empieza por los textos simples cortos (mensajes, anuncios) y deja los triples al final.",
      },
    ],
    exercises: [
      {
        id: "ex-p7-1",
        prompt:
          "Texto: \"The library will extend its opening hours during exam season. From May 1 to May 20, it will remain open until midnight.\"\n\nPregunta: What is indicated about the library?",
        options: ["It will close in May.", "It will be open later than usual for a period.", "It is hiring new staff.", "It will move to a new building."],
        answer: 1,
        explanation: "'Extend its opening hours… until midnight' = open later than usual. Fíjate en la paráfrasis.",
      },
      {
        id: "ex-p7-2",
        prompt:
          "Texto: \"Please note that the figures in the attached report are preliminary and may change.\"\n\nThe word \"figures\" is closest in meaning to:",
        options: ["shapes", "numbers", "people", "drawings"],
        answer: 1,
        explanation: "En un reporte, 'figures' = cifras/números. Fuera de contexto podría ser 'formas' o 'personas importantes'.",
      },
      {
        id: "ex-p7-3",
        prompt:
          "Texto 1 (horario): Bus 12 sale a las 7:10, 7:40 y 8:10.\nTexto 2 (correo): \"I can't leave home before 7:30, and I need to be at the office by 8:30. The trip takes 35 minutes.\"\n\n¿Qué bus tomará probablemente?",
        options: ["7:10", "7:40", "8:10", "Ninguno"],
        answer: 1,
        explanation: "El de 7:10 sale antes de que pueda salir de casa. 8:10 + 35 min = 8:45 (tarde). 7:40 + 35 = 8:15 ✓. Así se cruzan dos textos.",
      },
    ],
  },
  {
    slug: "manejo-del-tiempo",
    category: "estrategia",
    title: "Manejo del tiempo y puntaje",
    summary: "Cómo repartir los 75 minutos de Reading, nunca dejar respuestas en blanco y no perder la concentración en Listening.",
    blocks: [
      { type: "h", text: "Reading: 75 minutos para 100 preguntas" },
      {
        type: "table",
        headers: ["Parte", "Preguntas", "Tiempo meta", "Por pregunta"],
        rows: [
          ["Part 5", "30", "10 min", "~20 s"],
          ["Part 6", "16", "8 min", "~30 s"],
          ["Part 7", "54", "55 min", "~1 min"],
          ["Revisión", "—", "2 min", "Marcar las que quedaron vacías"],
        ],
      },
      { type: "h", text: "Reglas que suben puntaje" },
      {
        type: "list",
        items: [
          "**No se restan puntos por error.** Nunca dejes una respuesta vacía: al azar aciertas 1 de 4 (25 %) en las partes con cuatro opciones y 1 de 3 en Part 2; vacía, 0 %.",
          "**Elige una letra comodín** (por ejemplo, la B) para las preguntas que no alcances a leer al final.",
          "**No regreses en Listening.** Si fallaste una, olvídala y lee las preguntas siguientes. Perder 1 por pensar en la anterior te puede costar 3.",
          "**Practica con cronómetro** al menos una vez por semana: la velocidad se entrena.",
        ],
      },
      {
        type: "tip",
        text: "La mayoría de estudiantes sube más rápido en **Reading** mejorando la Part 5 (gramática) y la velocidad, que leyendo más textos largos.",
      },
    ],
    exercises: [
      {
        id: "ex-time-1",
        prompt: "Te quedan 2 minutos y 6 preguntas sin leer. ¿Qué haces?",
        options: ["Las dejo en blanco", "Leo la primera con calma", "Marco todas con la misma letra y reviso si queda tiempo", "Cambio respuestas anteriores"],
        answer: 2,
        explanation: "No hay penalización. Marcar todas te da ~1–2 aciertos esperados; dejarlas vacías te da 0.",
      },
      {
        id: "ex-time-2",
        prompt: "¿Cuánto tiempo deberías dedicar aproximadamente a la Part 5?",
        options: ["30 minutos", "10 minutos", "45 minutos", "No importa"],
        answer: 1,
        explanation: "~20 segundos por pregunta. Así guardas tiempo para Part 7, que necesita ~55 minutos.",
      },
    ],
  },
];
