import type { Test } from "@/lib/types";
import { convo, INTRO, photo, POSITIONS, psg, q, questionResponse, reading, sentences, talk, textCompletion, V } from "./tests/helpers";

/**
 * AP-01 · Diagnóstico inicial: 50 preguntas nuevas (25 por sección) de las 7 partes.
 * No comparte material con simulacros, exámenes ni Aprender (lo verifica check-content).
 */
export const diagnosticListening: Test = {
  id: "diag-listening",
  title: "Diagnóstico · Listening",
  section: "listening",
  variant: "standard",
  description: "25 preguntas: 2 fotografías, 8 de pregunta-respuesta, 3 conversaciones y 2 charlas.",
  minutes: 12,
  sets: [
    photo("dg-p1-1", "/photos/diag-photo-1-v2.jpg", "Un hombre cuelga su saco en un perchero a la entrada de una oficina.", V.M_US,
      q("dg-l-1", undefined, ["He's moving a monitor.", "He's locking a cabinet.", "He's hanging up a jacket.", "He's answering the phone."], "C", "fotografía: acción",
        "Coloca el saco en el perchero (hanging up a jacket)."), true),
    photo("dg-p1-2", "/photos/diag-photo-2-v2.jpg", "Una fila de computadoras sobre escritorios en un laboratorio vacío. No hay personas.", V.W_GB,
      q("dg-l-2", undefined, ["Computers have been placed in a row.", "A technician is fixing a monitor.", "Some students are taking their seats.", "A desk is being carried out."], "A", "fotografía: estado",
        "No hay personas: las computadoras ya están colocadas en fila (have been placed).")),

    questionResponse("dg-p2", [
      q("dg-l-3", "Where's the nearest pharmacy?", ["Two blocks down on the right.", "It opens at nine.", "I need some medicine."], "A", "WH: where", "Where pide un lugar: dos cuadras a la derecha."),
      q("dg-l-4", "Who approved the new vacation policy?", ["The board of directors.", "Last Tuesday.", "To the beach."], "A", "WH: who", "Responde quién."),
      q("dg-l-5", "Why are the lights still on in the lab?", ["Turn left at the lab.", "Dr. Moss is working late.", "They're very bright."], "B", "WH: why", "Why pide una razón: la Dra. Moss trabaja hasta tarde."),
      q("dg-l-6", "Do you want to share a taxi to the airport?", ["It was a short flight.", "The airport is huge.", "Thanks, but my manager is driving me."], "C", "respuesta indirecta", "Rechaza con una razón."),
      q("dg-l-7", "When does the warranty expire?", ["It's very expensive.", "In March of next year.", "At the service center."], "B", "WH: when", "When pide un momento: en marzo del próximo año."),
      q("dg-l-8", "Should we hire a photographer for the launch?", ["I took several photos.", "Let's check the budget first.", "The launch went well."], "B", "respuesta indirecta", "No dice sí ni no: primero revisar el presupuesto."),
      q("dg-l-9", "The new interns start on Monday, right?", ["Start the engine.", "They're very interesting.", "No, they start on Wednesday."], "C", "tag question", "Corrige el dato."),
      q("dg-l-10", "How about meeting in the lobby at noon?", ["About an hour.", "It's a big lobby.", "That works for me."], "C", "sugerencia", "Acepta la propuesta."),
    ]),

    convo("dg-p3-1", [V.W_US, V.M_GB], [
      ["w", "Hi, I'd like to book a table for eight people on Saturday evening, around seven."],
      ["m", "I'm sorry, we're fully booked at seven. We do have a table available at eight-thirty."],
      ["w", "That's a bit late for us. Do you have anything earlier?"],
      ["m", "There's a table at five-thirty, if that's not too early."],
    ], [
      q("dg-l-11", "What does the woman want to do?", ["Cancel a reservation", "Order food for delivery", "Change a menu", "Reserve a table"], "D", "propósito", "Quiere reservar una mesa."),
      q("dg-l-12", "What problem does the man mention?", ["The restaurant is closed on Saturday.", "The group is too large.", "No tables are available at the requested time.", "The kitchen closes early."], "C", "problema", "A las siete está todo reservado."),
      q("dg-l-13", "What does the man offer?", ["An earlier time", "A private room", "A different date", "A discount"], "A", "ofrecimiento", "Una mesa a las 5:30."),
    ], INTRO.p3),
    convo("dg-p3-2", [V.M_AU, V.W_CA], [
      ["m", "Did you finish the slides for Thursday's client presentation?"],
      ["w", "Almost. I'm still waiting for the sales figures from the finance team."],
      ["m", "I saw Jin from finance at lunch. He said he'd send them this afternoon."],
      ["w", "Good. Then I'll have everything ready by tomorrow morning."],
    ], [
      q("dg-l-14", "What are the speakers preparing for?", ["A client presentation", "An interview with a job candidate", "A sales trip", "A lunch for the whole team"], "A", "tema", "La presentación del jueves."),
      q("dg-l-15", "What is the woman waiting for?", ["A projector", "A new laptop", "A client's approval", "Some figures"], "D", "detalle", "Las cifras de ventas."),
      q("dg-l-16", "When will the woman finish her work?", ["This afternoon", "On Thursday", "Next week", "Tomorrow morning"], "D", "detalle", "'By tomorrow morning.'"),
    ]),
    convo("dg-p3-3", [V.W_GB, V.M_US], [
      ["w", "Our office plants look terrible. I think the cleaning crew stopped watering them."],
      ["m", "They did. It's not in their contract anymore."],
      ["w", "Then maybe we should hire a plant care service. It's not that expensive."],
      ["m", "Or we could each take turns watering them. That's free."],
    ], [
      q("dg-l-17", "What problem are the speakers discussing?", ["The cleaning crew is late.", "The office is too cold.", "Some plants are in poor condition.", "A contract has expired."], "C", "problema", "Las plantas se ven mal."),
      q("dg-l-18", "What does the man say about the cleaning crew?", ["It will be replaced by a new company.", "It works at night.", "It charges more than other companies.", "It no longer waters the plants."], "D", "paráfrasis", "Ya no está en su contrato."),
      q("dg-l-19", "Why does the man say, \"That's free\"?", ["To accept the offer the woman has made", "To point out an advantage of his idea", "To complain about the cost of the plants", "To ask about a price"], "B", "intención", "Su idea no cuesta nada, a diferencia del servicio."),
    ]),

    talk("dg-p4-1", V.W_AU,
      "Hello, this is Grace from Lakeside Auto. Your car is ready to be picked up. We replaced the front brakes as we discussed, and we also noticed that one of your tires is quite worn. We didn't replace it, since you didn't approve that, but I'd recommend doing it soon. We're open until six today.",
      [
        q("dg-l-20", "Where does the speaker most likely work?", ["At a car rental agency", "At a parking garage", "At a gas station", "At a car repair shop"], "D", "lugar", "Reparó los frenos del auto."),
        q("dg-l-21", "What did the speaker notice?", ["A broken light", "A worn tire", "A low battery", "A scratch on the door"], "B", "detalle", "Una llanta muy gastada."),
        q("dg-l-22", "Why was the tire not replaced?", ["The right size was out of stock.", "The listener had not approved it.", "The shop was about to close for the day.", "It was too expensive."], "B", "razón", "'Since you didn't approve that.'"),
      ], INTRO.p4),
    talk("dg-p4-2", V.M_GB,
      "Good morning, everyone. As you know, we're moving to the new office on Fifth Avenue at the end of the month. Packing boxes will be delivered on Monday. Please label each box with your name and department. The movers will take everything on Friday afternoon, so make sure your desk is packed by noon that day.",
      [
        q("dg-l-23", "What is the main topic of the talk?", ["A new department", "A product delivery", "An office move", "A team building event"], "C", "tema", "La mudanza a la nueva oficina."),
        q("dg-l-24", "What should listeners write on the boxes?", ["The new address", "A list of the contents", "Their name and department", "A number for each box"], "C", "detalle", "Nombre y departamento."),
        q("dg-l-25", "By when must desks be packed?", ["Monday morning", "Friday at noon", "Friday evening", "The end of the month"], "B", "detalle", "'By noon that day' (viernes)."),
      ]),
  ],
};

