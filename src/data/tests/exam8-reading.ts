import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 8 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam8Reading: Test = {
  id: "exam8-reading",
  title: "Examen 8 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e8-p5", [
      q("e8-r-101", "The new coffee machine in the break room ------- very popular with staff.", ["have been", "has been", "being", "be"], "B", "concordancia", "Machine es singular: has been."),
      q("e8-r-102", "Ms. Kim will give her presentation ------- 2 P.M. on Thursday.", ["in", "on", "at", "by"], "C", "preposiciones", "Hora exacta → at."),
      q("e8-r-103", "Our team has made ------- progress on the project this month.", ["significant", "significance", "significantly", "signify"], "A", "tipos de palabra", "Antes del sustantivo 'progress' → adjetivo: significant."),
      q("e8-r-104", "The factory's output increased ------- after the new machines were installed.", ["dramatic", "drama", "dramatize", "dramatically"], "D", "tipos de palabra", "Modifica al verbo increased → adverbio: dramatically."),
      q("e8-r-105", "Please ------- the attached form and return it by Friday.", ["complete", "completion", "completely", "completed"], "A", "formas verbales", "Imperativo: please + forma base."),
      q("e8-r-106", "The new restaurant is ------- situated between the theater and the museum.", ["convenient", "convenience", "conveniently", "convene"], "C", "tipos de palabra", "Modifica al participio located → adverbio: conveniently."),
      q("e8-r-107", "The sales figures were ------- than we had predicted.", ["high", "higher", "highest", "highly"], "B", "comparativos", "'Than' pide comparativo: higher."),
      q("e8-r-108", "Mr. Daniels is responsible ------- training new staff members.", ["of", "to", "with", "for"], "D", "preposiciones", "Be responsible for."),
      q("e8-r-109", "The meeting was postponed ------- the director was ill.", ["because of", "because", "due to", "despite"], "B", "conectores", "Seguido de oración completa → because."),
      q("e8-r-110", "The proposal will be ------- by the board next week.", ["review", "reviewing", "reviews", "reviewed"], "D", "voz pasiva", "Will be + participio → reviewed."),
      q("e8-r-111", "Guests can choose ------- a single room and a double room.", ["between", "among", "within", "through"], "A", "preposiciones", "Entre dos opciones → between."),
      q("e8-r-112", "Ms. Fuentes ------- for the company since it was founded.", ["works", "worked", "has worked", "is working"], "C", "tiempos verbales", "Since + momento en el pasado → present perfect."),
      q("e8-r-113", "The ------- of the new bridge will take about two years.", ["construct", "construction", "constructive", "constructed"], "B", "tipos de palabra", "Después de 'the' → sustantivo: construction."),
      q("e8-r-114", "------- the shipment arrive damaged, please contact us immediately.", ["Would", "Could", "Should", "Might"], "C", "inversión", "Should al inicio = if (si el envío llega dañado)."),
      q("e8-r-115", "The company hired a consultant ------- expertise is in logistics.", ["whose", "who", "which", "whom"], "A", "pronombres relativos", "Posesión (la experiencia del consultor) → whose."),
      q("e8-r-116", "The recipe requires ------- ingredients that are hard to find.", ["much", "a little", "every", "several"], "D", "cuantificadores", "Con sustantivo plural contable → several."),
      q("e8-r-117", "The manager insisted that the report ------- revised before Friday.", ["is", "was", "be", "will be"], "C", "subjuntivo", "Insist that + forma base: be revised."),
      q("e8-r-118", "Ms. Rao is ------- qualified for the position of team leader.", ["high", "height", "higher", "highly"], "D", "tipos de palabra", "Highly qualified = muy calificado."),
      q("e8-r-119", "The office will be closed on Monday; ------- , staff may work from home.", ["although", "however", "despite", "unless"], "B", "conectores", "Adverbio conector entre punto y coma y coma → however."),
      q("e8-r-120", "We are looking for a ------- person to manage our social media accounts.", ["creative", "create", "creatively", "creation"], "A", "tipos de palabra", "Antes del sustantivo 'person' → adjetivo: creative."),
      q("e8-r-121", "Not only ------- the price lower, but the quality is also better.", ["it is", "is", "does", "has"], "B", "inversión", "Not only al inicio provoca inversión: Not only is the price…"),
      q("e8-r-122", "The workshop is designed ------- beginners who have no experience.", ["at", "by", "for", "on"], "C", "preposiciones", "Designed for = pensado para."),
      q("e8-r-123", "Each department must submit ------- budget request by June 1.", ["its", "it's", "their", "his"], "A", "pronombres", "Posesivo singular de department → its."),
      q("e8-r-124", "The museum has ------- extended its opening hours for the summer.", ["temporary", "temporal", "temporariness", "temporarily"], "D", "tipos de palabra", "Modifica al verbo extended → adverbio: temporarily."),
      q("e8-r-125", "Ms. Oduya suggested ------- the launch until the website is ready.", ["delaying", "to delay", "delay", "delayed"], "A", "formas verbales", "Suggest + -ing."),
      q("e8-r-126", "Several ------- of the survey surprised the managers.", ["result", "results", "resulted", "resulting"], "B", "tipos de palabra", "Several pide un sustantivo plural: results."),
      q("e8-r-127", "Applications received ------- the deadline will not be considered.", ["since", "until", "while", "after"], "D", "preposiciones", "Después de la fecha límite → after."),
      q("e8-r-128", "The more you practice, the ------- you will become.", ["most confident", "confidence", "more confident", "confidently"], "C", "comparativos", "The more …, the more + adjetivo."),
      q("e8-r-129", "All visitors are ------- to sign in at the front desk.", ["requiring", "requirement", "require", "required"], "D", "voz pasiva", "Be required to = estar obligado a."),
      q("e8-r-130", "Mr. Petrov will be out of the office ------- next Tuesday.", ["until", "by", "since", "during"], "A", "preposiciones", "Fuera de la oficina hasta el martes → until."),
    ]),

    textCompletion("e8-p6-1",
      psg("E-mail",
        "Dear Ms. Alvarez,\n\nThank you for choosing Bluewave Internet. Your installation is scheduled for Monday, June 3, between 8 A.M. and noon. Our technician will call you thirty minutes {{1}} arriving.\n\nPlease make sure someone over 18 is at home during the appointment. {{2}} The installation usually takes about two hours.\n\nIf you need to {{3}} your appointment, please contact us at least 24 hours in advance. We look forward to {{4}} you.\n\nBluewave Internet Customer Care",
        ["To: Sofia Alvarez", "From: Bluewave Internet", "Subject: Installation appointment"]),
      [
        q("e8-r-131", undefined, ["after", "before", "while", "during"], "B", "preposiciones", "Llamará antes de llegar → before arriving."),
        q("e8-r-132", undefined, ["Our company was founded in 2005.", "Internet prices vary by region.", "The technician will also need access to your electrical outlets.", "We also sell mobile phones."], "C", "insertar oración", "Sigue con instrucciones para la cita."),
        q("e8-r-133", undefined, ["reschedule", "rescheduled", "rescheduling", "reschedules"], "A", "formas verbales", "Need to + forma base."),
        q("e8-r-134", undefined, ["serve", "serving", "served", "service"], "B", "formas verbales", "Look forward to + -ing: serving."),
      ]),
    textCompletion("e8-p6-2",
      psg("Notice",
        "Attention, Park Visitors:\n\nThe walking trail around Silver Lake will be closed from April 2 to April 20 {{1}} the bridge over Pine Creek is rebuilt. {{2}}\n\nDuring this time, visitors may use the Forest Loop trail, which is {{3}} marked with green signs. The visitor center, picnic areas, and boat rental will remain open as {{4}}.\n\nThank you for your understanding.\nCity Parks Department",
        ["Notice"]),
      [
        q("e8-r-135", undefined, ["during", "despite", "because of", "while"], "D", "conectores", "Seguido de oración completa → while (mientras)."),
        q("e8-r-136", undefined, ["The lake is popular with swimmers.", "Boats can be rented by the hour.", "The old bridge was found to be unsafe last month.", "Our parks have many trees."], "C", "insertar oración", "Explica por qué se reconstruye el puente."),
        q("e8-r-137", undefined, ["clear", "clearing", "clarity", "clearly"], "D", "tipos de palabra", "Modifica al participio marked → adverbio: clearly."),
        q("e8-r-138", undefined, ["usually", "usage", "usual", "use"], "C", "vocabulario", "As usual = como de costumbre."),
      ]),
    textCompletion("e8-p6-3",
      psg("Article",
        "FAIRPORT — Fairport's oldest bakery, Rossi & Sons, will celebrate its 100th anniversary next month. The bakery was opened in 1925 by Marco Rossi, who {{1}} from Italy with his family.\n\nToday, the business is run by Marco's great-granddaughter, Elena Rossi. {{2}} \"We still use my great-grandfather's bread recipe,\" she said. \"Our customers wouldn't let us change it.\"\n\nTo celebrate, the bakery will offer free bread to the first 100 customers on June 14. {{3}}, a photo exhibition showing the bakery's history will be on {{4}} in the shop throughout the month.",
        ["Rossi & Sons Turns 100"]),
      [
        q("e8-r-139", undefined, ["had moved", "moves", "will move", "is moving"], "A", "tiempos verbales", "Acción anterior a la apertura en 1925 → had moved."),
        q("e8-r-140", undefined, ["Bread is eaten all over the world.", "She took over the bakery from her father in 2010.", "Fairport has a large harbor.", "Italy is famous for its food."], "B", "insertar oración", "Sigue hablando de Elena y de cómo llegó a dirigir el negocio."),
        q("e8-r-141", undefined, ["In addition", "Instead", "Otherwise", "Even so"], "A", "conectores", "Agrega otra actividad → in addition."),
        q("e8-r-142", undefined, ["displayed", "displaying", "display", "displays"], "C", "vocabulario", "On display = en exhibición."),
      ]),
    textCompletion("e8-p6-4",
      psg("Memo",
        "To: Customer Service Team\nFrom: Laura Chen, Team Leader\n\nStarting next Monday, we will use a new system to track customer calls. Each call will be {{1}} a number, which you should give to the customer at the end of the call.\n\nThis will make it easier to follow up on complaints. {{2}} Training sessions will be held on Thursday and Friday. Please sign up for {{3}} session on the sheet outside my office.\n\nI'm confident the new system will help us serve our customers more {{4}}.",
        ["Memo"]),
      [
        q("e8-r-143", undefined, ["giving", "given", "give", "gives"], "B", "voz pasiva", "Will be + participio → given."),
        q("e8-r-144", undefined, ["Our office is open on Saturdays.", "Most calls last five minutes.", "The old phones will be recycled.", "Customers will no longer need to explain their problem twice."], "D", "insertar oración", "Explica el beneficio del seguimiento."),
        q("e8-r-145", undefined, ["both", "one", "all", "many"], "B", "cuantificadores", "Elegir una de las dos sesiones → one session."),
        q("e8-r-146", undefined, ["efficiently", "efficient", "efficiency", "efficiencies"], "A", "tipos de palabra", "Modifica al verbo serve → adverbio: more efficiently."),
      ]),

    reading("e8-p7-1", "Questions refer to the following sign.", [
      psg("Sign", "**Wet Paint**\nThe benches in this area were painted this morning. Please do not sit on them until tomorrow. — Riverside Park Maintenance"),
    ], [
      q("e8-r-147", "What is the purpose of the sign?", ["To announce some new benches", "To close a park for the day", "To ask for volunteer painters", "To warn visitors about fresh paint"], "D", "propósito", "Avisa que la pintura está fresca."),
      q("e8-r-148", "When can visitors use the benches again?", ["This afternoon", "Next week", "Tomorrow", "This evening"], "C", "detalle", "'Until tomorrow.'"),
    ]),
    reading("e8-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Tom Reyes (11:02 A.M.)**: Are you still at the supplier's warehouse?\n\n**Ada Lin (11:03 A.M.)**: Yes, just finishing up. Why?\n\n**Tom Reyes (11:04 A.M.)**: Could you check if they have the blue fabric in stock? The client changed her mind.\n\n**Ada Lin (11:06 A.M.)**: They do. How many meters?"),
    ], [
      q("e8-r-149", "Where is Ms. Lin?", ["At a supplier's warehouse", "At a client's office", "At a fabric store", "At home"], "A", "detalle", "Está en la bodega del proveedor."),
      q("e8-r-150", "At 11:06 A.M., what does Ms. Lin mean when she writes, \"They do\"?", ["The supplier changed its prices.", "The blue fabric is available.", "The client called the supplier.", "The order is complete."], "B", "intención", "Tienen la tela azul en existencia."),
    ]),
    reading("e8-p7-3", "Questions refer to the following ticket.", [
      psg("Ticket", "**Coastal Aquarium · General Admission**\nValid for one adult on the date of purchase only: August 12\nIncludes the 3 P.M. dolphin show. Keep this ticket to re-enter the aquarium on the same day."),
    ], [
      q("e8-r-151", "What is included with the ticket?", ["A meal", "Parking", "A show", "A guided tour"], "C", "detalle", "El espectáculo de delfines de las 3."),
      q("e8-r-152", "What is indicated about the ticket?", ["It is valid for two people.", "It can be used on any date.", "It includes a souvenir.", "It allows re-entry on the same day."], "D", "paráfrasis", "Sirve para volver a entrar el mismo día."),
    ]),
    reading("e8-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Mr. Abara,\n\nThank you for attending our job fair last week. We enjoyed speaking with you about opportunities at Linden Bank.\n\nWe currently have an opening for a customer service officer at our Westgate branch. Based on our conversation, we believe you would be a good fit. If you are interested, please complete the online application on our Web site by May 30.\n\nWe hope to hear from you soon.\n\nBest regards,\nTara Singh, Recruitment Team",
        ["To: Daniel Abara", "From: Tara Singh", "Subject: Job opportunity"]),
    ], [
      q("e8-r-153", "Where did Ms. Singh meet Mr. Abara?", ["At a job fair", "At a bank branch", "At a training session", "At a conference"], "A", "detalle", "En la feria de empleo."),
      q("e8-r-154", "What is Mr. Abara invited to do?", ["Open a bank account", "Attend an interview", "Visit the Westgate branch", "Apply for a position"], "D", "propósito", "Llenar la solicitud en línea."),
      q("e8-r-155", "What is the deadline?", ["Next week", "June 30", "May 30", "May 3"], "C", "detalle", "Antes del 30 de mayo."),
    ]),
    reading("e8-p7-5", "Questions refer to the following article.", [
      psg("Article", "Westbury's public library is now lending more than books. — [1] — Since last month, members have been able to borrow tools such as drills, ladders, and garden equipment. — [2] — The program was suggested by a group of residents who wanted to save money and reduce waste. — [3] — The library plans to add sewing machines and camping gear next year. — [4] —", ["Library Lends Tools"]),
    ], [
      q("e8-r-156", "What is the article about?", ["A hardware store", "A new library service", "A garden contest", "A camping trip"], "B", "idea principal", "La biblioteca presta herramientas."),
      q("e8-r-157", "Who suggested the program?", ["A group of residents", "The library director", "A hardware company", "The city council"], "A", "detalle", "Un grupo de residentes."),
      q("e8-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Items can be kept for up to one week.\"", POSITIONS, "B", "insertar oración", "Sigue a la lista de herramientas que se prestan: posición [2]."),
    ]),
    reading("e8-p7-6", "Questions refer to the following schedule.", [
      psg("Schedule", "**Greenfield Fitness · Saturday Classes**\n8:00 A.M. Yoga (Studio A) — instructor: Lena\n9:30 A.M. Cycling (Studio B) — instructor: Marco\n11:00 A.M. Strength Training (Studio A) — instructor: Lena\nAll classes last 50 minutes. Cycling requires a reservation."),
    ], [
      q("e8-r-159", "Which class requires a reservation?", ["Yoga", "Strength Training", "All of them", "Cycling"], "D", "detalle", "'Cycling requires a reservation.'"),
      q("e8-r-160", "What is indicated about Lena?", ["She teaches in Studio B.", "She teaches two classes.", "She teaches only on Sundays.", "She leads the cycling class."], "B", "inferencia", "Da Yoga y Strength Training."),
      q("e8-r-161", "How long is each class?", ["One hour", "90 minutes", "50 minutes", "30 minutes"], "C", "detalle", "Cada clase dura 50 minutos."),
    ]),
    reading("e8-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Fiona Park [2:00]**: The air conditioning in the server room stopped working.\n\n**Gary Holt [2:01]**: That's serious. The servers could overheat.\n\n**Fiona Park [2:02]**: I've called the repair company. They can't come until 5.\n\n**Iris Moon [2:03]**: There are two portable fans in the storage room. I'll bring them now.\n\n**Gary Holt [2:04]**: Good. I'll check the server temperatures every 30 minutes."),
    ], [
      q("e8-r-162", "What is the problem?", ["Air conditioning is broken.", "A server was stolen.", "The storage room is locked.", "A repair company is closed."], "A", "problema", "Se descompuso el aire acondicionado."),
      q("e8-r-163", "At 2:01, why does Mr. Holt write, \"That's serious\"?", ["The repair will be expensive.", "The office will close early.", "He is upset with Ms. Park.", "The servers might get too hot."], "D", "intención", "Los servidores podrían sobrecalentarse."),
      q("e8-r-164", "What will Ms. Moon do?", ["Call a repair company", "Turn off the servers", "Bring some fans", "Check the temperature"], "C", "detalle", "Llevará dos ventiladores."),
    ]),
    reading("e8-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Ms. Whitfield,\n\nThank you for your letter of March 3 regarding the delay in your furniture order. I am sorry that your dining table did not arrive on the promised date.\n\nOur supplier in Denmark experienced a shortage of oak wood, which affected several orders. I am pleased to tell you that your table has now been shipped and will be delivered on March 21.\n\nTo apologize for the inconvenience, we have refunded the $60 delivery fee to your credit card. We have also included four matching place mats with your order at no charge.\n\nSincerely,\nGeorge Fenton, Customer Relations"),
    ], [
      q("e8-r-165", "Why did Mr. Fenton write the letter?", ["To advertise new furniture", "To respond to a complaint", "To request a payment", "To confirm a new order"], "B", "propósito", "Responde a la carta sobre el retraso."),
      q("e8-r-166", "What caused the delay?", ["A shipping error", "Bad weather", "A shortage of materials", "A mistake in the order"], "C", "paráfrasis", "Escasez de madera de roble."),
      q("e8-r-167", "When will the table be delivered?", ["On March 21", "On March 3", "Next month", "Tomorrow"], "A", "detalle", "El 21 de marzo."),
      q("e8-r-168", "What has the company done for Ms. Whitfield?", ["Given her a new table", "Refunded a fee", "Lowered the price of the table", "Offered free assembly"], "B", "detalle", "Reembolsó los $60 de entrega."),
    ]),
    reading("e8-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**Harbor City Ferries — Tickets**\nSingle ride: $4 · Day pass: $10 · Monthly pass: $85\nChildren under 6 ride free. Seniors (65+) receive 50% off all tickets. Tickets can be bought at ferry terminals or through our app. Bicycles are allowed on all ferries except during rush hours (7–9 A.M. and 4–6 P.M.)."),
    ], [
      q("e8-r-169", "What is the Web page mainly about?", ["A new route to the harbor", "Bicycle rental prices", "Ferry departure times", "Ferry tickets and rules"], "D", "tema", "Boletos y reglas del ferry."),
      q("e8-r-170", "How much would a 70-year-old pay for a day pass?", ["$10", "$4", "$5", "$2"], "C", "inferencia", "50 % de descuento sobre $10."),
      q("e8-r-171", "Where can tickets be purchased?", ["At terminals or through an app", "Only on board the ferry", "At hotels near the harbor", "At local bicycle rental shops"], "A", "detalle", "En las terminales o en la app."),
      q("e8-r-172", "When are bicycles NOT allowed on ferries?", ["At 8 A.M.", "At 11 A.M.", "At 2 P.M.", "At 7 P.M."], "A", "inferencia", "Las 8 a. m. está dentro de la hora pico (7–9)."),
    ]),
    reading("e8-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: All Staff\nFrom: Facilities Manager\nSubject: Fire drill\n\nA fire drill will take place on Wednesday at 10:30 A.M. — [1] — When the alarm sounds, please leave the building by the nearest exit. — [2] — Do not use the elevators. — [3] — Gather in the parking lot across the street, where team leaders will check that everyone is present. — [4] —"),
    ], [
      q("e8-r-173", "What is the memo about?", ["A parking change", "A fire drill", "Elevator repairs", "A team meeting"], "B", "tema", "Un simulacro de incendio."),
      q("e8-r-174", "Where should staff go after leaving the building?", ["To the lobby", "To the nearest elevator", "To their team leader's office", "To the parking lot across the street"], "D", "detalle", "Al estacionamiento de enfrente."),
      q("e8-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The drill should last about fifteen minutes.\"", POSITIONS, "A", "insertar oración", "Sigue a la hora del simulacro: posición [1]."),
    ]),

    reading("e8-p7-11", "Questions refer to the following price list and e-mail.", [
      psg("Price list", "**Sparkle Window Cleaning — Home Services**\n| Service | Price\n| Windows (inside and outside), up to 10 | $90\n| Windows (inside and outside), 11–20 | $160\n| Gutter cleaning | $75\n| Pressure washing (driveway) | $120\n\nBook two or more services on the same day and save 10%."),
      psg("E-mail", "Hello,\n\nI'd like to book window cleaning for my house, which has 14 windows. While you're here, could you also clean the gutters? Saturday morning would be ideal.\n\nThank you,\nPaul Dunne",
        ["To: bookings@sparkleclean.com", "From: Paul Dunne"]),
    ], [
      q("e8-r-176", "How many windows does Mr. Dunne's house have?", ["10", "11", "14", "20"], "C", "detalle", "Catorce ventanas."),
      q("e8-r-177", "Which window service will Mr. Dunne most likely receive?", ["Up to 10 windows", "11–20 windows", "Inside only", "Outside only"], "B", "cruzar textos", "Catorce ventanas: el rango de 11 a 20."),
      q("e8-r-178", "What else does Mr. Dunne request?", ["Pressure washing", "Inside painting", "Gutter cleaning", "Garden work"], "C", "detalle", "Limpiar los canales del techo."),
      q("e8-r-179", "Why will Mr. Dunne most likely receive a discount?", ["He is a new customer.", "He is booking on a Saturday.", "He has fewer than 20 windows.", "He is booking two services on one day."], "D", "cruzar textos", "Dos servicios el mismo día: 10 % menos."),
      q("e8-r-180", "How much will Mr. Dunne most likely pay before the discount?", ["$90", "$160", "$165", "$235"], "D", "cruzar textos", "$160 + $75 = $235."),
    ]),
    reading("e8-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Hi Lucas,\n\nI'll be leading the new-hire orientation on Monday, but I just remembered I have a dentist appointment at 9 A.M. Could you cover the first hour? You'd just need to welcome everyone and hand out the ID badges. I'll be there by 10.\n\nThanks,\nPriya",
        ["To: Lucas Weber", "From: Priya Nair", "Date: Friday"]),
      psg("E-mail", "Hi Priya,\n\nNo problem. I'll take care of the welcome and badges. I can also show them the building since I'll have time before you arrive. Where are the badges?\n\nLucas",
        ["To: Priya Nair", "From: Lucas Weber", "Date: Friday"]),
    ], [
      q("e8-r-181", "Why did Ms. Nair write to Mr. Weber?", ["To invite him to a party", "To change an appointment", "To ask for his help", "To introduce a new hire"], "C", "propósito", "Le pide que cubra la primera hora."),
      q("e8-r-182", "Why will Ms. Nair be late on Monday?", ["She has a dental appointment.", "She is traveling.", "She has a meeting with clients.", "She is ill."], "A", "razón", "Tiene cita con el dentista."),
      q("e8-r-183", "What does Mr. Weber offer to do in addition?", ["Lead the whole orientation", "Print new badges", "Give a tour of the building", "Take new hires to lunch"], "C", "cruzar textos", "Mostrarles el edificio."),
      q("e8-r-184", "What does Mr. Weber ask about?", ["When the orientation ends", "How many new hires there are", "Where the dentist is", "Where the badges are"], "D", "detalle", "Dónde están los gafetes."),
      q("e8-r-185", "What time will Ms. Nair most likely arrive?", ["At 9 A.M.", "By 10 A.M.", "At noon", "After lunch"], "B", "detalle", "Llegará antes de las 10."),
    ]),
    reading("e8-p7-13", "Questions refer to the following advertisement, form, and e-mail.", [
      psg("Advertisement", "**Brookside Community Garden — Plots Available!**\nRent a garden plot for the season (April–October). Small plot (2 × 3 m): $40. Large plot (4 × 6 m): $70. Water and basic tools are provided. Members who volunteer for four hours during the season receive a $10 refund."),
      psg("Form", "**Plot Rental Form**\nName: Oscar Diaz\nPlot size: Large\nAmount paid: $70\nWould you like to volunteer? Yes\nComments: I'd like a plot near the water tap if possible."),
      psg("E-mail", "Dear Mr. Diaz,\n\nThank you for joining Brookside Community Garden. Your plot is number 14, which is right next to the main water tap. We'll contact you soon about volunteer dates. The garden opens on April 5.\n\nRegards,\nGarden Committee",
        ["To: Oscar Diaz", "From: Brookside Community Garden"]),
    ], [
      q("e8-r-186", "What is provided to garden members?", ["Water and tools", "Seeds and plants", "Free classes", "Parking"], "A", "detalle", "Agua y herramientas básicas."),
      q("e8-r-187", "What is suggested about Mr. Diaz?", ["He rented a small plot.", "He has rented a plot before.", "He may receive a $10 refund.", "He will not volunteer."], "C", "cruzar textos", "Quiere hacer voluntariado: si cumple 4 horas recibe $10."),
      q("e8-r-188", "How large is Mr. Diaz's plot?", ["4 × 6 m", "2 × 3 m", "3 × 4 m", "6 × 8 m"], "A", "cruzar textos", "Pidió una parcela grande."),
      q("e8-r-189", "How was Mr. Diaz's request handled?", ["It was denied.", "It is still being reviewed.", "It was forwarded to another garden.", "It was granted."], "D", "cruzar textos", "Su parcela está junto a la llave de agua."),
      q("e8-r-190", "When does the garden open?", ["April 5", "April 1", "October 1", "May 5"], "A", "detalle", "El correo dice que el huerto abre el 5 de abril."),
    ]),
    reading("e8-p7-14", "Questions refer to the following notice, e-mail, and invoice.", [
      psg("Notice", "**Metro Printing — Business Cards**\nStandard cards: $30 per 250. Premium cards (thicker paper): $45 per 250. Orders are ready in 3 business days. Rush service (next business day): add $15. Free design changes for orders placed online."),
      psg("E-mail", "Hi,\n\nI need 500 premium business cards for a trade show that starts this Thursday. Today is Tuesday. I've uploaded the design through your Web site. Please let me know the total.\n\nNoah Fischer",
        ["To: orders@metroprinting.com", "From: Noah Fischer"]),
      psg("Invoice", "**Metro Printing — Invoice**\nCustomer: Noah Fischer\n500 premium business cards: $90.00\nRush service: $15.00\nTotal: $105.00\nReady for pickup: Wednesday"),
    ], [
      q("e8-r-191", "Why does Mr. Fischer need business cards?", ["For a new job", "For a trade show", "For a wedding", "For a store opening"], "B", "propósito", "Para una feria comercial."),
      q("e8-r-192", "Why did Mr. Fischer pay for rush service?", ["The normal service would be too slow.", "He wanted thicker paper.", "He changed the design.", "He ordered more than 250 cards."], "A", "cruzar textos", "El servicio normal tarda 3 días hábiles y la feria empieza el jueves."),
      q("e8-r-193", "How did Mr. Fischer send his design?", ["By regular mail", "In person at the shop", "Over the phone", "Through a Web site"], "D", "detalle", "Lo subió al sitio web."),
      q("e8-r-194", "What is indicated about the invoice?", ["It includes a design fee.", "It includes a rush fee.", "It is for standard cards.", "It shows a discount."], "B", "cruzar textos", "Incluye $15 de servicio urgente."),
      q("e8-r-195", "When can Mr. Fischer pick up the cards?", ["Wednesday", "Tuesday", "Thursday", "Friday"], "A", "detalle", "Listas el miércoles."),
    ]),
    reading("e8-p7-15", "Questions refer to the following article, e-mail, and text message.", [
      psg("Article", "**Summer Concerts Return to Lakeside Park**\nThe free summer concert series returns to Lakeside Park every Friday in July. Concerts start at 7 P.M. Visitors are encouraged to bring blankets or chairs. In case of rain, concerts will move to the Lakeside Community Hall, which holds 300 people. Food trucks will be on site at every concert."),
      psg("E-mail", "Hi Jen,\n\nWant to go to the jazz concert at Lakeside Park on Friday, July 11? I'll bring chairs if you bring snacks. Let's meet at the park entrance at 6:30 so we can get a good spot.\n\nTina",
        ["To: Jen Morales", "From: Tina Brooks", "Date: July 8"]),
      psg("Text message", "**From Tina to Jen (July 11, 4:15 P.M.)**: It's raining hard, so tonight's concert is indoors. Seating is limited, so let's meet there at 6 instead."),
    ], [
      q("e8-r-196", "What is mentioned about the concerts?", ["They start at 6 P.M.", "They take place on Saturdays.", "They are free.", "They require tickets."], "C", "detalle", "El artículo habla de la serie de conciertos gratuitos (free)."),
      q("e8-r-197", "What does Ms. Brooks offer to bring?", ["Chairs", "Snacks", "Blankets", "Umbrellas"], "A", "detalle", "Llevará sillas."),
      q("e8-r-198", "Where will Ms. Brooks and Ms. Morales most likely meet?", ["At the entrance to the park", "Next to one of the food trucks", "At Ms. Brooks's apartment", "At the Lakeside Community Hall"], "D", "cruzar textos", "Por la lluvia, el concierto se mudó al salón comunitario."),
      q("e8-r-199", "Why does Ms. Brooks want to meet earlier?", ["The concert starts earlier.", "She needs to buy tickets.", "Seating is limited indoors.", "Traffic will be heavy."], "C", "cruzar textos", "El salón tiene cupo limitado (300 personas)."),
      q("e8-r-200", "What will Ms. Brooks most likely NOT need to bring?", ["An umbrella", "Chairs", "Her phone", "Money for food"], "B", "inferencia", "El concierto será bajo techo, en un salón."),
    ]),
  ],
};
