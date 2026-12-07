import type { Test } from "@/lib/types";
import { convo, INTRO, photo, psg, q, questionResponse, talk, V } from "./helpers";

/** Las preguntas con gráfico usan "passages" (tablas) o "image" en Part 3 y 4, igual que el TOEIC real. */
export const listening6: Test = {
  id: "listening-6",
  title: "Simulacro 6 · Listening · Desafío 900",
  section: "listening",
  variant: "challenge",
  description:
    "Nivel avanzado: respuestas indirectas en Part 2, preguntas de intención y 5 preguntas con gráfico (horarios, listas de precios, directorio y gráfica de barras).",
  minutes: 24,
  sets: [
    photo("l6-p1-1", "/images/ch-chairs.svg", "Sillas apiladas contra una pared en un salón vacío.", V.W_GB,
      q("l6-1", undefined, ["Some people are arranging chairs in rows.", "A floor is being mopped.", "Some chairs are being carried outside.", "Some chairs have been stacked against a wall."], "D", "fotografía: estado",
        "No hay personas: solo funciona un estado. 'Have been stacked against a wall' = están apiladas contra la pared."), true),
    photo("l6-p1-2", "/images/ch-podium.svg", "Un hombre en un podio ajustando un micrófono. Las sillas del público están vacías.", V.M_US,
      q("l6-2", undefined, ["A man is adjusting a microphone.", "A man is addressing a large audience.", "A podium is being set up.", "A man is plugging in a cable."], "A", "fotografía: acción",
        "Ajusta el micrófono. No hay público (las sillas están vacías), así que no está dando un discurso.")),
    photo("l6-p1-3", "/images/ch-traffic.svg", "Varios autos detenidos en un semáforo en rojo en una intersección.", V.W_AU,
      q("l6-3", undefined, ["A car is being towed.", "A crosswalk is being repainted.", "Vehicles are stopped at an intersection.", "Some cars are parked in a garage."], "C", "fotografía: estado",
        "Los autos esperan en el semáforo. 'Is being towed' y 'is being repainted' necesitan a alguien haciéndolo.")),

    questionResponse("l6-p2", [
      q("l6-4", "Who's going to cover the front desk while Maria's on vacation?", ["She's going to Spain.", "We're still working out the schedule.", "It's at the front of the building."], "B", "respuesta indirecta",
        "No da un nombre, pero responde: todavía están organizando el horario. 'Front' y 'going' son trampas."),
      q("l6-5", "Wasn't the shipment supposed to arrive this morning?", ["It was shipped in boxes.", "Yes, every morning.", "The supplier called about a delay."], "C", "pregunta negativa", "Explica por qué no llegó: hay un retraso."),
      q("l6-6", "Why don't you ask Mr. Daniels for an extension?", ["He's already been very flexible.", "Because I asked him.", "The extension number is 214."], "A", "sugerencia",
        "Respuesta indirecta: ya fue flexible antes, así que no quiere pedir más. 'Because…' es la trampa para un 'Why don't you'."),
      q("l6-7", "How many copies of the contract do we need?", ["It's a two-year contract.", "One for each board member.", "At the copy center."], "B", "WH: how many", "Responde la cantidad de forma indirecta: una por miembro."),
      q("l6-8", "I can't figure out how to use the new booking system.", ["There's a tutorial on the intranet.", "Book it for Tuesday.", "It's a new system."], "A", "afirmación", "Ofrece una solución al problema."),
      q("l6-9", "Should we hold the meeting in person or online?", ["Yes, we should.", "Hold it for a moment.", "Several people are traveling that week."], "C", "respuesta indirecta",
        "Muchos estarán de viaje → implica que mejor en línea. 'Yes' no responde a una pregunta de opciones."),
      q("l6-10", "When will the renovations be finished?", ["In the east wing.", "The contractor hasn't given us a date.", "They finished the paint."], "B", "respuesta indirecta", "No lo saben todavía: respuesta válida a 'When'."),
      q("l6-11", "The client wants the report by Thursday.", ["It was reported on Thursday.", "A monthly report.", "Then we'd better start today."], "C", "afirmación", "Reacción lógica ante una fecha límite."),
      q("l6-12", "Would you like to join us for dinner after the conference?", ["I'd love to, but I have an early flight.", "The conference is in Room 3.", "Dinner was delicious."], "A", "invitación", "Rechaza con amabilidad y da una razón."),
      q("l6-13", "Where should I send the signed forms?", ["I signed them yesterday.", "Ms. Tanaka in HR is collecting them.", "By express mail."], "B", "WH: where", "Responde con la persona que las recibe: válido para 'where'."),
      q("l6-14", "Has anyone reviewed the budget proposal yet?", ["It's on my list for this afternoon.", "A budget hotel downtown.", "Yes, I proposed it."], "A", "respuesta indirecta", "Todavía no, pero lo hará esta tarde."),
      q("l6-15", "Isn't this printer supposed to be fixed by now?", ["It prints in color.", "Fix it by Friday.", "The technician is on his way."], "C", "pregunta negativa", "Explica la situación: el técnico ya viene."),
      q("l6-16", "Why is the parking lot so crowded today?", ["Park on level two.", "There's a job fair in the building.", "It's a crowded city."], "B", "WH: why", "Da la razón concreta."),
      q("l6-17", "Do you know if the new manager has started?", ["Yes, I know him.", "The manager's office.", "Not until next month, I heard."], "C", "pregunta indirecta",
        "'Do you know if…?' pregunta en realidad si ya empezó. 'Yes, I know him' responde otra cosa."),
    ]),

    {
      ...convo("l6-p3-1", [V.W_US, V.M_GB], [
        ["w", "Hi, I'd like to order business cards for our new sales staff."],
        ["m", "Sure. How many do you need?"],
        ["w", "We have five new employees, and each of them needs about three hundred cards."],
        ["m", "We don't print exactly that amount, so I'd suggest the next package up. That way you'll have some extras."],
        ["w", "Makes sense. Can they be ready by Friday?"],
        ["m", "If you send us the final design today, yes."],
      ], [
        q("l6-18", "Why does the woman need business cards?", ["Some employees have new titles.", "The company changed its logo.", "She is attending a trade show.", "New employees have joined."], "D", "razón", "'For our new sales staff… five new employees.'"),
        q("l6-19", "Look at the graphic. How much will the woman most likely pay?", ["$40", "$65", "$110", "$190"], "D", "gráfico",
          "5 × 300 = 1,500 tarjetas. No hay paquete exacto y él sugiere el siguiente: 2,000 tarjetas = **$190**."),
        q("l6-20", "According to the man, what is required to finish the order by Friday?", ["A deposit", "A larger order", "Express shipping", "The final design today"], "D", "condición", "'If you send us the final design today, yes.'"),
      ], INTRO.p3),
      passages: [psg("Graphic", "| Quantity | Price\n| 250 cards | $40\n| 500 cards | $65\n| 1,000 cards | $110\n| 2,000 cards | $190", ["Printing Price List"])],
    },
    {
      ...convo("l6-p3-2", [V.M_CA, V.W_GB], [
        ["m", "Excuse me, I have an interview at Meridian Design at ten, but the elevator doesn't seem to be working."],
        ["w", "It's being repaired this morning. You'll have to take the stairs, I'm afraid."],
        ["m", "No problem."],
        ["w", "Actually, Meridian moved last week. They're now one floor above the law firm."],
        ["m", "Oh, thanks. I'll update my notes."],
      ], [
        q("l6-21", "Why is the man visiting the building?", ["To deliver a package", "To repair an elevator", "To meet a lawyer", "To attend a job interview"], "D", "propósito", "'I have an interview at Meridian Design.'"),
        q("l6-22", "What problem does the woman mention?", ["The elevator is out of service.", "The building is closed.", "The interview was canceled.", "The stairs are blocked."], "A", "problema", "El elevador está en reparación."),
        q("l6-23", "Look at the graphic. Which floor will the man go to?", ["Floor 4", "Floor 5", "Floor 6", "Floor 7"], "C", "gráfico",
          "El directorio todavía muestra Meridian en el piso 4, pero se mudó 'one floor above the law firm' (piso 5) → **piso 6**."),
      ]),
      passages: [psg("Graphic", "| Floor | Company\n| 2 | Pinewood Dental\n| 3 | Arlo Insurance\n| 4 | Meridian Design Studio\n| 5 | Kellerman & Ross Law", ["Building Directory"])],
    },
    convo("l6-p3-3", [V.W_AU, V.M_US, V.M2_GB], [
      ["w", "As you both know, our marketing budget for next quarter has been cut by twenty percent."],
      ["m", "That's going to make the product launch difficult. We'd planned a big TV campaign."],
      ["m2", "Have we thought about focusing on social media instead? It's much cheaper, and our younger customers are there anyway."],
      ["w", "That's worth considering. Can you two put together a cost comparison by Wednesday?"],
      ["m", "We'll have it ready."],
    ], [
      q("l6-24", "What are the speakers mainly discussing?", ["A new hire", "A reduced budget", "A product defect", "A trade show"], "B", "tema", "El presupuesto de marketing se recortó un 20%."),
      q("l6-25", "What does the second man suggest?", ["Delaying the launch", "Hiring an agency", "Raising prices", "Using a less expensive advertising channel"], "D", "sugerencia", "Redes sociales en lugar de TV: 'much cheaper'."),
      q("l6-26", "What does the woman ask the men to do?", ["Prepare a comparison of costs", "Contact a TV station", "Survey young customers", "Cancel the campaign"], "A", "petición", "'Put together a cost comparison by Wednesday.'"),
    ], "Conversation with three speakers."),
    {
      ...convo("l6-p3-4", [V.M_GB, V.W_CA], [
        ["m", "Have you seen the sales figures for the new blender?"],
        ["w", "Yes. Overall they're good, but one region is clearly behind the others."],
        ["m", "Right. I think it's because we only started advertising there last month."],
        ["w", "Then let's give it another quarter before we make any changes."],
      ], [
        q("l6-27", "What product are the speakers discussing?", ["A mobile phone", "A delivery service", "A kitchen appliance", "A software program"], "C", "paráfrasis", "A blender (licuadora) = un electrodoméstico de cocina."),
        q("l6-28", "Look at the graphic. Which region are the speakers concerned about?", ["North", "South", "East", "West"], "D", "gráfico",
          "'Clearly behind the others' = la barra más baja de la gráfica: el **Oeste**."),
        q("l6-29", "What does the woman suggest?", ["Lowering the price", "Stopping the advertising", "Hiring more salespeople", "Waiting before changing plans"], "D", "sugerencia", "'Give it another quarter before we make any changes.'"),
      ]),
      image: "/images/l6-chart.svg",
      imageAlt: "Gráfica de barras de ventas por región: Norte 120, Sur 90, Este 150, Oeste 60 (miles de unidades).",
    },
    convo("l6-p3-5", [V.W_US, V.M_AU], [
      ["w", "Excuse me, we booked this conference room for ten o'clock."],
      ["m", "Really? I have it on the calendar for my team until eleven."],
      ["w", "Hmm, our clients will be here in five minutes."],
      ["m", "The small room on the third floor is free, but it only seats four."],
      ["w", "There'll be six of us."],
      ["m", "Let me see if we can wrap up early, then."],
    ], [
      q("l6-30", "What problem do the speakers have?", ["A room was booked twice.", "A client canceled a meeting.", "A projector is broken.", "The third floor is closed."], "A", "problema", "Los dos tienen la misma sala reservada."),
      q("l6-31", "Why does the woman say, \"There'll be six of us\"?", ["To request more chairs", "To confirm the number of clients", "To indicate that a suggested room is too small", "To invite the man to join"], "C", "intención",
        "La sala pequeña es para cuatro; al decir que son seis, indica que no les sirve."),
      q("l6-32", "What will the man probably do?", ["Move to the third floor", "Try to finish his meeting early", "Call the clients", "Book another building"], "B", "siguiente acción", "'Let me see if we can wrap up early.'"),
    ]),
    {
      ...convo("l6-p3-6", [V.M_US, V.W_GB], [
        ["m", "I need to be in Boston for a noon meeting. Which train should I take?"],
        ["w", "The nine thirty gets in at eleven fifty, but that's cutting it close."],
        ["m", "The office is a twenty-minute walk from the station."],
        ["w", "Then you'd better take the one before it."],
        ["m", "Good idea. I'll buy my ticket now."],
      ], [
        q("l6-33", "Why is the man going to Boston?", ["To visit family", "To catch a flight", "To see an apartment", "To attend a meeting"], "D", "propósito", "'I need to be in Boston for a noon meeting.'"),
        q("l6-34", "Look at the graphic. Which train will the man most likely take?", ["Train 214", "Train 218", "Train 222", "Train 226"], "B", "gráfico",
          "El de las 9:30 es el tren 222. 'The one before it' es el anterior: el **218**, que llega a las 10:25."),
        q("l6-35", "What will the man most likely do next?", ["Call the office", "Change his meeting", "Purchase a ticket", "Take a taxi"], "C", "siguiente acción", "'I'll buy my ticket now.'"),
      ]),
      passages: [psg("Graphic", "| Train | Departs | Arrives\n| 214 | 7:10 | 9:40\n| 218 | 8:05 | 10:25\n| 222 | 9:30 | 11:50\n| 226 | 10:15 | 12:45", ["Departures to Boston"])],
    },

    {
      ...talk("l6-p4-1", V.W_CA,
        "Good morning, everyone, and welcome to the training day. Before we begin, there's one change to the agenda. Our software trainer's flight was delayed, so we're going to swap her session with the one scheduled after lunch. Everything else stays the same. Please make sure you've picked up a name tag and a copy of the workbook from the table by the door. All right, let's start with introductions.",
        [
          q("l6-36", "Who most likely are the listeners?", ["Hotel guests", "Employees in a training program", "Software engineers at a conference", "Airline passengers"], "B", "identidad", "Es un día de capacitación con agenda, gafetes y cuaderno de trabajo."),
          q("l6-37", "Why was the agenda changed?", ["A room is unavailable.", "Lunch will arrive late.", "Some workbooks are missing.", "A trainer's travel was delayed."], "D", "razón", "'Our software trainer's flight was delayed.'"),
          q("l6-38", "Look at the graphic. What will listeners do at 11:00?", ["Welcome and introductions", "Customer service basics", "Using the new sales software", "Role-play practice"], "D", "gráfico",
            "La sesión de software (11:00) se intercambia con la de después de comer (1:00, role-play). A las 11:00 queda **role-play practice**."),
        ], INTRO.p4),
      passages: [psg("Graphic", "| Time | Session\n| 9:00 | Welcome and introductions\n| 9:30 | Customer service basics\n| 11:00 | Using the new sales software\n| 1:00 | Role-play practice", ["Training Day Agenda"])],
    },
    {
      ...talk("l6-p4-2", V.M_GB,
        "Attention, shoppers. Our weekend sale is now underway throughout the store. Please note that, for today only, the discount in the department on our second floor has been increased by an additional ten percent. That's where you'll find our complete furniture collection. And if you purchase a large item, ask at the customer service desk about free delivery anywhere in the city. Thank you for shopping at Benton's.",
        [
          q("l6-39", "What is being announced?", ["A store opening", "A new delivery company", "A sale", "A change in store hours"], "C", "tema", "'Our weekend sale is now underway.'"),
          q("l6-40", "Look at the graphic. What discount is now available in the furniture department?", ["25%", "30%", "35%", "40%"], "C", "gráfico",
            "Muebles tenía 25% y hoy se suma un 10% adicional: **35%**."),
          q("l6-41", "What can customers ask about at the service desk?", ["Gift wrapping", "Store credit cards", "Assembly instructions", "Free delivery"], "D", "detalle", "'Ask at the customer service desk about free delivery.'"),
        ]),
      passages: [psg("Graphic", "| Department | Discount\n| Electronics | 15%\n| Furniture | 25%\n| Kitchenware | 30%\n| Clothing | 20%", ["Weekend Sale"])],
    },
    talk("l6-p4-3", V.M_AU,
      "Hi, Ms. Brennan, this is Victor from Lakeshore Properties. I'm calling about the office space on Front Street that you visited on Tuesday. The owner has received another offer, but she said she'd prefer a tenant who can sign a lease for at least three years, which I understand is what you're looking for. If you're still interested, I'd recommend submitting your application before the end of the week. Also, the owner has agreed to repaint the reception area before the move-in date. Call me back at your convenience.",
      [
        q("l6-42", "Why is the speaker calling?", ["To encourage a potential tenant to apply soon", "To cancel an appointment", "To request a rent payment", "To schedule a repair"], "A", "propósito", "Recomienda enviar la solicitud antes del fin de semana porque hay otra oferta."),
        q("l6-43", "What does the speaker imply when he says, \"which I understand is what you're looking for\"?", ["He is not sure about Ms. Brennan's needs.", "The owner wants a shorter lease.", "Ms. Brennan's plans match the owner's preference.", "The other offer is better."], "C", "intención",
          "La dueña prefiere un contrato de tres años y eso es lo que busca Ms. Brennan: tiene ventaja."),
        q("l6-44", "What has the owner agreed to do?", ["Lower the rent", "Paint part of the office", "Add parking spaces", "Extend the deadline"], "B", "paráfrasis", "'Repaint the reception area' = pintar una parte de la oficina."),
      ]),
    talk("l6-p4-4", V.W_US,
      "In business news, Corvel Pharmaceuticals announced today that it will acquire the biotech startup Lumagen for three hundred and fifty million dollars. The acquisition gives Corvel access to Lumagen's research on long-acting allergy treatments, which analysts say could reach the market within three years. Corvel's chief executive said that Lumagen's eighty employees will remain at their current facility in San Diego, and that no layoffs are planned. Shares of Corvel rose six percent in afternoon trading.",
      [
        q("l6-45", "What is the report mainly about?", ["A new allergy clinic", "A drop in stock prices", "A factory closing", "One company buying another"], "D", "tema", "'Will acquire the biotech startup Lumagen' = una empresa compra a otra."),
        q("l6-46", "According to the speaker, what will happen to Lumagen's employees?", ["They will continue working at the same location.", "They will move to a new city.", "Some will lose their jobs.", "They will join a research university."], "A", "paráfrasis",
          "'Will remain at their current facility… no layoffs are planned.'"),
        q("l6-47", "What happened to Corvel's stock?", ["Trading was stopped.", "It fell six percent.", "Its value increased.", "It was split."], "C", "detalle", "'Shares of Corvel rose six percent.'"),
      ]),
    talk("l6-p4-5", V.M_CA,
      "Thanks for joining this call. As you know, our customer response times have slipped over the past two months, mainly because three people have been out on leave. Starting Monday, two temporary staff members will join the support team. I'd like each team lead to pair them with an experienced representative for their first week. Also, I'm extending our chat support hours until eight P.M. on weekdays, so please update your shift preferences in the scheduling system by Friday.",
      [
        q("l6-48", "What problem does the speaker mention?", ["A broken phone system", "Slower responses to customers", "Too many new hires", "Lower sales"], "B", "problema", "'Customer response times have slipped' = responden más lento."),
        q("l6-49", "What are team leads asked to do?", ["Interview candidates", "Work on weekends", "Answer chats personally", "Assign mentors to new staff"], "D", "paráfrasis", "'Pair them with an experienced representative' = asignarles un mentor."),
        q("l6-50", "What are listeners asked to do by Friday?", ["Update their availability", "Submit a report", "Call customers back", "Take a training course"], "A", "paráfrasis", "'Update your shift preferences in the scheduling system' = actualizar su disponibilidad."),
      ]),
  ],
};
