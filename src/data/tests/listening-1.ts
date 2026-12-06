import type { Option, Speaker, Test } from "@/lib/types";

const opts = (...texts: string[]): Option[] =>
  texts.map((text, i) => ({ id: (["A", "B", "C", "D"] as const)[i], text }));

const W_US: Speaker = { id: "w", label: "Woman", accent: "US", gender: "female" };
const W_GB: Speaker = { id: "w", label: "Woman", accent: "GB", gender: "female" };
const W_AU: Speaker = { id: "w", label: "Woman", accent: "AU", gender: "female" };
const M_US: Speaker = { id: "m", label: "Man", accent: "US", gender: "male" };
const M_GB: Speaker = { id: "m", label: "Man", accent: "GB", gender: "male" };
const M_AU: Speaker = { id: "m", label: "Man", accent: "AU", gender: "male" };
const M_CA: Speaker = { id: "m", label: "Man", accent: "CA", gender: "male" };
const M2_CA: Speaker = { id: "m2", label: "Man 2", accent: "CA", gender: "male" };

/** Part 2: se alternan dos parejas (q1/r1 y q2/r2) para variar las voces */
const Q_W: Speaker = { id: "q1", label: "Woman", accent: "US", gender: "female" };
const R_M: Speaker = { id: "r1", label: "Man", accent: "GB", gender: "male" };
const Q_M: Speaker = { id: "q2", label: "Man", accent: "AU", gender: "male" };
const R_W: Speaker = { id: "r2", label: "Woman", accent: "CA", gender: "female" };

