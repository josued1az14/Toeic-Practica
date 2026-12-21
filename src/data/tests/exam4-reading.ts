import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 4 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam4Reading: Test = {
  id: "exam4-reading",
  title: "Examen 4 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e4-p5", [
      q("e4-r-101", "Mr. Haddad ------- the Lisbon office since it opened in 2019.", ["manages", "managed", "has managed", "will manage"], "C", "tiempos verbales", "'Since' + punto de inicio pide present perfect: has managed."),
      q("e4-r-102", "The leadership program is available to all staff, ------- of their job title.", ["despite", "although", "however", "regardless"], "D", "conectores", "Regardless of = sin importar."),
      q("e4-r-103", "Ms. Petrov gave a very ------- speech at the awards ceremony.", ["move", "moving", "moved", "movement"], "B", "tipos de palabra", "Antes del sustantivo 'speech' → adjetivo: moving (conmovedor)."),
      q("e4-r-104", "The package should arrive ------- three and five business days.", ["between", "among", "from", "within"], "A", "preposiciones", "Between three and five = entre tres y cinco."),
      q("e4-r-105", "Please ------- all personal items from your desk before the move.", ["removal", "remove", "removing", "removed"], "B", "formas verbales", "Imperativo: please + forma base."),
      q("e4-r-106", "The company's annual ------- will be published on its Web site next week.", ["report", "reported", "reporting", "reportedly"], "A", "tipos de palabra", "Después del adjetivo 'annual' va un sustantivo: report."),
      q("e4-r-107", "The new machines are ------- quieter than the old ones.", ["many", "very", "most", "much"], "D", "comparativos", "Para reforzar un comparativo: much quieter."),
      q("e4-r-108", "Every visitor ------- show a photo ID at the entrance.", ["have to", "are required", "must", "need"], "C", "verbos modales", "Every visitor es singular: must + forma base. 'Have to' y 'need' necesitarían -s."),
      q("e4-r-109", "Our customer service team responds to e-mails ------- one business day.", ["within", "during", "while", "along"], "A", "preposiciones", "Dentro de un plazo → within."),
      q("e4-r-110", "The new CEO is known for her ------- approach to problem solving.", ["create", "creatively", "creation", "creative"], "D", "tipos de palabra", "Antes del sustantivo 'approach' → adjetivo: creative."),
      q("e4-r-111", "The applications ------- by a committee of three managers.", ["review", "will review", "will be reviewed", "are reviewing"], "C", "voz pasiva", "Las solicitudes serán revisadas → pasiva futura."),
      q("e4-r-112", "------- the store opens at nine, staff must arrive by eight thirty.", ["Despite", "Since", "Unless", "Whereas"], "B", "conectores", "Since = ya que (causa)."),
      q("e4-r-113", "Mr. Choi suggested ------- the launch until the testing is complete.", ["delaying", "delay", "to delay", "delayed"], "A", "gerundio e infinitivo", "Suggest + -ing → delaying."),
      q("e4-r-114", "The marketing team worked ------- through the weekend to finish the campaign.", ["steady", "steadiness", "steadily", "steadied"], "C", "tipos de palabra", "Modifica al verbo worked → adverbio: steadily."),
      q("e4-r-115", "Each department is responsible for managing ------- own budget.", ["it", "it's", "their", "its"], "D", "pronombres", "Each department (singular) → posesivo its. It's = it is."),
      q("e4-r-116", "If you ------- any questions, please contact the front desk.", ["had", "have", "will have", "would have"], "B", "condicionales", "Condicional con instrucción: if + presente, imperativo."),
      q("e4-r-117", "The hotel is ------- located near the airport and the convention center.", ["conveniently", "convenient", "convenience", "convene"], "A", "tipos de palabra", "Modifica al participio located → adverbio: conveniently."),
      q("e4-r-118", "Ms. Silva was promoted ------- her excellent sales record.", ["because", "so that", "because of", "even if"], "C", "conectores", "Seguido de sustantivo (her excellent sales record) → because of."),
      q("e4-r-119", "The new employee handbook will be ------- to all staff next week.", ["distribute", "distributing", "distribution", "distributed"], "D", "voz pasiva", "Will be + participio → distributed."),
      q("e4-r-120", "This is the most ------- quarter in the company's history.", ["success", "successful", "successfully", "succeed"], "B", "tipos de palabra", "The most + adjetivo + sustantivo → successful."),
      q("e4-r-121", "The meeting was postponed ------- several board members were traveling.", ["because", "due to", "despite", "in spite of"], "A", "conectores", "Seguido de oración completa → because."),
      q("e4-r-122", "Ms. Tanaka has ------- finished the quarterly report.", ["yet", "still", "already", "ever"], "C", "adverbios", "Has already finished = ya terminó. 'Yet' va al final en preguntas o negativas."),
      q("e4-r-123", "Customers who order online can choose ------- home delivery and store pickup.", ["either", "between", "both", "neither"], "B", "conectores", "Choose between A and B."),
      q("e4-r-124", "The training materials are ------- in both English and Spanish.", ["avail", "availability", "availably", "available"], "D", "tipos de palabra", "Después de 'are' → adjetivo: available."),
      q("e4-r-125", "The board will vote on the merger ------- its next meeting.", ["in", "at", "on", "by"], "B", "preposiciones", "En una reunión (evento) → at its next meeting."),
      q("e4-r-126", "Mr. Lund, ------- presentation impressed the clients, will lead the new project.", ["who", "whom", "which", "whose"], "D", "pronombres relativos", "La presentación de él → whose."),
      q("e4-r-127", "The project was completed ------- under budget.", ["slight", "slighter", "slightly", "slightness"], "C", "tipos de palabra", "Modifica a 'under budget' → adverbio: slightly."),
      q("e4-r-128", "Not until the contract was signed ------- the work begin.", ["did", "does", "was", "has"], "A", "inversión", "Not until + oración → inversión: did the work begin."),
      q("e4-r-129", "Staff members are encouraged ------- ideas for improving efficiency.", ["submit", "submitting", "submission", "to submit"], "D", "gerundio e infinitivo", "Be encouraged to + forma base."),
      q("e4-r-130", "The CEO insisted that every manager ------- the training.", ["attends", "attended", "attend", "will attend"], "C", "subjuntivo", "Insist that + forma base (subjuntivo): attend."),
    ]),

    textCompletion("e4-p6-1",
      psg("E-mail",
        "Dear Ms. Romero,\n\nThank you for attending the open house at Maple Ridge Apartments last Saturday. We hope you enjoyed seeing our {{1}} renovated units.\n\nAs we discussed, the two-bedroom apartment on the third floor is still available. The rent is $1,450 per month and includes water and trash collection. {{2}}\n\nIf you would like to apply, please complete the attached form and return it {{3}} Friday. We will contact your references and let you know our decision within five days. We look forward to {{4}} from you.\n\nBest regards,\nOwen Pike, Leasing Office",
        ["To: Carla Romero", "From: Maple Ridge Apartments", "Subject: Your visit"]),
      [
        q("e4-r-131", undefined, ["recently", "recent", "recentness", "more recent"], "A", "tipos de palabra", "Modifica al participio renovated → adverbio: recently."),
        q("e4-r-132", undefined, ["The building was designed by a famous architect.", "Electricity and Internet are paid separately.", "Our office is closed on Sundays.", "Pets are welcome in the park nearby."], "B", "insertar oración", "Completa la información sobre lo que incluye la renta."),
        q("e4-r-133", undefined, ["until", "since", "within", "by"], "D", "preposiciones", "Fecha límite → by Friday."),
        q("e4-r-134", undefined, ["hearing", "hear", "heard", "hears"], "A", "gerundio e infinitivo", "Look forward to + -ing → hearing."),
      ]),
    textCompletion("e4-p6-2",
      psg("Article",
        "DALTON — Hartley Foods, one of the region's largest employers, announced on Monday that it will build a new distribution center on the east side of the city. The facility is expected to {{1}} about 250 jobs when it opens next year.\n\n{{2}} The company chose the location because of its access to the highway and the railway line. {{3}}, the city offered tax benefits to attract the project.\n\nMayor Ellen Brandt called the news \"a {{4}} boost for our local economy.\"",
        ["Hartley Foods to Build Distribution Center"]),
      [
        q("e4-r-135", undefined, ["creation", "creative", "create", "creator"], "C", "formas verbales", "Be expected to + forma base → create."),
        q("e4-r-136", undefined, ["The company was founded by two brothers.", "Construction will begin in April.", "The highway is often busy on weekends.", "Many residents enjoy local food."], "B", "insertar oración", "Sigue con datos del proyecto, antes de explicar la elección del lugar."),
        q("e4-r-137", undefined, ["In addition", "Instead", "Otherwise", "Nevertheless"], "A", "conectores", "Agrega otra razón → in addition."),
        q("e4-r-138", undefined, ["significance", "significant", "significantly", "signify"], "B", "tipos de palabra", "Antes del sustantivo 'boost' → adjetivo: significant."),
      ]),
    textCompletion("e4-p6-3",
      psg("Notice",
        "To all employees:\n\nThe IT department will upgrade the company's e-mail system this Saturday from 8 A.M. to 6 P.M. During this time, you will not be able to send or {{1}} e-mails. {{2}}\n\nOn Monday morning, you will be asked to create a new password the first time you log in. Your new password must be at least twelve characters {{3}}. If you have any problems, please contact the help desk, which will open {{4}} at 7 A.M. on Monday.\n\nIT Department",
        ["Notice"]),
      [
        q("e4-r-139", undefined, ["receipt", "receiving", "received", "receive"], "D", "formas verbales", "Paralelo con 'send': send or receive."),
        q("e4-r-140", undefined, ["Our office will close early on Friday.", "The new printers will arrive next week.", "Messages sent to you during the upgrade will be delivered afterward.", "E-mail was invented in the 1970s."], "C", "insertar oración", "Explica qué pasa con los mensajes durante la actualización."),
        q("e4-r-141", undefined, ["long", "length", "lengthy", "longer"], "A", "vocabulario", "Twelve characters long = de doce caracteres de largo."),
        q("e4-r-142", undefined, ["earliest", "earlier", "early", "earliness"], "C", "tipos de palabra", "Después del verbo open se usa el adverbio early (abrirá temprano)."),
      ]),
    textCompletion("e4-p6-4",
      psg("Advertisement",
        "Are you planning a company celebration? Riverside Boat Tours offers private evening cruises for groups of up to eighty people. {{1}} Guests can enjoy dinner, music, and beautiful views of the city skyline from our {{2}} deck.\n\nOur event team will take care of every detail, {{3}} decorations and photography. Book before March 31 and receive a free dessert buffet. {{4}} a date, call us at 555-0188 or visit riverboattours.com.",
        ["Riverside Boat Tours"]),
      [
        q("e4-r-143", undefined, ["Our company also sells fishing equipment.", "The river is very cold in winter.", "Tickets for public tours are sold online.", "Cruises last three hours and depart from Pier 9."], "D", "insertar oración", "Sigue describiendo los cruceros privados."),
        q("e4-r-144", undefined, ["opens", "open", "opening", "openly"], "B", "tipos de palabra", "Antes del sustantivo 'deck' → adjetivo: open (cubierta abierta)."),
        q("e4-r-145", undefined, ["included", "include", "inclusion", "including"], "D", "formas verbales", "Including = incluidas (introduce ejemplos)."),
        q("e4-r-146", undefined, ["To reserve", "Reserved", "Reserves", "Reservation"], "A", "formas verbales", "Finalidad: to + verbo → para reservar."),
      ]),

    reading("e4-p7-1", "Questions refer to the following notice.", [
      psg("Notice", "**Kitchen Area**\nThe refrigerator in the staff kitchen will be cleaned every Friday at 3 P.M. Please take home any food you want to keep before then. Items left inside will be thrown away. Thank you for helping us keep the kitchen clean."),
    ], [
      q("e4-r-147", "What is the purpose of the notice?", ["To announce a new kitchen", "To ban food in the office", "To explain a cleaning routine", "To ask for volunteers"], "C", "propósito", "Explica que el refrigerador se limpia cada viernes."),
      q("e4-r-148", "What will happen to food left in the refrigerator on Friday afternoon?", ["It will be given away.", "It will be thrown out.", "It will be labeled.", "It will be moved to another kitchen."], "B", "paráfrasis", "'Items left inside will be thrown away.'"),
    ]),
    reading("e4-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Rita Walsh (9:41 A.M.)**: The projector in Room 2 isn't working, and my presentation starts at ten.\n\n**Sam Okoro (9:43 A.M.)**: Room 5 is free until noon. It has a new projector.\n\n**Rita Walsh (9:44 A.M.)**: Perfect. Can you tell the clients when they arrive?\n\n**Sam Okoro (9:45 A.M.)**: Will do."),
    ], [
      q("e4-r-149", "What problem does Ms. Walsh have?", ["Her clients are late.", "Her room is too small.", "Some equipment is broken.", "Her presentation is missing."], "C", "problema", "El proyector de la sala 2 no funciona."),
      q("e4-r-150", "At 9:45 A.M., what does Mr. Okoro mean when he writes, \"Will do\"?", ["He will inform the clients.", "He will repair the projector.", "He will give the presentation.", "He will book another room."], "A", "intención", "Responde a 'Can you tell the clients...?'."),
    ]),
    reading("e4-p7-3", "Questions refer to the following coupon.", [
      psg("Coupon", "**Bayside Car Wash**\nFree interior cleaning with any Deluxe Wash ($25).\nValid Monday to Thursday only. One coupon per visit. Expires August 31."),
    ], [
      q("e4-r-151", "What do customers receive with a Deluxe Wash?", ["A second free wash", "Free interior cleaning", "A discount on oil changes", "A free air freshener"], "B", "detalle", "'Free interior cleaning with any Deluxe Wash.'"),
      q("e4-r-152", "When can the coupon NOT be used?", ["On Mondays", "On Wednesdays", "In August", "On Saturdays"], "D", "inferencia", "Solo es válido de lunes a jueves: el sábado no."),
    ]),
    reading("e4-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Mr. Bianchi,\n\nThank you for registering for the Northwest Logistics Summit on October 14–15 in Seattle. Your badge will be available at the registration desk in the main lobby of the Harbor Convention Center. Please bring a photo ID to collect it.\n\nThe summit app, which includes the full schedule and a map of the venue, can be downloaded from our Web site. We recommend that you download it before you travel.\n\nWe look forward to seeing you in Seattle.\n\nEvents Team, Northwest Logistics Summit",
        ["To: Marco Bianchi", "From: Northwest Logistics Summit", "Subject: Registration confirmed"]),
    ], [
      q("e4-r-153", "Why was the e-mail sent?", ["To announce a new venue", "To request a payment", "To confirm a registration", "To invite a speaker"], "C", "propósito", "Confirma el registro al congreso."),
      q("e4-r-154", "What should Mr. Bianchi bring to collect his badge?", ["A photo ID", "A printed ticket", "A business card", "A receipt"], "A", "detalle", "'Please bring a photo ID.'"),
      q("e4-r-155", "What is Mr. Bianchi advised to do before traveling?", ["Book a hotel", "Print a map", "Call the events team", "Download an app"], "D", "detalle", "Descargar la app antes de viajar."),
    ]),
    reading("e4-p7-5", "Questions refer to the following article.", [
      psg("Article", "PORTSIDE — Coastal Bank will close its branch on Elm Street at the end of June, the bank announced this week. — [1] — Customers' accounts will be moved automatically to the Main Street branch, about one kilometer away. — [2] — The bank said that most of its customers now use its mobile app, and visits to the Elm Street branch have fallen by more than half in three years. — [3] — The ATM in front of the Elm Street building will remain in service. — [4] —", ["Coastal Bank to Close Elm Street Branch"]),
    ], [
      q("e4-r-156", "What is the article mainly about?", ["A new mobile app", "A bank branch closing", "A street renovation", "A change in bank fees"], "B", "idea principal", "El cierre de la sucursal de Elm Street."),
      q("e4-r-157", "According to the article, why is the branch closing?", ["The building is being sold.", "Its staff are retiring.", "It is too far from Main Street.", "Fewer customers visit it."], "D", "paráfrasis", "Las visitas bajaron más de la mitad."),
      q("e4-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Customers will not need to open new accounts or change their card numbers.\"", POSITIONS, "B", "insertar oración", "Sigue a la mención de que las cuentas se mueven automáticamente: posición [2]."),
    ]),
    reading("e4-p7-6", "Questions refer to the following form.", [
      psg("Form", "**Equipment Loan Request · Media Department**\nName: Darius Reed\nDepartment: Human Resources\nItems: 1 video camera, 1 tripod, 2 microphones\nDate needed: May 12, 9 A.M. to 4 P.M.\nPurpose: Recording interviews with new employees for the company Web site\nApproved by: L. Ortega, Media Manager"),
    ], [
      q("e4-r-159", "In which department does Mr. Reed work?", ["Human Resources", "Media Production", "Marketing and Sales", "Customer Service"], "A", "detalle", "Department: Human Resources."),
      q("e4-r-160", "Why does Mr. Reed need the equipment?", ["To film a commercial", "To record some interviews", "To take product photos", "To broadcast a meeting"], "B", "detalle", "Para grabar entrevistas con empleados nuevos."),
      q("e4-r-161", "Who most likely is L. Ortega?", ["A new employee in the department", "An assistant to Mr. Reed", "The person in charge of the equipment", "A designer of the company Web site"], "C", "inferencia", "Es la gerente del departamento de medios y aprobó el préstamo."),
    ]),
    reading("e4-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Megan Hall [2:02]**: The client moved the photo shoot to Thursday. Can everyone still make it?\n\n**Joel Brandt [2:04]**: I'm in Toronto until Thursday night.\n\n**Ana Ruiz [2:05]**: I can do it. I'll bring the lighting equipment.\n\n**Megan Hall [2:06]**: Thanks, Ana. Joel, could you send Ana your notes on the shot list?\n\n**Joel Brandt [2:07]**: Sure, I'll send them tonight."),
    ], [
      q("e4-r-162", "What change is being discussed?", ["The location of an office", "The client's budget", "The size of a team", "The date of a photo shoot"], "D", "tema", "La sesión de fotos se movió al jueves."),
      q("e4-r-163", "At 2:04, what does Mr. Brandt imply when he writes, \"I'm in Toronto until Thursday night\"?", ["He will return early.", "He cannot attend.", "He prefers Toronto.", "He needs a ride."], "B", "intención", "No podrá estar en la sesión del jueves."),
      q("e4-r-164", "What will Mr. Brandt send tonight?", ["Some notes", "Some lighting equipment", "A contract", "Some photographs"], "A", "detalle", "Sus notas sobre la lista de tomas."),
    ]),
    reading("e4-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Mr. Fischer,\n\nWe are pleased to inform you that your proposal, \"Solar Panels for Small Farms,\" has been selected to receive a grant of $15,000 from the Green Valley Foundation.\n\nThe funds will be transferred to your account within thirty days. As described in our guidelines, you must send us a short progress report every three months and a final report when the project is complete. We would also like to feature your project in our newsletter, so please send us a few photographs of the installation once it begins.\n\nCongratulations, and thank you for your commitment to clean energy.\n\nSincerely,\nHelena Marsh, Program Director"),
    ], [
      q("e4-r-165", "Why did Ms. Marsh write the letter?", ["To request a donation", "To reject a proposal", "To announce a grant", "To invite a speaker"], "C", "propósito", "La propuesta recibirá una beca de $15,000."),
      q("e4-r-166", "How often must Mr. Fischer send progress reports?", ["Every three months", "Every month", "Once a year", "Every thirty days"], "A", "detalle", "'Every three months.'"),
      q("e4-r-167", "What does the foundation want to do?", ["Visit the farms", "Install solar panels", "Increase the funding", "Write about the project"], "D", "paráfrasis", "Presentar el proyecto en su boletín."),
      q("e4-r-168", "What is Mr. Fischer asked to send?", ["A budget", "Photographs", "A contract", "References"], "B", "detalle", "Algunas fotografías de la instalación."),
    ]),
    reading("e4-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**Cityline Bike Share — How It Works**\nPick up a bike at any of our 120 stations and return it to any station when you're done. Use the Cityline app to unlock a bike. Single rides cost $2 for the first 30 minutes and $1 for each additional 15 minutes. Monthly members pay $25 and get unlimited rides of up to 45 minutes. Helmets are not provided, but they are strongly recommended. Bikes must be returned by midnight."),
    ], [
      q("e4-r-169", "What is the Web page mainly about?", ["How to repair a bicycle at home", "Where to buy a safe helmet", "How to use a bike rental service", "A new bike race in the city"], "C", "idea principal", "Explica cómo funciona el servicio de bicicletas compartidas."),
      q("e4-r-170", "How do users unlock a bike?", ["With an app", "With a key", "With a credit card", "With a membership card"], "A", "detalle", "'Use the Cityline app to unlock a bike.'"),
      q("e4-r-171", "How much does a 45-minute single ride cost?", ["$2", "$3", "$4", "$25"], "B", "inferencia", "$2 por los primeros 30 minutos + $1 por los siguientes 15 = $3."),
      q("e4-r-172", "What is indicated about helmets?", ["They are included in the price.", "They are required by law.", "Riders should bring their own.", "They are sold at every station."], "C", "inferencia", "No se proporcionan pero se recomiendan: hay que llevar el propio."),
    ]),
    reading("e4-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: All Staff\nFrom: Office Manager\nSubject: New visitor policy\n\nStarting April 1, all visitors must be registered in advance using the online visitor form. — [1] — Visitors will receive a QR code by e-mail, which they must show at the front desk. — [2] — Employees are responsible for meeting their visitors in the lobby and accompanying them at all times. — [3] — Thank you for helping us keep our building secure. — [4] —"),
    ], [
      q("e4-r-173", "What is the purpose of the memo?", ["To announce a new building", "To explain a new rule for visitors", "To introduce a new receptionist", "To request a meeting"], "B", "propósito", "Nueva política de visitantes."),
      q("e4-r-174", "What must employees do?", ["Print visitor badges", "Call the front desk", "Send a weekly report", "Accompany their visitors"], "D", "paráfrasis", "Recibir a sus visitas y acompañarlas siempre."),
      q("e4-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The form must be completed at least one day before the visit.\"", POSITIONS, "A", "insertar oración", "Habla del formulario mencionado justo antes: posición [1]."),
    ]),

    reading("e4-p7-11", "Questions refer to the following advertisement and e-mail.", [
      psg("Advertisement", "**Lakeview Hotel — Meeting Packages**\n| Package | Includes | Price per person\n| Basic | Room rental, coffee | $35\n| Standard | Room rental, coffee, lunch | $55\n| Premium | Room rental, coffee, lunch, dinner | $90\n\nAll packages include a projector and Wi-Fi. Groups of more than 30 receive a 10 percent discount."),
      psg("E-mail", "Hello,\n\nI'm organizing a one-day workshop for 25 people on November 6. We'll need lunch, but our team will have dinner at a restaurant downtown. Could you please confirm that a room is available that day?\n\nThank you,\nGemma Hart",
        ["To: events@lakeviewhotel.com", "From: Gemma Hart"]),
    ], [
      q("e4-r-176", "What is included in all packages?", ["A projector", "Lunch", "Dinner", "A hotel room"], "A", "detalle", "'All packages include a projector and Wi-Fi.'"),
      q("e4-r-177", "Which package will Ms. Hart most likely choose?", ["Basic", "Premium", "None of them", "Standard"], "D", "cruzar textos", "Necesita comida pero no cena: Standard."),
      q("e4-r-178", "How much will Ms. Hart most likely pay per person?", ["$35", "$49.50", "$55", "$90"], "C", "cruzar textos", "Standard cuesta $55; son 25 personas, así que no aplica el descuento para más de 30."),
      q("e4-r-179", "Why will Ms. Hart's group NOT receive a discount?", ["The date is a holiday.", "The group is too small.", "The booking is late.", "The group is not staying overnight."], "B", "cruzar textos", "El descuento es para grupos de más de 30; ella tiene 25."),
      q("e4-r-180", "What does Ms. Hart ask the hotel to do?", ["Send a menu", "Book a restaurant", "Confirm availability", "Reduce the price"], "C", "detalle", "Confirmar que hay sala disponible ese día."),
    ]),
    reading("e4-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Hi Victor,\n\nThe new office chairs for the design team were delivered this morning, but four of the fifteen chairs are the wrong color. We ordered gray, and these are blue. Could you contact the supplier and ask them to exchange them? The team is fine using the blue ones until the new chairs arrive.\n\nThanks,\nLena",
        ["To: Victor Owens", "From: Lena Morris", "Subject: Chair delivery", "Date: June 3"]),
      psg("E-mail", "Hi Lena,\n\nI called the supplier. They apologized and will deliver four gray chairs on Friday. Their driver will take the blue ones back at the same time, so please keep them in their boxes if possible. They've also offered us a 10 percent discount on our next order.\n\nVictor",
        ["To: Lena Morris", "From: Victor Owens", "Subject: RE: Chair delivery", "Date: June 3"]),
    ], [
      q("e4-r-181", "What was the problem with the delivery?", ["Some chairs were damaged.", "Some chairs were the wrong color.", "The delivery was late.", "Some chairs were missing."], "B", "problema", "Cuatro sillas llegaron azules en lugar de grises."),
      q("e4-r-182", "How many chairs were correct?", ["Four", "Eleven", "Fifteen", "Nineteen"], "B", "inferencia", "Quince sillas menos cuatro equivocadas = once."),
      q("e4-r-183", "What will happen on Friday?", ["The design team will move.", "A new order will be placed.", "The chairs will be exchanged.", "The supplier will visit the office."], "C", "cruzar textos", "Entregarán cuatro sillas grises y se llevarán las azules."),
      q("e4-r-184", "What does Mr. Owens ask Ms. Morris to do?", ["Call the supplier again today", "Pay the cost of the delivery", "Order more chairs for the team", "Keep the blue chairs in their boxes"], "D", "detalle", "'Please keep them in their boxes if possible.'"),
      q("e4-r-185", "What has the supplier offered?", ["A discount on a future order", "Free delivery on all orders", "A full refund of the payment", "Two extra chairs at no cost"], "A", "paráfrasis", "10 % de descuento en el próximo pedido."),
    ]),
    reading("e4-p7-13", "Questions refer to the following schedule, e-mail, and form.", [
      psg("Schedule", "**Westfield Community College · Weekend Courses**\n| Course | Day | Time | Fee\n| Bookkeeping Basics | Saturday | 9 A.M.–12 P.M. | $180\n| Digital Marketing | Saturday | 1 P.M.–4 P.M. | $210\n| Public Speaking | Sunday | 10 A.M.–1 P.M. | $160\n\nCourses run for six weeks. Students who take two courses receive $40 off the total."),
      psg("E-mail", "Hi Ben,\n\nI'd like to sign up for a weekend course to help with my new job in our marketing department. I also need to improve my presentation skills, but I work on Sunday mornings at the café. Do you know if any of the courses are offered online?\n\nThanks,\nIris",
        ["To: Ben Walsh", "From: Iris Chen"]),
      psg("Form", "**Registration Form**\nName: Iris Chen\nCourses: Digital Marketing\nTotal fee: $210\nPayment: Credit card"),
    ], [
      q("e4-r-186", "Why does Ms. Chen want to take a course?", ["To start her own business", "To become a teacher", "To change careers", "To help with her new job"], "D", "detalle", "Para ayudarse en su nuevo trabajo en marketing."),
      q("e4-r-187", "Why did Ms. Chen most likely NOT register for Public Speaking?", ["It conflicts with her work schedule.", "It costs more than she can pay.", "It is only offered as an online class.", "There are no places left in it."], "A", "cruzar textos", "Public Speaking es el domingo a las 10 y ella trabaja los domingos en la mañana."),
      q("e4-r-188", "What is suggested about Ms. Chen's registration?", ["She paid in cash.", "She signed up for two courses.", "She did not receive a discount.", "She will attend on Sundays."], "C", "cruzar textos", "Se inscribió en un solo curso, así que no aplica el descuento por dos."),
      q("e4-r-189", "When will Ms. Chen's course take place?", ["Saturday mornings", "Saturday afternoons", "Sunday mornings", "Weekday evenings"], "B", "cruzar textos", "Digital Marketing: sábados de 1 a 4 p. m."),
      q("e4-r-190", "How long do the courses last?", ["Six weeks", "Three hours", "One weekend", "Three months"], "A", "detalle", "'Courses run for six weeks.'"),
    ]),
    reading("e4-p7-14", "Questions refer to the following article, e-mail, and review.", [
      psg("Article", "Popular food truck Taco Norte will open its first restaurant on Pine Avenue next month. Owner Diego Marín started the truck six years ago and is known for his fish tacos and homemade salsas. The restaurant will seat forty people and will serve breakfast on weekends, something the truck never offered.", ["Food Truck Opens Restaurant"]),
      psg("E-mail", "Hi Diego,\n\nCongratulations on the new restaurant! Our office is just around the corner on Pine Avenue. We hold a team lunch every Friday for about twenty people. Would you be able to deliver food to us? We'd love to make it a regular order.\n\nBest,\nAlana Price, Office Manager, Harper Legal",
        ["To: Diego Marín", "From: Alana Price"]),
      psg("Review", "★★★★★\nI've followed the Taco Norte truck for years, so I was excited to try the new restaurant. I went on a Saturday morning and had the breakfast burrito, which was fantastic. The fish tacos are as good as ever. The only problem: the restaurant was packed, and I had to wait thirty minutes for a table.\n— Mark D."),
    ], [
      q("e4-r-191", "What is indicated about Mr. Marín?", ["He owns several restaurants.", "He used to work in an office.", "He has run a food truck for six years.", "He sells salsa in supermarkets."], "C", "detalle", "Empezó el camión de comida hace seis años."),
      q("e4-r-192", "Why did Ms. Price write to Mr. Marín?", ["To ask about regular deliveries", "To book a table for dinner", "To apply for a job", "To write a review"], "A", "propósito", "Pregunta si pueden entregarles comida cada viernes."),
      q("e4-r-193", "What is suggested about Harper Legal?", ["It has forty employees.", "It is near the restaurant.", "It is a food company.", "It is moving to Pine Avenue."], "B", "cruzar textos", "Su oficina está a la vuelta de la esquina en Pine Avenue."),
      q("e4-r-194", "What did Mark D. order that the truck did not offer?", ["Fish tacos", "Homemade salsa", "A dessert", "A breakfast item"], "D", "cruzar textos", "El desayuno es nuevo: el camión nunca lo ofreció."),
      q("e4-r-195", "What did Mark D. complain about?", ["The price of the food", "Waiting for a table", "The size of the portions", "The service"], "B", "detalle", "Tuvo que esperar treinta minutos por una mesa."),
    ]),
    reading("e4-p7-15", "Questions refer to the following notice, e-mail, and invoice.", [
      psg("Notice", "**Parkview Self Storage — Rates**\nSmall unit (2 × 2 m): $60/month\nMedium unit (3 × 3 m): $95/month\nLarge unit (4 × 5 m): $150/month\nCustomers who pay for six months in advance receive one month free. A refundable deposit of $50 is required for all units."),
      psg("E-mail", "Hello,\n\nI'm moving abroad for six months and need to store the furniture from my apartment, which is about the size of a large sofa, a bed, a desk, and some boxes. I think a medium unit will be enough. I'd like to start on March 1 and pay for the whole period at once.\n\nRegards,\nTariq Aziz",
        ["To: info@parkviewstorage.com", "From: Tariq Aziz"]),
      psg("Invoice", "**Parkview Self Storage · Invoice #3390**\nCustomer: Tariq Aziz\nMedium unit, March 1 – August 31\nStorage: $475\nDeposit: $50\nTotal: $525"),
    ], [
      q("e4-r-196", "Why does Mr. Aziz need a storage unit?", ["He is opening a store.", "He bought new furniture.", "His apartment is being painted.", "He is going to live abroad."], "D", "propósito", "Se va al extranjero seis meses."),
      q("e4-r-197", "Which unit did Mr. Aziz choose?", ["Medium", "Small", "Large", "Two small units"], "A", "detalle", "La factura dice Medium unit, y él pensaba que una mediana bastaría."),
      q("e4-r-198", "Why is the storage charge $475?", ["He used a coupon.", "The rate was reduced in March.", "He received one month free.", "He did not pay the deposit."], "C", "cruzar textos", "Seis meses × $95 = $570; con un mes gratis paga cinco: $475."),
      q("e4-r-199", "What is true about the $50 charge?", ["It is a late fee.", "It will be returned later.", "It is for moving the furniture.", "It is charged every month."], "B", "cruzar textos", "El depósito es reembolsable."),
      q("e4-r-200", "In the e-mail, the word \"whole\" is closest in meaning to", ["healthy", "single", "final", "entire"], "D", "sinónimo", "'Pay for the whole period' = pagar todo el periodo: entire."),
    ]),
  ],
};
