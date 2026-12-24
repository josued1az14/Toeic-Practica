import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 6 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam6Reading: Test = {
  id: "exam6-reading",
  title: "Examen 6 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e6-p5", [
      q("e6-r-101", "Each of the new trainees ------- a laptop on the first day.", ["receive", "have received", "receiving", "receives"], "D", "concordancia", "Each of + plural toma verbo singular: receives."),
      q("e6-r-102", "The seminar will take place ------- the hotel's main ballroom.", ["on", "in", "to", "at"], "B", "preposiciones", "Dentro de un salón → in the ballroom."),
      q("e6-r-103", "The new manager made several ------- changes to the schedule.", ["minors", "minority", "minorly", "minor"], "D", "tipos de palabra", "Antes del sustantivo 'changes' → adjetivo: minor."),
      q("e6-r-104", "Applicants should submit their résumés ------- March 31.", ["until", "within", "since", "by"], "D", "preposiciones", "Fecha límite para entregar → by."),
      q("e6-r-105", "Ms. Tanaka has been working at the firm ------- 2018.", ["since", "for", "during", "from"], "A", "preposiciones", "Punto de inicio con present perfect → since."),
      q("e6-r-106", "The technician explained the problem very -------.", ["patiently", "patient", "patience", "patients"], "A", "tipos de palabra", "Modifica al verbo explained → adverbio: patiently."),
      q("e6-r-107", "------- the bad weather, the outdoor concert was a success.", ["Although", "Because", "Unless", "Despite"], "D", "conectores", "Seguido de un sustantivo y con contraste → despite."),
      q("e6-r-108", "Mr. Lee asked his assistant to ------- the meeting room for Friday.", ["reserved", "reserving", "reservation", "reserve"], "D", "formas verbales", "Ask someone to + forma base."),
      q("e6-r-109", "The updated menu will be ------- next week.", ["introduce", "introduced", "introducing", "introduction"], "B", "voz pasiva", "Will be + participio → introduced."),
      q("e6-r-110", "Our customer service team responds to e-mails ------- 24 hours.", ["between", "within", "among", "along"], "B", "preposiciones", "Dentro de un plazo → within."),
      q("e6-r-111", "This is the ------- sales result the company has ever had.", ["good", "best", "better", "well"], "B", "superlativos", "The + superlativo + ever: best."),
      q("e6-r-112", "The marketing team ------- on the new campaign since January.", ["has been working", "is worked", "will work", "works"], "A", "tiempos verbales", "Since January pide present perfect continuo."),
      q("e6-r-113", "Please keep your receipt as ------- of purchase.", ["prove", "proving", "proven", "proof"], "D", "tipos de palabra", "Después de 'as' → sustantivo: proof of purchase."),
      q("e6-r-114", "The bridge will remain closed ------- repairs are completed.", ["by", "during", "despite", "until"], "D", "conectores", "Seguido de oración y hasta que termine → until."),
      q("e6-r-115", "Visitors ------- park in the employee lot will be fined.", ["which", "who", "whom", "whose"], "B", "pronombres relativos", "Personas como sujeto de 'park' → who."),
      q("e6-r-116", "The company offers a ------- range of products for home offices.", ["width", "widely", "wide", "widen"], "C", "tipos de palabra", "Antes del sustantivo 'range' → adjetivo: wide."),
      q("e6-r-117", "If the shipment ------- late again, we will look for a new supplier.", ["arrives", "will arrive", "arrived", "arriving"], "A", "condicionales", "Primer condicional: if + presente simple."),
      q("e6-r-118", "The tour guides were extremely ------- throughout the trip.", ["help", "helpfully", "helped", "helpful"], "D", "tipos de palabra", "Después de 'extremely' y con were → adjetivo: helpful."),
      q("e6-r-119", "Ms. Rivera will lead the project, ------- Mr. Chen will manage the budget.", ["despite", "during", "while", "because of"], "C", "conectores", "Une dos oraciones con contraste o simultaneidad → while."),
      q("e6-r-120", "All employees must complete the ------- safety course.", ["required", "require", "requiring", "requirement"], "A", "tipos de palabra", "Curso obligatorio → adjetivo participio: required."),
      q("e6-r-121", "The director thanked the staff for ------- hard work.", ["they", "them", "their", "theirs"], "C", "pronombres", "Antes de un sustantivo → posesivo: their."),
      q("e6-r-122", "Sales of electric bicycles increased ------- 30 percent last year.", ["at", "by", "of", "with"], "B", "preposiciones", "Aumentar en una cantidad → increase by."),
      q("e6-r-123", "The interviews will be held on ------- Tuesday or Wednesday.", ["neither", "either", "both", "whether"], "B", "conectores", "Either … or = uno u otro; aquí, martes o miércoles."),
      q("e6-r-124", "The training manual has been ------- updated to reflect the new rules.", ["recent", "recently", "more recent", "recency"], "B", "tipos de palabra", "Modifica al participio updated → adverbio: recently."),
      q("e6-r-125", "Mr. Abbott is ------- to retire at the end of the year.", ["expecting", "expectation", "expects", "expected"], "D", "voz pasiva", "Be expected to = se espera que."),
      q("e6-r-126", "We need to hire ------- staff for the busy holiday season.", ["additionally", "addition", "additional", "add"], "C", "tipos de palabra", "Antes del sustantivo 'staff' → adjetivo: additional."),
      q("e6-r-127", "Customers can choose ------- three payment options.", ["into", "from", "over", "onto"], "B", "preposiciones", "Choose from = elegir entre."),
      q("e6-r-128", "Had the order arrived earlier, we ------- the deadline.", ["will meet", "met", "would meet", "would have met"], "D", "condicionales", "Tercer condicional con inversión: Had … , would have + participio."),
      q("e6-r-129", "The guide spoke ------- enough for everyone in the group to hear.", ["loudly", "loudness", "louder", "loud"], "A", "tipos de palabra", "Modifica a spoke y va antes de 'enough' → adverbio: loudly."),
      q("e6-r-130", "The board has decided to ------- the launch until the spring.", ["postponement", "postponing", "postponed", "postpone"], "D", "formas verbales", "Decide to + forma base."),
    ]),

    textCompletion("e6-p6-1",
      psg("E-mail",
        "Dear Mr. Fischer,\n\nThank you for staying at the Linden Hotel last week. We hope you enjoyed your visit.\n\nWe are writing because a gray scarf was found in your room after you {{1}} out. {{2}} If it belongs to you, we would be happy to mail it to your home address at no {{3}}.\n\nSimply reply to this e-mail with your address, and we will send it {{4}}.\n\nKind regards,\nGuest Services, Linden Hotel",
        ["To: Martin Fischer", "From: Linden Hotel", "Subject: Item left in your room"]),
      [
        q("e6-r-131", undefined, ["check", "checked", "checking", "will check"], "B", "tiempos verbales", "Hecho pasado → checked out."),
        q("e6-r-132", undefined, ["It is being kept safely at our front desk.", "Scarves are sold in our gift shop.", "Our hotel has two restaurants.", "Checkout time is noon."], "A", "insertar oración", "Dice dónde está la bufanda antes de ofrecer enviarla."),
        q("e6-r-133", undefined, ["charge", "charging", "charged", "chargeable"], "A", "tipos de palabra", "At no charge = sin costo."),
        q("e6-r-134", undefined, ["promptness", "prompt", "promptly", "prompted"], "C", "tipos de palabra", "Modifica al verbo send → adverbio: promptly."),
      ]),
    textCompletion("e6-p6-2",
      psg("Notice",
        "Notice to All Tenants\n\nThe water in the building will be turned off on Tuesday, May 6, from 9 A.M. to 1 P.M. {{1}} the plumbers replace the main water pipe. We recommend that you store some water {{2}} for drinking and cooking.\n\n{{3}} We understand this may be inconvenient, and we appreciate your patience.\n\nIf you have any {{4}}, please contact the building office.",
        ["Notice"]),
      [
        q("e6-r-135", undefined, ["during", "since", "while", "unless"], "C", "conectores", "Seguido de oración → while (mientras)."),
        q("e6-r-136", undefined, ["forward", "beforehand of", "in advance", "previous"], "C", "vocabulario", "In advance = con anticipación."),
        q("e6-r-137", undefined, ["The work is necessary to prevent future leaks.", "Rent increases will begin in June.", "The building has twelve floors.", "The gym will open next month."], "A", "insertar oración", "Explica por qué se hace el trabajo, antes de pedir paciencia."),
        q("e6-r-138", undefined, ["questions", "question", "questioned", "questioning"], "A", "tipos de palabra", "Any + sustantivo plural contable → questions."),
      ]),
    textCompletion("e6-p6-3",
      psg("Article",
        "PORT ELLIS — The Port Ellis Farmers' Market will move to a new location this summer. Starting June 1, the market will be held in Riverside Park {{1}} the parking lot of the old train station.\n\nThe new site offers more space and shade. {{2}} \"Our vendors have been asking for a larger area for years,\" said market manager Tom Avery.\n\nThe market will be open every Saturday from 8 A.M. to 1 P.M. Visitors are {{3}} to bring their own shopping bags. Parking will be available on nearby streets, but organizers {{4}} that visitors walk or ride bicycles if possible.",
        ["Farmers' Market Moving to Riverside Park"]),
      [
        q("e6-r-139", undefined, ["because of", "on behalf of", "in spite of", "instead of"], "D", "conectores", "Reemplaza un lugar por otro → instead of."),
        q("e6-r-140", undefined, ["The train station was built in 1920.", "Shade is important for people.", "It will also allow twenty more vendors to join.", "Prices of vegetables have risen."], "C", "insertar oración", "Sigue con ventajas del nuevo lugar, antes de la cita sobre espacio."),
        q("e6-r-141", undefined, ["encouragement", "encouraging", "encourage", "encouraged"], "D", "voz pasiva", "Are + participio → encouraged."),
        q("e6-r-142", undefined, ["recommendation", "recommending", "recommend", "recommended to"], "C", "formas verbales", "Sujeto plural + verbo en presente: organizers recommend."),
      ]),
    textCompletion("e6-p6-4",
      psg("Memo",
        "To: All Staff\nFrom: IT Department\n\nNext week, all employees will receive new laptops. Before your old laptop is collected, please save any important files {{1}} the shared drive. Files saved only on your desktop will be lost.\n\nThe new laptops will be {{2}} on Monday and Tuesday. {{3}} A member of the IT team will help you set up your e-mail and other programs.\n\nPlease contact us if you have any {{4}} about the process.",
        ["Memo"]),
      [
        q("e6-r-143", undefined, ["at", "to", "by", "from"], "B", "preposiciones", "Guardar en una ubicación de destino → save to the shared drive."),
        q("e6-r-144", undefined, ["distribute", "distributed", "distribution", "distributing"], "B", "voz pasiva", "Will be + participio → distributed."),
        q("e6-r-145", undefined, ["Our old laptops were bought in 2019.", "Each exchange should take about twenty minutes.", "The IT office is on the second floor.", "Please turn off the lights when you leave."], "B", "insertar oración", "Describe el proceso de entrega del equipo."),
        q("e6-r-146", undefined, ["concern", "concerned", "concerns", "concerning"], "C", "tipos de palabra", "Any + sustantivo plural → concerns."),
      ]),

    reading("e6-p7-1", "Questions refer to the following notice.", [
      psg("Notice", "**Staff Kitchen**\nThe refrigerator will be cleaned every Friday at 4 P.M. Any food left inside at that time will be thrown away. Please take your containers home before then. Thank you!"),
    ], [
      q("e6-r-147", "What will happen on Fridays?", ["Lunch will be provided.", "The kitchen will close early.", "The refrigerator will be cleaned.", "New containers will be delivered."], "C", "detalle", "Se limpiará el refrigerador."),
      q("e6-r-148", "What are employees asked to do?", ["Label their food with their names", "Remove their food before Friday afternoon", "Wash their own dishes every day", "Bring food for a party"], "B", "paráfrasis", "Llevarse sus recipientes antes de las 4 del viernes."),
    ]),
    reading("e6-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Rita Gomez (8:40 A.M.)**: My train is stopped outside the city. Can you start the client call without me?\n\n**Ben Ward (8:42 A.M.)**: Sure. Do you have the sales figures?\n\n**Rita Gomez (8:43 A.M.)**: They're in the shared folder under \"May.\"\n\n**Ben Ward (8:44 A.M.)**: Found them. See you when you get here."),
    ], [
      q("e6-r-149", "Why will Ms. Gomez be late?", ["She has another meeting.", "She is feeling ill.", "Her train is delayed.", "She missed her bus."], "C", "razón", "Su tren está detenido."),
      q("e6-r-150", "At 8:44 A.M., what does Mr. Ward mean when he writes, \"Found them\"?", ["He has located the sales figures.", "He has met the clients.", "He has found Ms. Gomez's train.", "He has finished the call."], "A", "intención", "Encontró las cifras en la carpeta compartida."),
    ]),
    reading("e6-p7-3", "Questions refer to the following coupon.", [
      psg("Coupon", "**Bright Smile Car Wash**\n$5 off any full-service wash\nValid Monday through Thursday until September 30. One coupon per car. Cannot be combined with other offers."),
    ], [
      q("e6-r-151", "What is offered?", ["A free oil change", "A free car inspection", "A discount on new tires", "A discount on a car wash"], "D", "tema", "$5 de descuento en un lavado completo."),
      q("e6-r-152", "When can the coupon NOT be used?", ["On a Wednesday", "On a Monday", "On a Saturday", "On a Thursday"], "C", "detalle", "Solo vale de lunes a jueves."),
    ]),
    reading("e6-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Ms. Laurent,\n\nThank you for registering for the Northern Business Summit on October 12–13. Your registration includes access to all sessions, lunch on both days, and the evening reception on October 12.\n\nPlease note that the venue has changed. The summit will now take place at the Grand Lakes Convention Center instead of the City Hotel. Parking is free for attendees.\n\nYour badge will be available at the registration desk.\n\nBest regards,\nSummit Organizing Committee",
        ["To: Claire Laurent", "From: Northern Business Summit", "Subject: Your registration"]),
    ], [
      q("e6-r-153", "What is NOT included in Ms. Laurent's registration?", ["Lunch", "Access to sessions", "An evening reception", "A hotel room"], "D", "NOT question", "No se menciona hospedaje."),
      q("e6-r-154", "What has changed?", ["The date of the summit", "The price of parking", "The registration process", "The location of the summit"], "D", "detalle", "Ahora será en el Grand Lakes Convention Center."),
      q("e6-r-155", "Where can Ms. Laurent get her badge?", ["At the City Hotel", "At the registration desk", "By mail", "At the evening reception"], "B", "detalle", "'At the registration desk.'"),
    ]),
    reading("e6-p7-5", "Questions refer to the following article.", [
      psg("Article", "Hillcrest's newest coffee shop, Bean There, opened last week on Elm Avenue. — [1] — The shop is run by sisters Ana and Lucia Moreno, who previously sold coffee from a small cart at the farmers' market. — [2] — The shop roasts its own beans and also sells homemade pastries. — [3] — On weekends, local musicians will perform in the evening. — [4] —", ["New Coffee Shop Opens"]),
    ], [
      q("e6-r-156", "What is the article mainly about?", ["A new business", "A music festival", "A farmers' market", "A baking contest"], "A", "idea principal", "La apertura de una cafetería."),
      q("e6-r-157", "What is indicated about the Moreno sisters?", ["They are professional musicians.", "They used to sell coffee at a market.", "They own several shops.", "They recently moved to Hillcrest."], "B", "detalle", "Vendían café en un carrito del mercado."),
      q("e6-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The cart became so popular that they decided to open a shop.\"", POSITIONS, "B", "insertar oración", "Sigue a la mención del carrito: posición [2]."),
    ]),
    reading("e6-p7-6", "Questions refer to the following invoice.", [
      psg("Invoice", "**Clearline Printing — Invoice #7782**\nCustomer: Oak Tree Dental\n500 business cards — $45.00\n200 appointment reminder cards — $30.00\nDesign fee — $25.00\nTotal: $100.00\nPayment due within 30 days. A 5% late fee will be added to unpaid invoices."),
    ], [
      q("e6-r-159", "What type of business is Oak Tree Dental's supplier?", ["A design school", "A printing company", "A medical supplier", "An office furniture store"], "B", "inferencia", "Clearline Printing."),
      q("e6-r-160", "How much did the design cost?", ["$25.00", "$30.00", "$45.00", "$100.00"], "A", "detalle", "Design fee — $25.00."),
      q("e6-r-161", "What will happen if the invoice is paid late?", ["The order will be canceled.", "The cards will be returned.", "A discount will be removed.", "An extra fee will be charged."], "D", "paráfrasis", "Se agrega un cargo del 5 %."),
    ]),
    reading("e6-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Hiro Sato [10:02]**: The client wants to see the new logo designs by tomorrow instead of Friday.\n\n**Amy Cole [10:04]**: I've finished two of the three.\n\n**Raj Mehta [10:05]**: I can help with the third one this afternoon.\n\n**Hiro Sato [10:06]**: Great. Let's review all three together at four.\n\n**Amy Cole [10:07]**: Works for me."),
    ], [
      q("e6-r-162", "What is the problem?", ["A deadline has been moved earlier.", "A client rejected a design.", "A designer is absent.", "A meeting was canceled."], "A", "problema", "El cliente las quiere mañana y no el viernes."),
      q("e6-r-163", "At 10:05, what does Mr. Mehta offer to do?", ["Help finish a design", "Lead the review meeting", "Call the client", "Prepare a budget"], "A", "detalle", "Ayudar con el tercer diseño."),
      q("e6-r-164", "At 10:07, what does Ms. Cole mean when she writes, \"Works for me\"?", ["She agrees to meet at four.", "She will work from home.", "She likes the third design.", "She will contact the client."], "A", "intención", "Acepta revisar los diseños a las cuatro."),
    ]),
    reading("e6-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Mr. Novak,\n\nThank you for your interest in volunteering with Cityside Food Bank. We have received your application, and we would be pleased to have you join our team.\n\nVolunteers usually work one shift per week, either sorting donated food in our warehouse or helping at our weekly distribution day on Saturdays. Based on your application, we have placed you in the warehouse on Wednesday evenings from 5 to 8 P.M.\n\nBefore your first shift, please attend a one-hour orientation on April 3 at 6 P.M. Comfortable clothes and closed-toe shoes are required.\n\nWe look forward to working with you.\n\nSincerely,\nLinda Park, Volunteer Coordinator"),
    ], [
      q("e6-r-165", "Why was the letter written?", ["To request a donation", "To announce a new warehouse", "To change a schedule", "To accept a volunteer"], "D", "propósito", "Lo aceptan como voluntario."),
      q("e6-r-166", "What will Mr. Novak most likely do on Wednesday evenings?", ["Sort food donations", "Hand out food to visitors", "Train new volunteers", "Drive a delivery truck"], "A", "inferencia", "Lo asignaron a la bodega, donde se clasifica comida."),
      q("e6-r-167", "What must Mr. Novak do before his first shift?", ["Make a donation", "Buy a uniform", "Attend an orientation", "Complete an online course"], "C", "detalle", "Asistir a una orientación de una hora."),
      q("e6-r-168", "What are volunteers required to wear?", ["Gloves", "A company shirt", "A name badge", "Closed-toe shoes"], "D", "detalle", "Ropa cómoda y zapatos cerrados."),
    ]),
    reading("e6-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**Sunrise Fitness — Membership Options**\n**Basic ($25/month):** gym access from 6 A.M. to 10 P.M.\n**Plus ($40/month):** gym access 24 hours a day and all group classes.\n**Family ($65/month):** Plus benefits for up to four people living at the same address.\nAll new members receive one free session with a personal trainer. Memberships can be canceled at any time with 30 days' notice."),
    ], [
      q("e6-r-169", "What is the purpose of the Web page?", ["To advertise a new trainer", "To describe membership plans", "To report a price increase", "To announce a class schedule"], "B", "propósito", "Describe las opciones de membresía."),
      q("e6-r-170", "What do Plus members get that Basic members do not?", ["Towel service", "Free parking", "A free trainer session", "Group classes"], "D", "detalle", "Clases grupales y acceso 24 horas."),
      q("e6-r-171", "What is required to use a Family membership?", ["Living at the same address", "Paying for a full year", "Having children under twelve", "Attending a group class"], "A", "detalle", "Hasta cuatro personas en el mismo domicilio."),
      q("e6-r-172", "What is indicated about canceling a membership?", ["It is not allowed in the first year.", "A fee must be paid.", "Advance notice is required.", "It must be done in person."], "C", "paráfrasis", "Con 30 días de aviso."),
    ]),
    reading("e6-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: All Store Managers\nFrom: Regional Office\nSubject: Holiday hours\n\nDuring the two weeks before the holidays, all stores will stay open until 10 P.M. instead of 8 P.M. — [1] — Managers should adjust staff schedules to cover the extra hours. — [2] — Employees who work after 8 P.M. will receive an extra $3 per hour. — [3] — Please send your updated schedules to the regional office by November 25. — [4] —"),
    ], [
      q("e6-r-173", "What is the main purpose of the memo?", ["To introduce a new manager", "To announce a holiday sale", "To close some stores", "To announce longer store hours"], "D", "propósito", "Las tiendas abrirán hasta las 10 p. m."),
      q("e6-r-174", "What will employees who work late receive?", ["An extra day off", "A free meal", "Additional pay", "A holiday gift"], "C", "paráfrasis", "$3 extra por hora."),
      q("e6-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"You may also hire temporary workers if necessary.\"", POSITIONS, "B", "insertar oración", "Sigue a la indicación de ajustar horarios del personal: posición [2]."),
    ]),

    reading("e6-p7-11", "Questions refer to the following advertisement and e-mail.", [
      psg("Advertisement", "**Lakeside Conference Rooms — Rental Rates**\n| Room | Capacity | Half day | Full day\n| Birch | 10 | $150 | $250\n| Cedar | 25 | $250 | $400\n| Maple | 60 | $400 | $700\n\nAll rentals include Wi-Fi and a projector. Coffee service: $5 per person."),
      psg("E-mail", "Hello,\n\nI'd like to rent a room for a full-day workshop on June 18 for 20 participants. We'll also need coffee for everyone. Could you confirm availability?\n\nThank you,\nPeter Lund, Office Manager",
        ["To: bookings@lakesiderooms.com", "From: Peter Lund"]),
    ], [
      q("e6-r-176", "Which room will Mr. Lund most likely rent?", ["Cedar", "Maple", "Birch", "None of them"], "A", "cruzar textos", "Necesita lugar para 20: Cedar (25)."),
      q("e6-r-177", "How much will Mr. Lund pay for the room?", ["$400", "$250", "$150", "$700"], "A", "cruzar textos", "Cedar, día completo: $400."),
      q("e6-r-178", "How much will the coffee service cost?", ["$100", "$50", "$125", "$5"], "A", "cruzar textos", "$5 × 20 participantes = $100."),
      q("e6-r-179", "What is included in every rental?", ["A lunch buffet", "Free parking", "Printing services", "A projector"], "D", "detalle", "Wi-Fi y proyector."),
      q("e6-r-180", "What does Mr. Lund ask the company to do?", ["Send an updated price list", "Confirm that a room is available", "Arrange lunch for the group", "Provide a workshop speaker"], "B", "detalle", "'Could you confirm availability?'"),
    ]),
    reading("e6-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Dear Customer Service,\n\nI ordered a blue office chair (order #5521) on March 2, but I received a black one. I'd like to exchange it for the color I ordered. The black chair is still in its box.\n\nRegards,\nSamira Haddad",
        ["To: support@homeworkfurniture.com", "From: Samira Haddad", "Date: March 9"]),
      psg("E-mail", "Dear Ms. Haddad,\n\nWe apologize for the mistake. Unfortunately, the blue chair is out of stock until April 1. We can send you one as soon as it arrives, or we can give you a full refund. Either way, our driver will pick up the black chair from your home at no cost. As an apology, we've also added a $20 gift card to your account.\n\nSincerely,\nHomework Furniture",
        ["To: Samira Haddad", "From: Homework Furniture", "Date: March 10"]),
    ], [
      q("e6-r-181", "Why did Ms. Haddad write to the company?", ["Her order was late.", "Her chair was damaged.", "She received the wrong item.", "She was charged twice."], "C", "propósito", "Recibió una silla negra en vez de azul."),
      q("e6-r-182", "What is suggested about the blue chair?", ["It is not available until April.", "It has been discontinued.", "It costs more than the black one.", "It will arrive on March 10."], "A", "cruzar textos", "Está agotada hasta el 1 de abril."),
      q("e6-r-183", "What will the company do in any case?", ["Send a blue chair immediately", "Change the delivery address", "Repair the chair", "Pick up the black chair"], "D", "detalle", "El chofer recogerá la silla negra sin costo."),
      q("e6-r-184", "What has the company given Ms. Haddad?", ["A free desk", "A discount code", "A gift card", "A second chair"], "C", "detalle", "Una tarjeta de regalo de $20."),
      q("e6-r-185", "When did Ms. Haddad place her order?", ["On March 2", "On March 9", "On March 10", "On April 1"], "A", "detalle", "El primer correo dice que hizo el pedido el 2 de marzo."),
    ]),
    reading("e6-p7-13", "Questions refer to the following schedule, e-mail, and form.", [
      psg("Schedule", "**Greenfield Community College · Evening Courses (Fall)**\n| Course | Day | Time | Fee\n| Business Writing | Monday | 6–8 P.M. | $180\n| Basic Accounting | Tuesday | 6–9 P.M. | $220\n| Spanish for Beginners | Wednesday | 7–9 P.M. | $160\n| Digital Marketing | Thursday | 6–8 P.M. | $200\nCourses begin the week of September 8. Register online or at the front office."),
      psg("E-mail", "Hi Jonah,\n\nI'd love to take a course this fall to help with my new job in sales. I work late on Mondays and Wednesdays, so those days are out. I'd like to learn how to promote products online.\n\nCould you help me register? You know the front office staff.\n\nThanks,\nEmma",
        ["To: Jonah Reyes", "From: Emma Burke"]),
      psg("Form", "**Registration Form**\nName: Emma Burke\nCourse: Digital Marketing\nPayment: $200 (paid by credit card)\nDate: August 20\nNote: Student requested a reminder by text message one day before the first class."),
    ], [
      q("e6-r-186", "Why does Ms. Burke want to take a course?", ["To change careers", "To learn a language", "To start a business", "To help her in a new job"], "D", "propósito", "Para su nuevo trabajo en ventas."),
      q("e6-r-187", "Which course could Ms. Burke NOT take because of her schedule?", ["Business Writing", "Basic Accounting", "Digital Marketing", "None of them"], "A", "cruzar textos", "Business Writing es en lunes y ella trabaja tarde ese día."),
      q("e6-r-188", "On what day will Ms. Burke attend class?", ["Tuesday", "Thursday", "Wednesday", "Monday"], "B", "cruzar textos", "Digital Marketing es los jueves."),
      q("e6-r-189", "What is indicated about the payment?", ["It was made in cash.", "It was made by credit card.", "It included a discount.", "It has not been made yet."], "B", "detalle", "Pagado con tarjeta de crédito."),
      q("e6-r-190", "What did Ms. Burke request?", ["A refund", "A printed textbook", "A text reminder", "A different classroom"], "C", "detalle", "Un recordatorio por mensaje un día antes."),
    ]),
    reading("e6-p7-14", "Questions refer to the following article, e-mail, and review.", [
      psg("Article", "**Harbor Street Café Reopens**\nAfter three months of renovation, Harbor Street Café reopened on May 5 with a larger dining room and a new outdoor terrace. Owner Felix Brandt has also hired chef Nina Okafor, who previously worked at a well-known restaurant in Lisbon. The new menu focuses on seafood. To celebrate the reopening, the café is offering 15 percent off all meals until May 31."),
      psg("E-mail", "Hi Rosa,\n\nShall we try the newly reopened Harbor Street Café for your birthday dinner on May 28? I heard the new chef is excellent, and I'd love to sit on the terrace.\n\nLet me know!\nDavid",
        ["To: Rosa Klein", "From: David Moss", "Date: May 20"]),
      psg("Review", "★★★★★ Rosa K. — May 29\nWe celebrated my birthday here last night. The grilled fish was the best I've ever had, and the staff surprised me with a small cake. We sat outside and enjoyed the view of the boats. The only problem was that it was quite noisy because of a large group nearby. Still, I'll definitely return."),
    ], [
      q("e6-r-191", "What is mentioned about Ms. Okafor?", ["She worked in another country.", "She owns the café.", "She designed the terrace.", "She writes restaurant reviews."], "A", "detalle", "Trabajó en un restaurante de Lisboa."),
      q("e6-r-192", "What is suggested about Ms. Klein's dinner?", ["It was on May 29.", "It was paid for by the café.", "It was canceled.", "It was discounted."], "D", "cruzar textos", "Cenó el 28; el descuento del 15 % era hasta el 31."),
      q("e6-r-193", "Where did Ms. Klein and Mr. Moss most likely sit?", ["In the main dining room", "On the terrace", "At the bar", "In a private room"], "B", "cruzar textos", "Se sentaron afuera, con vista a los botes."),
      q("e6-r-194", "What did Ms. Klein complain about?", ["The prices", "The service", "The noise", "The food"], "C", "detalle", "Había ruido por un grupo grande."),
      q("e6-r-195", "What did the staff do for Ms. Klein?", ["Gave her a free meal", "Moved her table", "Gave her a cake", "Introduced her to the chef"], "C", "detalle", "La sorprendieron con un pastel."),
    ]),
    reading("e6-p7-15", "Questions refer to the following notice, e-mail, and text message.", [
      psg("Notice", "**Riverside Apartments — Parking Lot Repaving**\nThe parking lot will be repaved in two sections. Section A (spaces 1–40) will be closed on June 10 and 11. Section B (spaces 41–80) will be closed on June 12 and 13. During these days, residents may park on Lake Street at no charge. Any vehicles left in a closed section will be towed."),
      psg("E-mail", "Dear Management,\n\nMy assigned parking space is number 52. I will be away on a business trip from June 9 to June 15 and plan to leave my car in my space. Will this be a problem?\n\nThank you,\nOliver Grant, Apartment 3B",
        ["To: management@riversideapts.com", "From: Oliver Grant", "Date: June 2"]),
      psg("Text message", "**From Riverside Management to Oliver Grant (June 3)**: Hi Mr. Grant, if you leave us your car key at the office, our staff will move your car to Lake Street before the work begins and return it afterward."),
    ], [
      q("e6-r-196", "What is the notice about?", ["A new parking fee", "A change in parking spaces", "Street cleaning", "Repair work on a parking lot"], "D", "tema", "La repavimentación del estacionamiento."),
      q("e6-r-197", "When will Mr. Grant's parking space be closed?", ["June 12 and 13", "June 10 and 11", "June 9 to 15", "June 2 and 3"], "A", "cruzar textos", "El espacio 52 está en la sección B: 12 y 13 de junio."),
      q("e6-r-198", "Why is Mr. Grant concerned?", ["He will be away when the work takes place.", "He has to pay to park on the street.", "He does not have an assigned space.", "His car needs repairs."], "A", "cruzar textos", "Estará de viaje del 9 al 15 de junio."),
      q("e6-r-199", "What is Mr. Grant asked to do?", ["Change his travel plans", "Park on Lake Street himself", "Leave his car key at the office", "Pay a towing fee"], "C", "detalle", "Dejar la llave en la oficina."),
      q("e6-r-200", "What will most likely happen to Mr. Grant's car?", ["It will be towed.", "It will stay in space 52.", "It will be washed.", "It will be moved by staff."], "D", "inferencia", "El personal la moverá a Lake Street y la regresará."),
    ]),
  ],
};