export const listening1: Test = {
  id: "listening-1",
  title: "Simulacro 1 · Listening",
  section: "listening",
  description:
    "Media prueba (50 preguntas): fotografías, pregunta-respuesta, conversaciones y charlas, con acentos de EE. UU., Reino Unido, Australia y Canadá.",
  minutes: 23,
  sets: [
    /* ======================= PART 1 ======================= */
    {
      id: "l1-p1-1",
      part: 1,
      intro: "For each question, you will hear four statements about a picture. Select the one statement that best describes what you see in the picture.",
      image: "/images/part1-office.svg",
      imageAlt: "Una mujer sentada en un escritorio escribiendo en una laptop, con una taza al lado.",
      speakers: [M_US],
      questions: [
        {
          id: "l1-1",
          options: opts("She's pouring some coffee.", "She's hanging a picture on the wall.", "She's typing on a keyboard.", "She's closing a window."),
          answer: "C",
          skill: "fotografía: acción",
          explanation:
            "Solo 'typing on a keyboard' describe lo que hace. La taza y la ventana aparecen en la imagen, pero ella no está sirviendo café ni cerrando la ventana. El TOEIC menciona objetos que SÍ se ven para confundirte.",
        },
      ],
    },
    {
      id: "l1-p1-2",
      part: 1,
      image: "/images/part1-bicycles.svg",
      imageAlt: "Varias bicicletas estacionadas en fila junto a una cerca. No hay personas.",
      speakers: [W_GB],
      questions: [
        {
          id: "l1-2",
          options: opts("A man is repairing a bicycle.", "Some bicycles have been parked in a row.", "Some people are riding along a path.", "The fence is being painted."),
          answer: "B",
          skill: "fotografía: estado",
          explanation:
            "Si no hay personas en la foto, descarta cualquier opción con una persona haciendo algo. 'Have been parked' describe un estado (ya están estacionadas). 'Is being painted' significaría que alguien la está pintando en ese momento.",
        },
      ],
    },
    {
      id: "l1-p1-3",
      part: 1,
      image: "/images/part1-warehouse.svg",
      imageAlt: "Estantes de un almacén con cajas apiladas. No hay personas.",
      speakers: [M_AU],
      questions: [
        {
          id: "l1-3",
          options: opts(
            "A worker is lifting a box.",
            "Some boxes are being loaded into a truck.",
            "The shelves are being assembled.",
            "Some boxes have been stacked on shelves."
          ),
          answer: "D",
          skill: "fotografía: estado",
          explanation:
            "Patrón muy común: **have been + participio** describe cómo están las cosas. 'Are being loaded / assembled' necesita a alguien haciendo la acción, y no hay nadie.",
        },
      ],
    },

    /* ======================= PART 2 ======================= */
    {
      id: "l1-p2",
      part: 2,
      intro: "You will hear a question or statement and three responses. Select the best response to the question or statement.",
      speakers: [Q_W, R_M, Q_M, R_W],
      questions: [
        {
          id: "l1-4",
          prompt: "Where should I put these boxes?",
          options: opts("Yes, I put them on.", "In the storage room, please.", "About twenty dollars."),
          answer: "B",
          skill: "WH: where",
          explanation: "'Where' pide un lugar. Las preguntas WH (where, when, who…) nunca se responden con 'Yes/No'.",
        },
        {
          id: "l1-5",
          prompt: "When does the training session begin?",
          options: opts("In Conference Room A.", "Ms. Lopez is training.", "Right after lunch."),
          answer: "C",
          skill: "WH: when",
          explanation: "'When' pide un tiempo. La A responde 'where' y la B repite la palabra 'training' para confundirte.",
        },
        {
          id: "l1-6",
          prompt: "Who's in charge of the new account?",
          options: opts("Mr. Patel, I believe.", "I'll charge it to my card.", "An account number."),
          answer: "A",
          skill: "WH: who",
          explanation: "'Who' pide una persona. 'Charge' y 'account' en B y C son trampas de palabras repetidas o que suenan igual.",
        },
        {
          id: "l1-7",
          prompt: "Would you like me to print the agenda for you?",
          options: opts("The printer is new.", "That would be great, thanks.", "He's on the agenda."),
          answer: "B",
          skill: "ofrecimiento",
          explanation: "'Would you like me to…?' es un ofrecimiento. Se responde aceptando o rechazando.",
        },
        {
          id: "l1-8",
          prompt: "Why was the shipment delayed?",
          options: opts("Yes, it was.", "A large shipment.", "Because of the snowstorm."),
          answer: "C",
          skill: "WH: why",
          explanation: "'Why' pide una razón. 'Because of…' es la respuesta directa.",
        },
        {
          id: "l1-9",
          prompt: "Didn't you already submit the budget report?",
          options: opts("No, I'm still working on it.", "The budget is very large.", "It reports on sales."),
          answer: "A",
          skill: "pregunta negativa",
          explanation: "Las preguntas negativas (Didn't you…?) se responden igual que las normales: 'No' = no lo he entregado.",
        },
        {
          id: "l1-10",
          prompt: "How often do you visit the Chicago office?",
          options: opts("By train, usually.", "About twice a month.", "It's a large office."),
          answer: "B",
          skill: "WH: how often",
          explanation: "'How often' pide frecuencia. 'By train' respondería 'How do you get there?'.",
        },
        {
          id: "l1-11",
          prompt: "Should we take a taxi or walk to the restaurant?",
          options: opts("I'd like the fish.", "He took a taxi yesterday.", "It's only five minutes away."),
          answer: "C",
          skill: "respuesta indirecta",
          explanation:
            "Respuesta indirecta: no dice 'walk', pero 'solo está a cinco minutos' implica que pueden caminar. En el TOEIC real muchas respuestas correctas son así.",
        },
        {
          id: "l1-12",
          prompt: "The printer on the third floor isn't working again.",
          options: opts("I'll call the technician.", "On the third floor.", "I'm working late tonight."),
          answer: "A",
          skill: "afirmación",
          explanation: "Es una afirmación, no una pregunta. La respuesta lógica ofrece una solución. B y C repiten palabras ('third floor', 'working').",
        },
        {
          id: "l1-13",
          prompt: "Is the conference room available this afternoon?",
          options: opts("A large conference.", "Let me check the schedule.", "Yes, this morning."),
          answer: "B",
          skill: "respuesta indirecta",
          explanation: "'Déjame revisar el horario' es una respuesta natural a una pregunta de sí o no. La C dice 'yes' pero cambia la hora.",
        },
        {
          id: "l1-14",
          prompt: "What did you think of the new logo design?",
          options: opts("At the design firm.", "She designed it herself.", "I think it's a little too dark."),
          answer: "C",
          skill: "opinión",
          explanation: "'What did you think of…?' pide una opinión.",
        },
        {
          id: "l1-15",
          prompt: "Could you help me move this desk?",
          options: opts("Sure, just give me a minute.", "The desk is made of wood.", "We moved here last year."),
          answer: "A",
          skill: "petición",
          explanation: "'Could you…?' es una petición: se acepta o se rechaza. 'Moved' en la C es una trampa de palabra repetida.",
        },
        {
          id: "l1-16",
          prompt: "Which hotel are you staying at in Seoul?",
          options: opts("For three nights.", "I haven't decided yet.", "Yes, I stayed there."),
          answer: "B",
          skill: "respuesta indirecta",
          explanation: "'Todavía no lo he decidido' es una respuesta válida y muy típica del TOEIC. 'For three nights' respondería 'How long…?'.",
        },
        {
          id: "l1-17",
          prompt: "You're coming to the retirement party, aren't you?",
          options: opts("He's retiring next month.", "A party of six.", "I wouldn't miss it."),
          answer: "C",
          skill: "tag question",
          explanation: "'I wouldn't miss it' = no me lo perdería (sí voy a ir). Es una expresión muy común en el examen.",
        },
      ],
    },

    /* ======================= PART 3 ======================= */
    {
      id: "l1-p3-1",
      part: 3,
      intro: "You will hear some conversations between two or more people. Answer three questions about what the speakers say.",
      speakers: [W_GB, M_US],
      script: [
        { speaker: "w", text: "Hi, I'm calling from Danforth Legal. We placed an order for printer paper and ink cartridges last Monday, but it still hasn't arrived." },
        { speaker: "m", text: "I'm sorry about that. Let me look up your order. Hmm, it looks like the ink cartridges were out of stock, so the whole order was held at our warehouse." },
        { speaker: "w", text: "Well, we really need the paper. We're preparing documents for a big case this week." },
        { speaker: "m", text: "I understand. I can send the paper today by express delivery at no extra charge, and the cartridges will follow as soon as they're back in stock." },
      ],
      questions: [
        {
          id: "l1-18",
          prompt: "Where does the man most likely work?",
          options: opts("At a law firm", "At a print shop", "At an office supply company", "At a delivery company"),
          answer: "C",
          skill: "lugar/trabajo",
          explanation: "Él busca el pedido de papel y tinta y habla de 'our warehouse': trabaja para quien vende artículos de oficina. La mujer es la que trabaja en el despacho de abogados.",
        },
        {
          id: "l1-19",
          prompt: "What problem does the man mention?",
          options: opts("An order was sent to the wrong address.", "The warehouse was closed.", "A payment was not received.", "Some items were out of stock."),
          answer: "D",
          skill: "problema",
          explanation: "'The ink cartridges were out of stock.'",
        },
        {
          id: "l1-20",
          prompt: "What does the man offer to do?",
          options: opts("Give a full refund", "Recommend a different brand", "Call back tomorrow", "Ship part of the order quickly for free"),
          answer: "D",
          skill: "ofrecimiento",
          explanation: "'Send the paper today by express delivery at no extra charge' = enviar parte del pedido rápido y gratis.",
        },
      ],
    },
    {
      id: "l1-p3-2",
      part: 3,
      speakers: [M_AU, W_US],
      script: [
        { speaker: "m", text: "Jessica, have you seen the e-mail from the Tokyo office? They want to move our video call with them to Thursday." },
        { speaker: "w", text: "Thursday? That's when I'm visiting the factory in Monterrey. I won't be back until Friday." },
        { speaker: "m", text: "Hmm. Well, I could lead the call on my own, but you know the project budget better than I do." },
        { speaker: "w", text: "How about this: I'll prepare a summary of the budget figures tonight and send it to you. That way you'll have everything you need." },
      ],
      questions: [
        {
          id: "l1-21",
          prompt: "What are the speakers mainly discussing?",
          options: opts("A change to a meeting schedule", "Hiring a new employee", "Equipment at a factory", "Travel expenses"),
          answer: "A",
          skill: "tema",
          explanation: "La primera línea casi siempre da el tema: la oficina de Tokio quiere mover la videollamada.",
        },
        {
          id: "l1-22",
          prompt: "What will the woman do on Thursday?",
          options: opts("Lead a video call", "Fly to Tokyo", "Visit a factory", "Present a budget"),
          answer: "C",
          skill: "detalle",
          explanation: "'That's when I'm visiting the factory in Monterrey.'",
        },
        {
          id: "l1-23",
          prompt: "What does the woman offer to do?",
          options: opts("Cancel her trip", "Reschedule the call for Friday", "Call the Tokyo office", "Send some information to the man"),
          answer: "D",
          skill: "ofrecimiento",
          explanation: "Va a preparar un resumen del presupuesto y enviárselo: 'summary of the budget figures' = information.",
        },
      ],
    },
    {
      id: "l1-p3-3",
      part: 3,
      intro: "Conversation with three speakers.",
      speakers: [W_GB, M_US, M2_CA],
      script: [
        { speaker: "w", text: "Hi, you must be Carlos, our new graphic designer. I'm Emma, the office manager. And this is Tom from IT." },
        { speaker: "m", text: "Nice to meet you both." },
        { speaker: "m2", text: "Welcome aboard, Carlos. I've set up your computer, but you'll need to create a new password when you log in for the first time." },
        { speaker: "m", text: "Great. Will I also have access to the design software?" },
        { speaker: "m2", text: "The license should be activated by this afternoon. Until then, you can review the brand guidelines on the shared drive." },
        { speaker: "w", text: "And after that, I'll show you around the building. The design team usually has lunch together on Mondays, so you'll get to meet everyone today." },
      ],
      questions: [
        {
          id: "l1-24",
          prompt: "Who most likely is Carlos?",
          options: opts("An IT technician", "A new employee", "An office manager", "A client"),
          answer: "B",
          skill: "identidad",
          explanation: "'Our new graphic designer' y 'Welcome aboard' (bienvenido al equipo).",
        },
        {
          id: "l1-25",
          prompt: "What does Tom say about the design software?",
          options: opts("It will be available later today.", "It is too expensive.", "It needs to be updated.", "It is saved on the shared drive."),
          answer: "A",
          skill: "paráfrasis",
          explanation: "'The license should be activated by this afternoon' = **available later today**. El shared drive tiene las guías de marca, no el software.",
        },
        {
          id: "l1-26",
          prompt: "What does the woman say the design team does on Mondays?",
          options: opts("Works from home", "Meets with clients", "Leaves early", "Has lunch together"),
          answer: "D",
          skill: "detalle",
          explanation: "'The design team usually has lunch together on Mondays.'",
        },
      ],
    },
    {
      id: "l1-p3-4",
      part: 3,
      speakers: [M_GB, W_US],
      script: [
        { speaker: "m", text: "Hello, I'd like to order lunch for a meeting tomorrow. It's for about fifteen people." },
        { speaker: "w", text: "Certainly. For groups that size, we recommend our sandwich platters. Each platter serves five." },
        { speaker: "m", text: "Sounds good. Do you have vegetarian options? Several people on our team don't eat meat." },
        { speaker: "w", text: "Of course. Our vegetable wrap platter is very popular. Would you like one of those along with two regular platters?" },
        { speaker: "m", text: "Yes, that's perfect. Can you deliver it to our office by eleven thirty?" },
        { speaker: "w", text: "Well, our delivery driver is fully booked until one o'clock tomorrow." },
        { speaker: "m", text: "Oh, I see. In that case, I'll send someone to pick it up." },
      ],
      questions: [
        {
          id: "l1-27",
          prompt: "How many platters will the man order?",
          options: opts("Two", "Three", "Five", "Fifteen"),
          answer: "B",
          skill: "detalle numérico",
          explanation: "Una bandeja vegetariana + dos normales = **tres**. Quince son las personas y cinco es para cuántos alcanza cada bandeja.",
        },
        {
          id: "l1-28",
          prompt: "Why does the woman say, \"our delivery driver is fully booked until one o'clock tomorrow\"?",
          options: opts(
            "To recommend a different restaurant",
            "To ask the man to order more food",
            "To apologize for a late delivery",
            "To indicate that the requested time is not possible"
          ),
          answer: "D",
          skill: "intención",
          explanation: "Él pidió entrega a las 11:30 y el repartidor está ocupado hasta la 1:00. Es una forma educada de decir que no se puede.",
        },
        {
          id: "l1-29",
          prompt: "What will the man most likely do?",
          options: opts("Change the meeting time", "Send someone to collect the order", "Cancel the order", "Order dessert"),
          answer: "B",
          skill: "siguiente acción",
          explanation: "'I'll send someone to pick it up' (pick up = collect).",
        },
      ],
    },
    {
      id: "l1-p3-5",
      part: 3,
      speakers: [W_AU, M_US],
      script: [
        { speaker: "w", text: "Hi, I'm calling about the Home and Garden Expo next month. My company makes outdoor furniture, and we'd like to rent a booth." },
        { speaker: "m", text: "Great. We still have a few booths available. The standard size is ten by ten feet, and it costs four hundred dollars for the weekend." },
        { speaker: "w", text: "We'll be bringing several large tables and chairs, so we'll need more space than that." },
        { speaker: "m", text: "In that case, I'd suggest a corner booth. It's twice the size, and it's located near the main entrance, so you'll get a lot of visitors." },
        { speaker: "w", text: "That sounds ideal. What do I need to do to reserve it?" },
        { speaker: "m", text: "Just fill out the registration form on our Web site and pay a twenty-five percent deposit." },
      ],
      questions: [
        {
          id: "l1-30",
          prompt: "What type of business does the woman work for?",
          options: opts("A gardening store", "A furniture manufacturer", "An event planning company", "A construction firm"),
          answer: "B",
          skill: "identidad",
          explanation: "'My company makes outdoor furniture' = fabricante de muebles. 'Garden' aparece en el nombre de la feria para confundir.",
        },
        {
          id: "l1-31",
          prompt: "Why does the woman need a larger booth?",
          options: opts("She expects many visitors.", "Several employees will attend.", "She will display large products.", "She wants to give a demonstration."),
          answer: "C",
          skill: "razón",
          explanation: "'Several large tables and chairs' = productos grandes.",
        },
        {
          id: "l1-32",
          prompt: "According to the man, what must the woman do to reserve the booth?",
          options: opts("Visit the expo office", "Pay the full amount in advance", "Send photos of her products", "Complete an online form and pay a deposit"),
          answer: "D",
          skill: "detalle",
          explanation: "'Fill out the registration form on our Web site and pay a twenty-five percent deposit.'",
        },
      ],
    },
    {
      id: "l1-p3-6",
      part: 3,
      speakers: [M_CA, W_GB],
      script: [
        { speaker: "m", text: "Excuse me, is this the right platform for the three fifteen train to Boston?" },
        { speaker: "w", text: "It is, but there's just been an announcement. The train is running about forty minutes late because of a signal problem." },
        { speaker: "m", text: "Forty minutes? I have a client meeting at five o'clock. I'm not sure I'll make it." },
        { speaker: "w", text: "There's an express bus that leaves from across the street every half hour. It usually takes about an hour and a half." },
        { speaker: "m", text: "That might be faster. Do you know where I can buy a ticket?" },
        { speaker: "w", text: "You can buy one from the driver, but they only accept cash." },
      ],
      questions: [
        {
          id: "l1-33",
          prompt: "Where most likely are the speakers?",
          options: opts("At a train station", "At an airport", "In an office", "On a bus"),
          answer: "A",
          skill: "lugar",
          explanation: "'Platform', 'train to Boston' y 'announcement': están en una estación de tren.",
        },
        {
          id: "l1-34",
          prompt: "What is the man concerned about?",
          options: opts("Losing his ticket", "Missing a meeting", "The cost of the trip", "The weather"),
          answer: "B",
          skill: "preocupación",
          explanation: "'I have a client meeting at five o'clock. I'm not sure I'll make it.'",
        },
        {
          id: "l1-35",
          prompt: "What does the woman say about bus tickets?",
          options: opts("They are sold online.", "They are cheaper than train tickets.", "They are sold out.", "They must be paid for in cash."),
          answer: "D",
          skill: "detalle",
          explanation: "'They only accept cash.'",
        },
      ],
    },

    /* ======================= PART 4 ======================= */
    {
      id: "l1-p4-1",
      part: 4,
      intro: "You will hear some talks given by a single speaker. Answer three questions about what the speaker says.",
      speakers: [W_US],
      script: [
        {
          speaker: "w",
          text: "Hi, this is Karen Wells from Brightline Dental Clinic, calling for Mr. Peter Shaw. I'm calling to remind you of your appointment with Dr. Gupta tomorrow, Wednesday, at two thirty P.M. Please note that our clinic has moved to a new location at eighty-five Oak Avenue, across from the public library. Parking is available behind the building. Also, since this is your first visit to our new office, please arrive fifteen minutes early to update your insurance information. If you need to reschedule, call us at five five five, zero one four two. Thank you.",
        },
      ],
      questions: [
        {
          id: "l1-36",
          prompt: "What is the purpose of the message?",
          options: opts("To cancel an appointment", "To remind the listener of an appointment", "To request a payment", "To introduce a new dentist"),
          answer: "B",
          skill: "propósito",
          explanation: "'I'm calling to remind you of your appointment.' El propósito suele estar al inicio del mensaje.",
        },
        {
          id: "l1-37",
          prompt: "What has recently changed?",
          options: opts("The name of the dentist", "The appointment time", "The clinic's location", "The clinic's phone number"),
          answer: "C",
          skill: "detalle",
          explanation: "'Our clinic has moved to a new location.'",
        },
        {
          id: "l1-38",
          prompt: "What is the listener asked to do?",
          options: opts("Arrive early", "Park on the street", "Bring a library card", "Call to confirm"),
          answer: "A",
          skill: "petición",
          explanation: "'Please arrive fifteen minutes early.' El estacionamiento está detrás del edificio, no en la calle.",
        },
      ],
    },
    {
      id: "l1-p4-2",
      part: 4,
      speakers: [M_GB],
      script: [
        {
          speaker: "m",
          text: "Attention, shoppers. Thank you for visiting Kendall's Department Store. For the next two hours only, all winter coats and boots on the third floor are thirty percent off. In addition, customers who sign up for a Kendall's rewards card today will receive a free umbrella with any purchase over fifty dollars. You can sign up at any checkout counter. And don't forget, our café on the ground floor is now serving hot drinks and fresh pastries. Happy shopping!",
        },
      ],
      questions: [
        {
          id: "l1-39",
          prompt: "How long will the sale last?",
          options: opts("One week", "For the rest of the day", "Two hours", "Through the weekend"),
          answer: "C",
          skill: "detalle",
          explanation: "'For the next two hours only.'",
        },
        {
          id: "l1-40",
          prompt: "What items are on sale?",
          options: opts("Umbrellas", "Pastries", "Kitchen appliances", "Winter clothing"),
          answer: "D",
          skill: "paráfrasis",
          explanation: "Coats and boots = **winter clothing**. Los paraguas son un regalo, no están en oferta.",
        },
        {
          id: "l1-41",
          prompt: "How can customers receive a free gift?",
          options: opts(
            "By visiting the café",
            "By buying a winter coat",
            "By completing a survey",
            "By joining a rewards program and spending a minimum amount"
          ),
          answer: "D",
          skill: "detalle",
          explanation: "Necesitan las dos cosas: inscribirse en la tarjeta de recompensas Y gastar más de 50 dólares.",
        },
      ],
    },
    {
      id: "l1-p4-3",
      part: 4,
      speakers: [M_AU],
      script: [
        {
          speaker: "m",
          text: "Before we finish, I want to update everyone on the customer survey results. Overall, customers are happy with our products, but a lot of them said our Web site is difficult to use, especially on mobile phones. So, starting next month, we'll be working with an outside agency to redesign the site. I know some of you have ideas about what should change, so I've created a short online form. Please submit your suggestions by Friday, and I'll share them with the agency at our first meeting.",
        },
      ],
      questions: [
        {
          id: "l1-42",
          prompt: "What did many customers complain about?",
          options: opts("Slow deliveries", "Product prices", "Unfriendly staff", "A difficult Web site"),
          answer: "D",
          skill: "problema",
          explanation: "'Our Web site is difficult to use, especially on mobile phones.' De los productos dijeron que estaban contentos.",
        },
        {
          id: "l1-43",
          prompt: "What will happen next month?",
          options: opts("A new product will be launched.", "Another survey will be conducted.", "A Web site will be redesigned.", "An agency will hire new staff."),
          answer: "C",
          skill: "futuro",
          explanation: "'Starting next month, we'll be working with an outside agency to redesign the site.'",
        },
        {
          id: "l1-44",
          prompt: "What are the listeners asked to do?",
          options: opts("Submit ideas", "Contact the agency", "Complete a customer survey", "Test a mobile application"),
          answer: "A",
          skill: "petición",
          explanation: "'Please submit your suggestions by Friday' (suggestions = ideas).",
        },
      ],
    },
    {
      id: "l1-p4-4",
      part: 4,
      speakers: [W_GB],
      script: [
        {
          speaker: "w",
          text: "This is Rebecca Lane with your seven thirty traffic update. Drivers heading downtown on Highway twelve should expect delays of up to twenty minutes because of road repairs near Exit eight. Two of the three lanes are closed, and work is expected to continue until Thursday. If possible, take Lincoln Boulevard instead. Meanwhile, the city's new bus line, Route forty, begins service today, connecting the airport with the central business district every fifteen minutes. Stay tuned for the weather forecast after this short break.",
        },
      ],
      questions: [
        {
          id: "l1-45",
          prompt: "What is causing the delays?",
          options: opts("A traffic accident", "Road repairs", "Bad weather", "A parade"),
          answer: "B",
          skill: "causa",
          explanation: "'Because of road repairs near Exit eight.'",
        },
        {
          id: "l1-46",
          prompt: "What does the speaker suggest?",
          options: opts("Taking the train", "Leaving home early", "Using a different road", "Working from home"),
          answer: "C",
          skill: "sugerencia",
          explanation: "'Take Lincoln Boulevard instead' = usar otra vía.",
        },
        {
          id: "l1-47",
          prompt: "What will listeners hear after the break?",
          options: opts("A weather report", "An interview", "Some music", "Sports news"),
          answer: "A",
          skill: "siguiente",
          explanation: "'Stay tuned for the weather forecast after this short break.' Pista: la última oración casi siempre responde la última pregunta.",
        },
      ],
    },
    {
      id: "l1-p4-5",
      part: 4,
      speakers: [W_AU],
      script: [
        {
          speaker: "w",
          text: "Good morning, and welcome to the Harmon Chocolate Factory. My name is Lisa, and I'll be your guide today. Our tour will last about an hour. We'll start in the room where the cocoa beans are roasted, and then we'll watch our chocolates being shaped and wrapped. For safety reasons, please don't touch any of the machines, and keep your hairnet on at all times. Photography is allowed everywhere except in the packaging area. At the end of the tour, everyone will receive a free sample box in our gift shop.",
        },
      ],
      questions: [
        {
          id: "l1-48",
          prompt: "Who most likely is the speaker?",
          options: opts("A factory owner", "A chef", "A store clerk", "A tour guide"),
          answer: "D",
          skill: "identidad",
          explanation: "'I'll be your guide today.'",
        },
        {
          id: "l1-49",
          prompt: "What are the listeners asked to do?",
          options: opts("Wear a hairnet", "Buy tickets in the gift shop", "Take photographs", "Wait at the entrance"),
          answer: "A",
          skill: "petición",
          explanation: "'Keep your hairnet on at all times.' Las fotos están permitidas, pero no se las piden.",
        },
        {
          id: "l1-50",
          prompt: "Where is photography NOT permitted?",
          options: opts("In the roasting room", "In the gift shop", "In the packaging area", "At the entrance"),
          answer: "C",
          skill: "detalle",
          explanation: "'Photography is allowed everywhere except in the packaging area.'",
        },
      ],
    },
  ],
};