export const diagnosticReading: Test = {
  id: "diag-reading",
  title: "Diagnóstico · Reading",
  section: "reading",
  variant: "standard",
  description: "25 preguntas: 10 de Part 5, un texto de Part 6 y tres de Part 7.",
  minutes: 19,
  sets: [
    sentences("dg-p5", [
      q("dg-r-26", "The manager asked us to ------- the report before Friday.", ["revise", "revised", "revision", "revising"], "A", "formas verbales", "Ask someone to + forma base."),
      q("dg-r-27", "The training was ------- useful for new employees.", ["particular", "particularly", "particularity", "particulars"], "B", "tipos de palabra", "Modifica al adjetivo useful → adverbio."),
      q("dg-r-28", "Ms. Bauer has been with the company ------- fifteen years.", ["since", "during", "ago", "for"], "D", "preposiciones", "Duración con present perfect → for."),
      q("dg-r-29", "Neither of the candidates ------- the required experience.", ["has", "having", "have", "are having"], "A", "concordancia", "'Neither of' toma verbo singular en estilo formal: has."),
      q("dg-r-30", "The office will be closed ------- the national holiday.", ["although", "while", "on account of", "so"], "C", "conectores", "Con un sustantivo y una causa → on account of (debido a)."),
      q("dg-r-31", "Our new printer is ------- than the old one.", ["fast", "fastest", "faster", "more fast"], "C", "comparativos", "'Than' pide comparativo: faster."),
      q("dg-r-32", "The proposal ------- by the director yesterday.", ["approved", "has approved", "approves", "was approved"], "D", "voz pasiva", "La propuesta fue aprobada; 'yesterday' → pasado."),
      q("dg-r-33", "Please keep all receipts ------- you can be reimbursed.", ["in case of", "despite", "so that", "even"], "C", "conectores", "Finalidad con oración completa → so that."),
      q("dg-r-34", "The latest survey ------- that most customers prefer to order online.", ["indicate", "indicates", "indicating", "indication"], "B", "concordancia", "Sujeto singular (the latest survey) en presente → indicates."),
      q("dg-r-35", "If I ------- the address, I would have sent the package.", ["had known", "know", "would know", "knew"], "A", "condicionales", "Tercer condicional: if + had + participio."),
    ]),
    textCompletion("dg-p6-1",
      psg("E-mail",
        "Dear valued customer,\n\nWe are writing to inform you that our online store will be {{1}} for maintenance on Sunday from 1 A.M. to 5 A.M. During this time, you will not be able to place orders. {{2}}\n\nWe apologize for any inconvenience and thank you for your {{3}}. As a token of our appreciation, all orders placed on Monday will receive free shipping. {{4}}, simply enter the code THANKYOU at checkout.\n\nCustomer Care Team",
        ["Subject: Scheduled maintenance"]),
      [
        q("dg-r-36", undefined, ["unavailable", "unable", "unknown", "unlikely"], "A", "vocabulario", "Una tienda en línea 'no disponible' → unavailable."),
        q("dg-r-37", undefined, ["Our store opened ten years ago.", "Please call us to place an order.", "Shipping is always free.", "Orders placed before 1 A.M. will be processed as usual."], "D", "insertar oración", "Aclara qué pasa con los pedidos ya hechos."),
        q("dg-r-38", undefined, ["understand", "understood", "understandable", "understanding"], "D", "tipos de palabra", "Después de 'your' → sustantivo: understanding (comprensión)."),
        q("dg-r-39", undefined, ["Receiving this offer", "To receive this offer", "This offer received", "Received the offer"], "B", "formas verbales", "Finalidad: to + verbo, 'para recibir esta oferta'."),
      ]),
    reading("dg-p7-1", "Questions refer to the following notice.", [
      psg("Notice", "**Staff Kitchen**\nPlease label all food stored in the refrigerator with your name and the date. The refrigerator will be emptied every Friday at 4 P.M. Unlabeled items will be thrown away."),
    ], [
      q("dg-r-40", "What are employees asked to do?", ["Clean the kitchen", "Bring lunch on Fridays", "Buy a new refrigerator", "Label their food"], "D", "detalle", "Etiquetar su comida."),
      q("dg-r-41", "What will happen to unlabeled items?", ["They will be discarded.", "They will be returned.", "They will be shared.", "They will be moved."], "A", "paráfrasis", "'Thrown away' = desechados."),
    ]),
    reading("dg-p7-2", "Questions refer to the following article.", [
      psg("Article", "Riverton's public library will extend its weekend hours starting in July. — [1] — The library will now open on Sundays from noon to 6 P.M. — [2] — The change follows a survey in which more than 70 percent of residents asked for Sunday hours. — [3] — The library will also add a weekend reading program for children. — [4] —", ["Library to Open on Sundays"]),
    ], [
      q("dg-r-42", "What is the article mainly about?", ["A change in opening hours", "A reading contest", "A new library building", "A survey of librarians"], "A", "idea principal", "Abrirá los domingos."),
      q("dg-r-43", "Why did the library make the change?", ["It received a donation.", "Residents requested it.", "Another library closed.", "It hired new staff."], "B", "razón", "La mayoría lo pidió en una encuesta."),
      q("dg-r-44", "What is indicated about the children's program?", ["It started last year.", "It is for teenagers.", "It takes place on weekends.", "It costs $5."], "C", "detalle", "'A weekend reading program.'"),
      q("dg-r-45", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Previously, it had been closed all day on Sundays.\"", POSITIONS, "B", "insertar oración", "Va justo después de decir que ahora abrirá los domingos: [2]."),
    ]),
    reading("dg-p7-3", "Questions refer to the following e-mails.", [
      psg("E-mail", "Hi Ken,\n\nCould you order 200 brochures for the trade show in Denver on April 9? We need them delivered to our office by April 4 so we can pack them with the display.\n\nThanks,\nSofia",
        ["To: Ken Moore", "From: Sofia Ruiz", "Date: March 20"]),
      psg("E-mail", "Hi Sofia,\n\nI placed the order this morning. Standard delivery would arrive on April 7, so I paid $25 extra for express delivery. The brochures will now arrive on April 2.\n\nKen",
        ["To: Sofia Ruiz", "From: Ken Moore", "Date: March 21"]),
    ], [
      q("dg-r-46", "What is the purpose of the first e-mail?", ["To cancel a trade show", "To approve a design", "To book a flight", "To request an order"], "D", "propósito", "Pide que encargue folletos."),
      q("dg-r-47", "Why must the brochures arrive by April 4?", ["To be shown to the director", "To be mailed to clients", "To be checked for errors", "To be packed with a display"], "D", "detalle", "Para empacarlos con el exhibidor."),
      q("dg-r-48", "Why did Mr. Moore pay an additional fee?", ["The order was very large.", "Standard delivery would be too late.", "The printer charged a cancellation fee.", "He changed the design."], "B", "cruzar textos", "La entrega estándar (7 de abril) es después del 4."),
      q("dg-r-49", "When will the brochures be delivered?", ["March 21", "April 2", "April 4", "April 7"], "B", "detalle", "Con envío exprés, el 2 de abril."),
      q("dg-r-50", "In the second e-mail, the word \"placed\" is closest in meaning to", ["put", "submitted", "located", "ranked"], "B", "sinónimo", "'Placed the order' = hizo/envió el pedido."),
    ]),
  ],
};

export const diagnosticTests = [diagnosticListening, diagnosticReading];
