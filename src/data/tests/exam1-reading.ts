import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 1 · Reading. Material inédito. Distribución de ETS: Part 5 = 30, Part 6 = 16 (4 textos),
 * Part 7 = 54 (10 textos individuales con 29 preguntas + 2 dobles y 3 triples con 5 preguntas cada uno).
 */
export const exam1Reading: Test = {
  id: "exam1-reading",
  title: "Examen 1 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e1-p5", [
      q("e1-r-101", "Ms. Navarro ------- the quarterly report to the board last Friday.", ["presented", "presents", "has presented", "will present"], "A", "tiempos verbales", "'Last Friday' es un momento terminado → past simple."),
      q("e1-r-102", "All visitors must sign in at the front desk ------- entering the building.", ["before", "during", "until", "since"], "A", "preposiciones", "Antes de entrar: before + -ing."),
      q("e1-r-103", "The new software is ------- easier to use than the old system.", ["very", "more", "most", "much"], "D", "comparativos", "Para reforzar un comparativo se usa much: much easier."),
      q("e1-r-104", "Please submit your expense reports ------- the end of the month.", ["until", "on", "by", "in"], "C", "preposiciones", "Fecha límite: by (a más tardar). Until indica duración, no límite."),
      q("e1-r-105", "The marketing team worked ------- to finish the campaign on time.", ["tired", "tireless", "tiredness", "tirelessly"], "D", "tipos de palabra", "Modifica al verbo worked → adverbio."),
      q("e1-r-106", "Mr. Okafor will be out of the office, so please contact his ------- with any questions.", ["assist", "assistant", "assisted", "assistance"], "B", "tipos de palabra", "Después del posesivo 'his' va un sustantivo de persona: assistant."),
      q("e1-r-107", "The conference room ------- for the training session tomorrow morning.", ["reserved", "has been reserved", "is reserving", "has reserved"], "B", "voz pasiva", "La sala no reserva; alguien la reservó → pasiva: has been reserved."),
      q("e1-r-108", "------- the heavy rain, the outdoor concert was not canceled.", ["Although", "Because", "Despite", "However"], "C", "conectores", "Va con un sustantivo (the heavy rain) → despite."),
      q("e1-r-109", "Each of the applicants ------- interviewed by two managers.", ["are", "were", "have been", "was"], "D", "concordancia", "'Each' es singular → was."),
      q("e1-r-110", "The hotel offers ------- shuttle service to and from the airport.", ["complimenting", "compliment", "complimentary", "compliments"], "C", "tipos de palabra", "Antes del sustantivo 'shuttle service' → adjetivo: complimentary (gratis)."),
      q("e1-r-111", "We look forward to ------- you at our grand opening.", ["see", "seen", "seeing", "be seen"], "C", "gerundio e infinitivo", "'Look forward to' + -ing."),
      q("e1-r-112", "The shipment was delayed ------- a problem at the port.", ["because", "although", "due to", "so"], "C", "conectores", "Va un sustantivo (a problem) → due to."),
      q("e1-r-113", "Ms. Kwan is the employee ------- proposal won the innovation award.", ["who", "which", "whom", "whose"], "D", "pronombres relativos", "La propuesta de ella → whose."),
      q("e1-r-114", "The board will make a final ------- on the merger next week.", ["decide", "decisive", "decision", "decisively"], "C", "tipos de palabra", "Después de 'a final' va un sustantivo: decision."),
      q("e1-r-115", "If the weather ------- good, the team lunch will be held on the terrace.", ["will be", "was", "would be", "is"], "D", "condicionales", "Primer condicional: if + presente, will en la otra parte."),
      q("e1-r-116", "Customers can return any item ------- thirty days of purchase.", ["between", "among", "within", "along"], "C", "preposiciones", "Dentro de un plazo: within thirty days."),
      q("e1-r-117", "The CEO thanked the staff for ------- hard work during the busy season.", ["they", "their", "theirs", "them"], "B", "pronombres", "Antes del sustantivo 'hard work' → posesivo: their."),
      q("e1-r-118", "The new factory is expected to ------- production by 40 percent.", ["increase", "arise", "rise", "raise up"], "A", "vocabulario", "Increase + objeto (production). Rise y arise no llevan objeto; raise up no se usa con cifras."),
      q("e1-r-119", "Neither the manager ------- her assistant was available for comment.", ["or", "nor", "and", "but"], "B", "conectores", "Neither... nor."),
      q("e1-r-120", "Applications will not be considered ------- they include two references.", ["whether", "despite", "unless", "because"], "C", "conectores", "No se consideran a menos que incluyan referencias: unless."),
      q("e1-r-121", "The price of the tickets ------- dinner and a guided tour.", ["includes", "including", "are included", "include"], "A", "concordancia", "El sujeto es 'the price' (singular) → includes."),
      q("e1-r-122", "The technician arrived ------- after we reported the problem.", ["shortly", "short", "shorter", "shortage"], "A", "tipos de palabra", "'Shortly after' = poco después."),
      q("e1-r-123", "Our sales representatives are ------- trained to answer technical questions.", ["highly", "height", "high", "higher"], "A", "tipos de palabra", "Modifica al participio 'trained' → highly."),
      q("e1-r-124", "Please ------- the attached form and return it by Monday.", ["completion", "complete", "completely", "completing"], "B", "formas verbales", "Imperativo: please + forma base."),
      q("e1-r-125", "By the time the client arrived, the presentation ------- already started.", ["is", "has", "was", "had"], "D", "tiempos verbales", "Algo anterior a otro pasado → past perfect: had started."),
      q("e1-r-126", "The museum is closed to the public ------- renovations are completed.", ["during", "by", "until", "since"], "C", "conectores", "Con oración completa y límite final: until."),
      q("e1-r-127", "Ms. Diaz was promoted because of her ------- leadership during the merger.", ["except", "exception", "exceptional", "exceptionally"], "C", "tipos de palabra", "Antes del sustantivo 'leadership' → adjetivo."),
      q("e1-r-128", "The report must ------- by the finance department before it is published.", ["review", "reviewed", "reviewing", "be reviewed"], "D", "voz pasiva", "Modal + be + participio: must be reviewed."),
      q("e1-r-129", "We need to hire ------- staff for the holiday season.", ["addition", "additionally", "additional", "add"], "C", "tipos de palabra", "Antes del sustantivo 'staff' → adjetivo: additional."),
      q("e1-r-130", "Mr. Lee asked that the meeting ------- until next week.", ["postpones", "is postponed", "will postpone", "be postponed"], "D", "subjuntivo", "Después de ask that → forma base: be postponed."),
    ]),

    textCompletion("e1-p6-1",
      psg("E-mail",
        "Dear Ms. Patel,\n\nThank you for your interest in the Marketing Assistant position at Corwin Media. We were impressed by your application and would like to {{1}} you for an interview. The interview will take place on Tuesday, May 14, at 10:00 A.M. at our downtown office. {{2}}\n\nDuring the interview, you will meet with our marketing director and {{3}} members of her team. Please bring a copy of your portfolio. If this time is not {{4}}, please let me know and we will find another date.\n\nSincerely,\nTom Becker, Human Resources",
        ["To: Anita Patel", "From: Tom Becker", "Subject: Interview invitation"]),
      [
        q("e1-r-131", undefined, ["invitation", "inviting", "invite", "invited"], "C", "formas verbales", "Would like to + forma base: invite."),
        q("e1-r-132", undefined, ["The position was filled last week.", "It should last about one hour.", "Our office is closed on Tuesdays.", "Please send us your résumé."], "B", "insertar oración", "Tras dar fecha y hora, lo lógico es decir cuánto dura. Las otras contradicen el texto."),
        q("e1-r-133", undefined, ["any", "much", "several", "every"], "C", "cuantificadores", "Con sustantivo plural contable (members) → several."),
        q("e1-r-134", undefined, ["convenient", "conveniently", "convenience", "convene"], "A", "tipos de palabra", "Después de 'is not' → adjetivo: convenient."),
      ]),
    textCompletion("e1-p6-2",
      psg("Notice",
        "Starting June 1, the Westbrook Public Library will {{1}} its opening hours. The library will open at 8:00 A.M. on weekdays, one hour earlier than before. {{2}} This change was made after many visitors asked for more time to study before work.\n\nIn addition, the library has {{3}} a new self-checkout system. Visitors can now borrow books without waiting in line. Staff members will be available to help anyone who is {{4}} with the machines.",
        ["Westbrook Public Library"]),
      [
        q("e1-r-135", undefined, ["extending", "extension", "extensive", "extend"], "D", "formas verbales", "Will + forma base: extend."),
        q("e1-r-136", undefined, ["Closing time will remain 9:00 P.M.", "Library cards are free for children.", "Books must be returned on time.", "The library was built in 1965."], "A", "insertar oración", "Sigue hablando del horario: la hora de cierre no cambia."),
        q("e1-r-137", undefined, ["installed", "install", "installing", "installation"], "A", "tiempos verbales", "Present perfect: has + participio → installed."),
        q("e1-r-138", undefined, ["familiar", "familiarity", "unfamiliar", "familiarly"], "C", "vocabulario", "Ayudarán a quien no conozca las máquinas: unfamiliar."),
      ]),
    textCompletion("e1-p6-3",
      psg("Memo",
        "To all staff:\n\nAs part of our effort to reduce waste, the company will stop providing paper cups in the break rooms {{1}} next month. Each employee will receive a free reusable bottle with the company logo. {{2}}\n\nWe {{3}} that this small change will save more than 20,000 cups per year. Thank you for helping us make our office more {{4}}.\n\nFacilities Management",
        ["Memo"]),
      [
        q("e1-r-139", undefined, ["begin", "began", "beginning", "begun"], "C", "preposiciones", "Beginning next month = a partir del próximo mes; begin, began y begun no encajan antes de una fecha."),
        q("e1-r-140", undefined, ["Our coffee machine is broken.", "Paper is made from trees.", "Bottles can be picked up at the reception desk.", "The logo was designed in 2010."], "C", "insertar oración", "Explica dónde recoger la botella que se acaba de mencionar."),
        q("e1-r-141", undefined, ["estimating", "estimation", "estimates", "estimate"], "D", "formas verbales", "Sujeto We + verbo en presente: estimate. Estimates, con -s de tercera persona, no concuerda con We."),
        q("e1-r-142", undefined, ["environment", "environmentally friendly", "environmentally", "environmental"], "B", "vocabulario", "More + adjetivo: environmentally friendly (ecológico)."),
      ]),
    textCompletion("e1-p6-4",
      psg("Advertisement",
        "Are you planning a business event? Harborview Conference Center offers meeting rooms for groups of 10 to 500 people. All rooms {{1}} with projectors, microphones, and high-speed Internet. {{2}}\n\nOur catering team can prepare anything from a simple coffee break to a formal dinner. {{3}}, we can arrange hotel rooms for out-of-town guests at a special rate. Contact our events team today to {{4}} a free tour of our facilities.",
        ["Harborview Conference Center"]),
      [
        q("e1-r-143", undefined, ["equip", "are equipped", "have equipped", "equipping"], "B", "voz pasiva", "Las salas están equipadas → pasiva: are equipped."),
        q("e1-r-144", undefined, ["We were founded by a chef.", "Parking is not available.", "Technical staff are on site during every event.", "The center will close next year."], "C", "insertar oración", "Sigue hablando del equipo técnico de las salas."),
        q("e1-r-145", undefined, ["Otherwise", "However", "Instead", "In addition"], "D", "conectores", "Agrega otro servicio: in addition."),
        q("e1-r-146", undefined, ["scheduled", "schedule", "scheduling", "schedules"], "B", "formas verbales", "To + forma base: schedule."),
      ]),

    reading("e1-p7-1", "Questions refer to the following notice.", [
      psg("Notice", "**Elevator maintenance**\nThe east elevator will be out of service on Saturday, March 8, from 7 A.M. to 3 P.M. Please use the west elevator or the stairs. We apologize for any inconvenience.\n— Building Management"),
    ], [
      q("e1-r-147", "What is the purpose of the notice?", ["To inform people about temporary maintenance", "To close the building", "To announce a new elevator", "To ask people to use the stairs every day"], "A", "propósito", "Avisa que un elevador no funcionará unas horas."),
      q("e1-r-148", "What are people asked to do on March 8?", ["Work from home for the day", "Arrive after 3 P.M.", "Call building management before arriving", "Use another elevator or the stairs"], "D", "detalle", "'Please use the west elevator or the stairs.'"),
    ]),
    reading("e1-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Luis Ortega (2:14 P.M.)**: Are you still at the supplier's warehouse?\n\n**Kim Sato (2:15 P.M.)**: Yes, just finishing the inspection.\n\n**Luis Ortega (2:16 P.M.)**: Can you check if they have the blue fabric in stock? A client just asked.\n\n**Kim Sato (2:18 P.M.)**: They have about 200 meters. Want me to reserve it?\n\n**Luis Ortega (2:19 P.M.)**: Please do."),
    ], [
      q("e1-r-149", "Where is Ms. Sato?", ["At a client's office", "At a supplier's warehouse", "At her desk", "At a fabric store"], "B", "detalle", "'Are you still at the supplier's warehouse?' — 'Yes.'"),
      q("e1-r-150", "At 2:19 P.M., what does Mr. Ortega mean when he writes, \"Please do\"?", ["He wants Ms. Sato to finish the inspection.", "He wants Ms. Sato to reserve the fabric.", "He will call the client.", "He will visit the warehouse."], "B", "intención", "Responde a 'Want me to reserve it?'."),
    ]),
    reading("e1-p7-3", "Questions refer to the following advertisement.", [
      psg("Advertisement", "**Ace Cleaning Services**\nOffice cleaning in the evenings or on weekends, so your work is never interrupted. Weekly and monthly plans available. New customers receive their first cleaning at half price. Call 555-0138 for a free quote."),
    ], [
      q("e1-r-151", "What is indicated about Ace Cleaning Services?", ["It works outside regular office hours.", "It cleans homes only.", "It recently opened a new office.", "It charges customers by the hour."], "A", "paráfrasis", "En las noches o fines de semana = fuera del horario de oficina."),
      q("e1-r-152", "What is offered to new customers?", ["A free cleaning", "A free month on any monthly plan", "A discount on the first service", "Free cleaning products for the office"], "C", "paráfrasis", "'At half price' = con descuento."),
    ]),
    reading("e1-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Mr. Haddad,\n\nThank you for staying at the Linden Hotel. We hope you enjoyed your visit. We noticed that you left a black umbrella in Room 412. We will keep it at the front desk for 30 days.\n\nIf you would like us to mail it to you, please reply with your address. There is no charge for this service.\n\nBest regards,\nFront Desk, Linden Hotel",
        ["To: Omar Haddad", "From: Linden Hotel", "Subject: Item left in your room"]),
    ], [
      q("e1-r-153", "Why was the e-mail sent?", ["To confirm a reservation", "To report a found item", "To request a payment", "To ask for a review"], "B", "propósito", "Encontraron su paraguas."),
      q("e1-r-154", "How long will the hotel keep the umbrella?", ["Two weeks", "One week", "Thirty days", "Until Mr. Haddad returns"], "C", "detalle", "'We will keep it at the front desk for 30 days.'"),
      q("e1-r-155", "What is suggested about the mailing service?", ["It takes 30 days.", "It requires a form.", "It is only for guests in Room 412.", "It is free."], "D", "detalle", "'There is no charge for this service.'"),
    ]),
    reading("e1-p7-5", "Questions refer to the following form.", [
      psg("Form", "**Brightline Fitness · Membership Change Request**\nName: Sofia Reyes\nCurrent plan: Basic (gym access only)\nNew plan: Premium (gym, pool, and group classes)\nStart date: April 1\nPayment: Automatic monthly charge to card ending in 4471\nComments: I would also like to book a free session with a personal trainer, as advertised for Premium members."),
    ], [
      q("e1-r-156", "What does Ms. Reyes want to do?", ["Upgrade her plan", "Change her payment card", "Join a group class only", "Cancel her membership"], "A", "paráfrasis", "Pasa de Basic a Premium."),
      q("e1-r-157", "What will Ms. Reyes be able to use from April 1?", ["The pool", "A private locker", "Only the gym", "The café"], "A", "detalle", "Premium incluye la alberca."),
      q("e1-r-158", "What is suggested about Premium members?", ["They pay once a year.", "They can get a free trainer session.", "They must attend classes.", "They receive a discount card."], "B", "inferencia", "'A free session with a personal trainer, as advertised for Premium members.'"),
    ]),
    reading("e1-p7-6", "Questions refer to the following article.", [
      psg("Article", "SPRINGFIELD — Local software company Nimbus Labs has moved into a new headquarters on Elm Street. — [1] — The four-story building, a former shoe factory, was renovated over two years. — [2] — It includes a rooftop garden, a gym, and a large open workspace. — [3] — Nimbus Labs, which started with five employees in a garage, now employs more than 300 people. — [4] —", ["Nimbus Labs Opens New Headquarters"]),
    ], [
      q("e1-r-159", "What is the article mainly about?", ["The opening of a new shoe factory", "A company's move to a new building", "A software product", "Plans for a new city park"], "B", "idea principal", "Se mudó a una nueva sede."),
      q("e1-r-160", "What is indicated about the building?", ["It was built last year.", "It used to be a factory.", "It is shared with other companies.", "It has two floors."], "B", "detalle", "'A former shoe factory.'"),
      q("e1-r-161", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The company plans to hire 100 more people this year.\"", POSITIONS, "D", "insertar oración", "Va después de la cifra de empleados actuales: posición [4]."),
    ]),
    reading("e1-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Grace Kim [9:02]**: Has anyone heard from the caterer for Friday's launch event?\n\n**Ben Torres [9:04]**: They called yesterday. They can't provide vegetarian options anymore.\n\n**Grace Kim [9:05]**: That's a problem. About a third of the guests asked for vegetarian meals.\n\n**Ana Silva [9:07]**: I know a restaurant nearby that does great vegetarian platters. I can call them.\n\n**Grace Kim [9:08]**: Perfect. Ben, can you update the guest list with the meal choices?"),
    ], [
      q("e1-r-162", "What problem is being discussed?", ["A caterer cannot provide some food.", "A guest list was sent to the wrong person.", "The launch event was canceled by the client.", "A restaurant is closed."], "A", "problema", "El servicio ya no ofrece opciones vegetarianas."),
      q("e1-r-163", "At 9:05, what does Ms. Kim imply when she writes, \"That's a problem\"?", ["Many guests will need vegetarian meals.", "The event is too large.", "Ben made a mistake.", "The caterer is too expensive."], "A", "intención", "Un tercio de los invitados pidió comida vegetariana."),
      q("e1-r-164", "What will Ms. Silva most likely do?", ["Update a guest list", "Cancel the caterer", "Cook the food herself", "Contact a restaurant"], "D", "siguiente acción", "'I can call them.'"),
    ]),
    reading("e1-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Mr. Lindqvist,\n\nOn behalf of the Ridgeway Business Association, I am pleased to inform you that your company, Nordic Furniture, has been selected as this year's Small Business of the Year.\n\nThe award will be presented at our annual dinner on November 20 at the Grand Ridge Hotel. You and up to three guests are invited to attend free of charge. We would also be honored if you could give a short speech of about five minutes.\n\nPlease confirm your attendance by November 5.\n\nSincerely,\nHelen Brooks, President"),
    ], [
      q("e1-r-165", "Why did Ms. Brooks write the letter?", ["To request a donation", "To sell tickets", "To invite Mr. Lindqvist to join the association", "To announce an award"], "D", "propósito", "Su empresa ganó un premio."),
      q("e1-r-166", "How many people can Mr. Lindqvist bring to the dinner?", ["One", "Two", "Three", "Five"], "C", "detalle", "'Up to three guests.'"),
      q("e1-r-167", "What is Mr. Lindqvist asked to do?", ["Reserve a hotel room", "Pay for the dinner", "Design an award", "Prepare a short speech"], "D", "petición", "'A short speech of about five minutes.'"),
      q("e1-r-168", "By when must Mr. Lindqvist respond?", ["November 20", "November 5", "The end of the year", "Five days before the dinner"], "B", "detalle", "'Please confirm your attendance by November 5.'"),
    ]),
    reading("e1-p7-9", "Questions refer to the following product review.", [
      psg("Review", "★★★★☆ **A great desk chair, with one problem**\nI bought the ErgoMax chair for my home office three months ago. It is very comfortable, and the back support has really helped me during long workdays. Assembly took only about fifteen minutes.\n\nMy only complaint is the armrests. They cannot be adjusted, and they are a little too high for my desk. If you are shorter than average, you may want to try the chair in a store first. Still, for the price, I would recommend it.\n— Paolo M."),
    ], [
      q("e1-r-169", "What is the review mainly about?", ["A desk", "A furniture store", "A home office design", "An office chair"], "D", "idea principal", "Reseña de la silla ErgoMax."),
      q("e1-r-170", "What does Paolo say about the assembly?", ["It was difficult.", "It required tools he didn't have.", "It was quick.", "It was done by the store."], "C", "paráfrasis", "Unos quince minutos = rápido."),
      q("e1-r-171", "What is NOT mentioned as a positive feature?", ["Adjustable armrests", "Back support", "Ease of assembly", "Comfort during long workdays"], "A", "NOT question", "Elogia la comodidad, el soporte de la espalda y que se armó en unos quince minutos. Los descansabrazos no se pueden ajustar: es su única queja."),
      q("e1-r-172", "What does Paolo suggest some people do?", ["Test the chair before buying", "Buy two chairs", "Contact the manufacturer", "Use a different desk"], "A", "sugerencia", "'Try the chair in a store first.'"),
    ]),
    reading("e1-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: All employees\nFrom: IT Department\nSubject: Password update\n\nFor security reasons, all employees must change their computer passwords by Friday, October 10. New passwords must contain at least twelve characters, including one number and one symbol. If you need help, visit the IT help desk on the second floor between 9 A.M. and noon. Accounts that are not updated by the deadline will be temporarily locked."),
    ], [
      q("e1-r-173", "What are employees asked to do?", ["Buy new computers", "Update their software", "Attend a training", "Change their passwords"], "D", "detalle", "Cambiar sus contraseñas."),
      q("e1-r-174", "When can employees get help from the IT help desk?", ["All day", "After 5 P.M.", "In the mornings", "On Fridays only"], "C", "paráfrasis", "De 9 a mediodía = por la mañana."),
      q("e1-r-175", "What will happen to accounts that are not updated?", ["They will be locked for a time.", "They will be charged a fee.", "They will be moved to a new server.", "They will be deleted."], "A", "paráfrasis", "'Temporarily locked.'"),
    ]),

    reading("e1-p7-11", "Questions refer to the following advertisement and e-mail.", [
      psg("Advertisement", "**City Language Center — Business English Courses**\n| Course | Days | Time | Price\n| Presentations | Mon & Wed | 6–8 P.M. | $280\n| Business Writing | Tue & Thu | 6–8 P.M. | $250\n| Negotiation | Saturday | 9 A.M.–12 P.M. | $300\n\nAll courses last eight weeks and begin on September 15. Students who register before September 1 receive a 10 percent discount."),
      psg("E-mail", "Hello,\n\nI'd like to sign up for one of your business courses. I work late on Mondays and Wednesdays, and my weekends are usually busy with family. I would like to improve the reports and e-mails I write for my job. I am sending this on August 25.\n\nThank you,\nJulia Moreno",
        ["To: info@citylanguage.com", "From: Julia Moreno", "Date: August 25"]),
    ], [
      q("e1-r-176", "What is true about all the courses?", ["They are taught online.", "They cost the same.", "They are on weekends.", "They last eight weeks."], "D", "detalle", "'All courses last eight weeks.'"),
      q("e1-r-177", "Why can't Ms. Moreno take the Presentations course?", ["She works late on those days.", "There are no seats left in it.", "It costs more than she wants to pay.", "It starts too early."], "A", "cruzar textos", "Presentations es lunes y miércoles, cuando ella trabaja tarde."),
      q("e1-r-178", "Which course will Ms. Moreno most likely take?", ["Business Writing", "Presentations", "Negotiation", "None of them"], "A", "cruzar textos", "Quiere mejorar reportes y correos, y el martes/jueves le queda: Business Writing."),
      q("e1-r-179", "How much will Ms. Moreno most likely pay?", ["$225", "$250", "$270", "$280"], "A", "cruzar textos", "Escribe el 25 de agosto (antes del 1 de septiembre): 10 % de descuento sobre $250 = $225."),
      q("e1-r-180", "In the advertisement, the word \"begin\" is closest in meaning to", ["open", "found", "start", "create"], "C", "sinónimo", "'All courses last eight weeks and begin on September 15': aquí begin = empezar."),
    ]),
    reading("e1-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Hi Martin,\n\nOur team will be in Boston from June 3 to June 6 for the client workshops. Could you book a hotel near the Harbor Convention Center for six people? Our budget is $180 per person per night. Breakfast included would be ideal.\n\nThanks,\nRachel",
        ["To: Martin Cole", "From: Rachel Wu", "Subject: Boston trip", "Date: May 10"]),
      psg("E-mail", "Hi Rachel,\n\nI found two options. The Bayview Inn is a five-minute walk from the convention center and costs $165 per night, breakfast included. The Clarendon is right next door but costs $210 per night without breakfast. I've reserved six rooms at the Bayview Inn for three nights. Let me know if anyone needs to arrive a day early.\n\nMartin",
        ["To: Rachel Wu", "From: Martin Cole", "Subject: RE: Boston trip", "Date: May 11"]),
    ], [
      q("e1-r-181", "Why is Ms. Wu's team going to Boston?", ["To attend workshops with clients", "To open a new office in the city", "To interview candidates", "To inspect a hotel for a future event"], "A", "propósito", "'For the client workshops.'"),
      q("e1-r-182", "Why did Mr. Cole most likely choose the Bayview Inn?", ["It is closer to the convention center.", "It fits the budget and includes breakfast.", "It has more rooms.", "Ms. Wu stayed there before."], "B", "cruzar textos", "$165 (menos de $180) con desayuno; la otra cuesta $210 sin desayuno."),
      q("e1-r-183", "How many nights did Mr. Cole reserve?", ["Two", "Three", "Four", "Six"], "B", "detalle", "'For three nights.'"),
      q("e1-r-184", "What is indicated about the Clarendon?", ["It includes breakfast.", "It is fully booked.", "It is a five-minute walk away.", "It is next to the convention center."], "D", "detalle", "'Right next door' a la sede."),
      q("e1-r-185", "What does Mr. Cole ask Ms. Wu to tell him?", ["The budget for the hotel rooms", "If anyone wants to arrive earlier", "The names of the clients", "The flight numbers of the team"], "B", "detalle", "'Let me know if anyone needs to arrive a day early.'"),
    ]),
    reading("e1-p7-13", "Questions refer to the following schedule, e-mail, and text message.", [
      psg("Schedule", "**Riverside Ferry · Weekday Schedule**\n| Departs Riverside | Arrives Port Ellis\n| 7:15 A.M. | 7:55 A.M.\n| 8:00 A.M. | 8:40 A.M.\n| 8:45 A.M. | 9:25 A.M.\n| 9:30 A.M. | 10:10 A.M.\n\nThe 8:00 A.M. ferry does not run on Fridays."),
      psg("E-mail", "Hello Mr. Ito,\n\nThis is a reminder that your meeting with our legal team is on Friday, July 11, at 9:00 A.M. at our Port Ellis office. The office is a ten-minute walk from the ferry terminal.\n\nRegards,\nNadia Fox, Bellmont Law",
        ["To: Ken Ito", "From: Nadia Fox", "Date: July 7"]),
      psg("Text message", "**From Ken Ito to Sara (July 10, 6:40 P.M.)**: I'm taking the early ferry to Port Ellis tomorrow for the Bellmont meeting. Can you send me the contract draft tonight so I can read it on the boat?"),
    ], [
      q("e1-r-186", "What is the purpose of the e-mail?", ["To send a contract for Mr. Ito to sign", "To cancel a meeting with the legal team", "To sell ferry tickets", "To remind Mr. Ito of an appointment"], "D", "propósito", "'This is a reminder that your meeting...'."),
      q("e1-r-187", "Which ferry will Mr. Ito most likely take?", ["7:15 A.M.", "8:00 A.M.", "8:45 A.M.", "9:30 A.M."], "A", "cruzar textos", "La reunión es el viernes a las 9:00. El de 8:00 no sale los viernes y el de 8:45 llega tarde: toma el de 7:15."),
      q("e1-r-188", "What does Mr. Ito ask Sara to do?", ["Book a ferry ticket", "Call Ms. Fox", "Attend the meeting", "Send him a document"], "D", "detalle", "Enviarle el borrador del contrato."),
      q("e1-r-189", "What is suggested about Mr. Ito?", ["He plans to review a contract during his trip.", "He lives in Port Ellis.", "He works in the legal department of Bellmont Law.", "He will drive to Port Ellis instead of taking the ferry."], "A", "inferencia", "'So I can read it on the boat.'"),
      q("e1-r-190", "How long does the ferry trip take?", ["10 minutes", "30 minutes", "40 minutes", "1 hour"], "C", "tabla", "Cada viaje dura 40 minutos (7:15 → 7:55)."),
    ]),
    reading("e1-p7-14", "Questions refer to the following web page, form, and e-mail.", [
      psg("Web page", "**Greenway Office Supplies — Bulk Orders**\nOrders over $500 qualify for free standard delivery. Orders over $1,000 also receive a 5 percent discount. Standard delivery takes three business days. Express delivery (next business day) always costs $40."),
      psg("Form", "**Order #88213** · Customer: Tanaka Design Studio\nPrinter paper (50 boxes) — $450\nInk cartridges (20) — $380\nDesk organizers (10) — $120\nSubtotal: $950\nDelivery: Express"),
      psg("E-mail", "Hello,\n\nI just placed order #88213. I realized we also need 10 more boxes of printer paper, which would bring the subtotal to $1,040. Can I add them to the same order? We need everything by tomorrow because we're moving offices on Thursday.\n\nThanks,\nYuki Tanaka",
        ["To: orders@greenway.com", "From: Yuki Tanaka", "Subject: Order #88213"]),
    ], [
      q("e1-r-191", "What is true about order #88213 as originally placed?", ["It was paid in cash at the time of delivery.", "It qualified for a discount.", "It included a new printer.", "It qualified for free standard delivery."], "D", "cruzar textos", "$950 es más de $500 (envío estándar gratis) pero menos de $1,000 (sin descuento). El exprés que eligió se cobra siempre: $40."),
      q("e1-r-192", "Why did Ms. Tanaka choose express delivery?", ["It is free.", "Standard delivery is not available.", "The order is very large.", "She needs the items quickly."], "D", "inferencia", "'We need everything by tomorrow.'"),
      q("e1-r-193", "If more paper is added, what will Tanaka Design Studio receive?", ["A free printer", "Free express delivery", "A 5 percent discount", "A refund"], "C", "cruzar textos", "El subtotal pasaría a $1,040: más de $1,000 → 5 % de descuento."),
      q("e1-r-194", "What is Tanaka Design Studio planning to do?", ["Move to a new office", "Open a second store", "Hire new designers", "Cancel the order"], "A", "detalle", "'We're moving offices on Thursday.'"),
      q("e1-r-195", "In the e-mail, the word \"bring\" is closest in meaning to", ["carry", "deliver", "increase", "invite"], "C", "sinónimo", "'Bring the subtotal to $1,040' = aumentarlo hasta esa cifra."),
    ]),
    reading("e1-p7-15", "Questions refer to the following job posting, e-mail, and note.", [
      psg("Job posting", "**Assistant Store Manager — Pine Street Grocery**\nRequirements: at least two years of retail experience; availability on weekends; food-safety certificate (or willingness to obtain one within three months). Bilingual candidates (English and Spanish) are preferred. Send applications by April 30."),
      psg("E-mail", "Dear Hiring Manager,\n\nI'm applying for the Assistant Store Manager position. I have worked for three years as a shift supervisor at Valley Market, where I manage a team of eight. I am available every weekend. I do not yet have a food-safety certificate, but I have already registered for the course in May. I speak English and Spanish fluently.\n\nSincerely,\nCarlos Mendez",
        ["To: jobs@pinestreetgrocery.com", "From: Carlos Mendez", "Date: April 22"]),
      psg("Note", "Carlos Mendez — strong candidate. Meets all requirements. Interview scheduled for May 6. Ask about his availability to start before June 1, since Linda is leaving at the end of May.\n— R. Park"),
    ], [
      q("e1-r-196", "What is a requirement for the position?", ["Experience as a store owner", "A university degree", "Weekend availability", "A driver's license"], "C", "detalle", "'Availability on weekends.'"),
      q("e1-r-197", "How does Mr. Mendez meet the food-safety requirement?", ["He already has a certificate.", "He will take a course soon.", "It does not apply to him.", "He worked in a restaurant."], "B", "cruzar textos", "Se aceptan candidatos dispuestos a obtenerlo en tres meses; él toma el curso en mayo."),
      q("e1-r-198", "What is indicated about Mr. Mendez's application?", ["It was sent after the deadline.", "It was sent before the deadline.", "It did not include his experience.", "It was sent by mail."], "B", "cruzar textos", "La fecha límite es el 30 de abril; él escribió el 22."),
      q("e1-r-199", "What qualification does Mr. Mendez have that is preferred but not required?", ["Retail experience", "Weekend availability", "Speaking two languages", "A food-safety certificate"], "C", "cruzar textos", "El anuncio dice que se prefieren candidatos bilingües."),
      q("e1-r-200", "What is suggested about Linda?", ["She is Mr. Mendez's manager.", "She will leave her job soon.", "She will interview Mr. Mendez.", "She works at Valley Market."], "B", "inferencia", "'Linda is leaving at the end of May.'"),
    ]),
  ],
};
