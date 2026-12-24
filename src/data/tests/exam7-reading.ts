import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 7 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam7Reading: Test = {
  id: "exam7-reading",
  title: "Examen 7 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e7-p5", [
      q("e7-r-101", "The accounting department ------- located on the fourth floor.", ["is", "be", "are", "being"], "A", "concordancia", "Department es singular: is."),
      q("e7-r-102", "Mr. Salazar prefers to travel by train ------- by plane.", ["more than", "instead", "other than", "rather than"], "D", "conectores", "Prefer X rather than Y."),
      q("e7-r-103", "The new policy will take ------- on the first of next month.", ["effect", "affect", "effective", "effectively"], "A", "vocabulario", "Take effect = entrar en vigor."),
      q("e7-r-104", "Please read the safety guidelines ------- before operating the forklift.", ["thoroughly", "thoroughness", "more thorough", "thorough"], "A", "tipos de palabra", "Modifica al verbo read → adverbio: thoroughly."),
      q("e7-r-105", "The restaurant is famous ------- its fresh seafood.", ["for", "of", "with", "about"], "A", "preposiciones", "Be famous for = ser famoso por algo."),
      q("e7-r-106", "Ms. Hart ------- the sales team for three years before she was promoted.", ["has led", "had led", "will lead", "leads"], "B", "tiempos verbales", "Acción anterior a otra pasada (was promoted) → had led."),
      q("e7-r-107", "The conference room is too small to ------- all the guests.", ["accommodation", "accommodating", "accommodate", "accommodated"], "C", "formas verbales", "Too … to + forma base."),
      q("e7-r-108", "The software update was installed ------- on all computers.", ["success", "successfully", "successful", "succeed"], "B", "tipos de palabra", "Modifica a was installed → adverbio: successfully."),
      q("e7-r-109", "Ms. Ito asked ------- the report could be finished by noon.", ["whether", "that", "what", "which"], "A", "conectores", "Pregunta indirecta de sí o no → whether."),
      q("e7-r-110", "Our office will be closed ------- December 24 to January 2.", ["since", "between", "from", "during"], "C", "preposiciones", "Un periodo con inicio y fin → from … to …"),
      q("e7-r-111", "Of all the applicants, Mr. Barnes is the ------- qualified.", ["most", "much", "more", "very"], "A", "superlativos", "Of all … the most + adjetivo."),
      q("e7-r-112", "The package should ------- by the end of the day.", ["deliver", "be delivered", "delivering", "have deliver"], "B", "voz pasiva", "El paquete recibe la acción: should be delivered."),
      q("e7-r-113", "We are pleased to announce the ------- of our new branch in Valencia.", ["open", "opening", "opened", "opens"], "B", "tipos de palabra", "Después de 'the' y antes de 'of' → sustantivo: opening."),
      q("e7-r-114", "Ms. Kaur will contact you ------- she receives your application.", ["as soon as", "so that", "even though", "as long as"], "A", "conectores", "En cuanto reciba → as soon as."),
      q("e7-r-115", "The manager, ------- office is next to mine, is on vacation.", ["whom", "who", "which", "whose"], "D", "pronombres relativos", "Posesión (su oficina) → whose."),
      q("e7-r-116", "The company's annual report is now ------- on its Web site.", ["availability", "avail", "availably", "available"], "D", "tipos de palabra", "Después de 'is now' → adjetivo: available."),
      q("e7-r-117", "Unless the weather improves, the outdoor event ------- indoors.", ["moved", "moving", "has moved", "will be moved"], "D", "condicionales", "Unless + presente, resultado futuro en pasiva: will be moved."),
      q("e7-r-118", "The new receptionist is very ------- with the phone system.", ["family", "familiarly", "familiar", "familiarize"], "C", "vocabulario", "Be familiar with = conocer bien."),
      q("e7-r-119", "------- the train was delayed, Ms. Okoro arrived at the meeting on time.", ["Despite", "Even though", "Because of", "In spite"], "B", "conectores", "Seguido de oración completa con contraste → even though."),
      q("e7-r-120", "The guide gave a ------- explanation of the building's history.", ["detailed", "detail", "detailing", "details"], "A", "tipos de palabra", "Antes del sustantivo 'explanation' → adjetivo: detailed."),
      q("e7-r-121", "Neither the manager nor the employees ------- aware of the change.", ["were", "is", "has been", "was"], "A", "concordancia", "Con neither … nor, el verbo concuerda con el más cercano (employees): were."),
      q("e7-r-122", "Please send your comments ------- Ms. Burke in the marketing department.", ["on", "at", "for", "to"], "D", "preposiciones", "Send something to someone."),
      q("e7-r-123", "The hotel offers free Wi-Fi to ------- guest.", ["all", "many", "every", "most of"], "C", "cuantificadores", "Sustantivo singular contable → every guest."),
      q("e7-r-124", "Ms. Lam's presentation was ------- received by the audience.", ["warm", "warmth", "warmly", "warmer"], "C", "tipos de palabra", "Modifica a received → adverbio: warmly."),
      q("e7-r-125", "The director is considering ------- the project to another team.", ["assign", "to assigning", "assigning", "assigned"], "C", "formas verbales", "Consider + -ing."),
      q("e7-r-126", "All ------- must be approved by a supervisor.", ["purchase", "purchases", "purchasing", "purchased"], "B", "tipos de palabra", "All + sustantivo plural → purchases."),
      q("e7-r-127", "The museum is open daily ------- Mondays.", ["besides", "without", "except", "unless"], "C", "preposiciones", "Excepto los lunes → except."),
      q("e7-r-128", "Not until the end of the meeting ------- the final decision.", ["they announced", "did they announce", "they did announce", "announced they"], "B", "inversión", "Not until al inicio provoca inversión: did they announce."),
      q("e7-r-129", "The new parking rules are ------- to reduce traffic near the entrance.", ["intending", "intent", "intention", "intended"], "D", "voz pasiva", "Be intended to = tener como fin."),
      q("e7-r-130", "Employees may work from home ------- their manager agrees.", ["in order to", "such as", "provided that", "due to"], "C", "conectores", "Seguido de oración y condición → provided that (siempre que)."),
    ]),

    textCompletion("e7-p6-1",
      psg("E-mail",
        "Dear Mr. Owusu,\n\nThank you for your interest in advertising in City Living magazine. I have attached our rate sheet for {{1}} review.\n\nOur most popular option is a half-page advertisement, which costs $600 per issue. {{2}} Advertisers who book for six issues or more receive a 15 percent discount.\n\nThe deadline for the October issue is September 10. {{3}} you would like to reserve space, please let me know as soon as {{4}}.\n\nBest regards,\nAmelia Stone, Advertising Sales",
        ["To: Kwame Owusu", "From: Amelia Stone", "Subject: Advertising rates"]),
      [
        q("e7-r-131", undefined, ["you", "yourself", "yours", "your"], "D", "pronombres", "Antes de un sustantivo → posesivo: your review."),
        q("e7-r-132", undefined, ["The magazine was founded in 1998.", "Our office is closed on Fridays.", "Full-page advertisements are also available.", "Many readers live in the suburbs."], "C", "insertar oración", "Sigue hablando de opciones de anuncio y precios."),
        q("e7-r-133", undefined, ["Although", "Whereas", "Unless", "If"], "D", "conectores", "Condición → if."),
        q("e7-r-134", undefined, ["possibly", "possibility", "possibilities", "possible"], "D", "vocabulario", "As soon as possible."),
      ]),
    textCompletion("e7-p6-2",
      psg("Notice",
        "To All Library Users:\n\nStarting July 1, the library will {{1}} its borrowing rules. Members will be able to borrow up to fifteen items at a time instead of ten. {{2}}, the loan period for new books will be reduced from three weeks to two weeks.\n\nThese changes are being made in response to member feedback. {{3}} We hope they will make the library more {{4}} for everyone.\n\nThe Management",
        ["Notice"]),
      [
        q("e7-r-135", undefined, ["updated", "updating", "update", "updates"], "C", "formas verbales", "Will + forma base."),
        q("e7-r-136", undefined, ["Similarly", "Therefore", "For example", "However"], "D", "conectores", "Contraste: más artículos, pero menos tiempo para los nuevos → however."),
        q("e7-r-137", undefined, ["The library has a large parking lot.", "Many members asked for new books to be shared more quickly.", "Our café sells sandwiches.", "Library cards are free for students."], "B", "insertar oración", "Explica la opinión de los socios que motivó los cambios."),
        q("e7-r-138", undefined, ["usage", "use", "usefully", "useful"], "D", "tipos de palabra", "Make + objeto + adjetivo → more useful."),
      ]),
    textCompletion("e7-p6-3",
      psg("Article",
        "DALTON — Packaging maker Verde Box announced yesterday that it will {{1}} all plastic from its products by 2028. The company plans to use paper and plant-based materials instead.\n\n\"Our customers want greener packaging, and we are ready to provide it,\" said CEO Ines Duval. The change will require new machines at the company's two factories. {{2}}\n\nVerde Box currently employs 400 people. Ms. Duval said no jobs would be lost {{3}} the change. In fact, the company expects to hire about fifty more workers to operate the new {{4}}.",
        ["Verde Box to Go Plastic-Free"]),
      [
        q("e7-r-139", undefined, ["removal", "remove", "removed", "removing"], "B", "formas verbales", "Will + forma base."),
        q("e7-r-140", undefined, ["Plastic was invented more than a century ago.", "The company will spend about $12 million on this equipment.", "Ms. Duval studied in Paris.", "Dalton is known for its parks."], "B", "insertar oración", "Habla del costo de las máquinas recién mencionadas."),
        q("e7-r-141", undefined, ["instead of", "in addition to", "as a result of", "in case of"], "C", "conectores", "No se perderán empleos a causa del cambio → as a result of."),
        q("e7-r-142", undefined, ["equipment", "equipped", "equipping", "equip"], "A", "tipos de palabra", "Después de 'the new' → sustantivo: equipment."),
      ]),
    textCompletion("e7-p6-4",
      psg("Memo",
        "To: All Employees\nFrom: Human Resources\n\nOur annual health fair will be held in the cafeteria on Wednesday, March 15, from 10 A.M. to 2 P.M. Nurses will offer free blood pressure checks, and a nutritionist will be {{1}} to answer questions.\n\n{{2}} Employees who attend will receive a voucher for a free lunch. {{3}} you cannot attend, information will be posted on the company intranet afterward.\n\nWe encourage everyone to take {{4}} of this opportunity.",
        ["Memo"]),
      [
        q("e7-r-143", undefined, ["availability", "available", "avail", "availably"], "B", "tipos de palabra", "Will be + adjetivo → available."),
        q("e7-r-144", undefined, ["The cafeteria will be renovated.", "No appointment is necessary.", "Lunch prices have increased.", "Nurses work long hours."], "B", "insertar oración", "Información práctica sobre cómo asistir."),
        q("e7-r-145", undefined, ["Since", "Because", "Unless", "If"], "D", "conectores", "Condición → if you cannot attend."),
        q("e7-r-146", undefined, ["advantages", "advantage", "advantageous", "advance"], "B", "vocabulario", "Take advantage of = aprovechar."),
      ]),

    reading("e7-p7-1", "Questions refer to the following label.", [
      psg("Label", "**FreshHerb Organic Basil**\nKeep refrigerated. Best if used within 5 days of opening. Grown and packed by Sunny Valley Farms, Oregon."),
    ], [
      q("e7-r-147", "What does the label say about the product?", ["It is sold frozen.", "It was grown in California.", "It lasts for a month.", "It should be kept cold."], "D", "detalle", "'Keep refrigerated.'"),
      q("e7-r-148", "Who produced the product?", ["A supermarket", "A restaurant", "A farm", "A delivery company"], "C", "detalle", "Sunny Valley Farms."),
    ]),
    reading("e7-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Kim Doyle (4:15 P.M.)**: The projector in Room B isn't turning on. The training starts in 15 minutes.\n\n**Luis Rocha (4:16 P.M.)**: There's a spare one in the supply closet.\n\n**Kim Doyle (4:17 P.M.)**: I don't have a key.\n\n**Luis Rocha (4:18 P.M.)**: I'll bring it over now."),
    ], [
      q("e7-r-149", "What problem does Ms. Doyle have?", ["A projector is not working.", "A room is locked.", "A training was canceled.", "She is late for a meeting."], "A", "problema", "El proyector no enciende."),
      q("e7-r-150", "At 4:18 P.M., what does Mr. Rocha mean when he writes, \"I'll bring it over now\"?", ["He will bring a key to Ms. Doyle.", "He will start the training.", "He will deliver a projector.", "He will call a technician."], "C", "intención", "Llevará el proyector de repuesto, ya que ella no tiene llave."),
    ]),
    reading("e7-p7-3", "Questions refer to the following announcement.", [
      psg("Announcement", "**Oakridge Mall Holiday Hours**\nFrom December 15 to December 23, all stores will be open from 9 A.M. to 11 P.M. On December 24, stores will close at 5 P.M. The mall will be closed on December 25."),
    ], [
      q("e7-r-151", "What is the purpose of the announcement?", ["To inform shoppers of special hours", "To announce a new store", "To advertise a holiday sale", "To describe a parking change"], "A", "propósito", "Horario especial de temporada."),
      q("e7-r-152", "When will the mall close early?", ["On December 24", "On December 15", "On December 23", "On December 25"], "A", "detalle", "El 24 cierra a las 5 p. m."),
    ]),
    reading("e7-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Ms. Romero,\n\nThis is a reminder that your car is due for its annual service. Our records show that your last service was on April 14 of last year.\n\nTo book an appointment, please call us or use our online booking system. Appointments made this month include a free car wash.\n\nPlease note that our service center has moved to 88 Lakeshore Drive.\n\nKind regards,\nPrime Auto Service",
        ["To: Elena Romero", "From: Prime Auto Service", "Subject: Service reminder"]),
    ], [
      q("e7-r-153", "Why was the e-mail sent?", ["To confirm an existing appointment", "To advertise a new car model", "To remind a customer about a service", "To request payment for a repair"], "C", "propósito", "Recuerda el servicio anual."),
      q("e7-r-154", "What will customers receive if they book this month?", ["A free car wash", "A discount on parts", "A free oil change", "A rental car"], "A", "detalle", "Un lavado gratis."),
      q("e7-r-155", "What has changed about the service center?", ["Its phone number", "Its location", "Its hours", "Its owner"], "B", "detalle", "Se mudó a 88 Lakeshore Drive."),
    ]),
    reading("e7-p7-5", "Questions refer to the following article.", [
      psg("Article", "The town of Millbrook has added twenty electric car charging stations in public parking lots. — [1] — The stations are free to use for the first year. — [2] — Town officials say the number of electric cars registered in Millbrook has tripled in the last three years. — [3] — More stations will be added next year near the train station. — [4] —", ["Millbrook Adds Charging Stations"]),
    ], [
      q("e7-r-156", "What is the article mainly about?", ["A new train station", "A car dealership", "New charging stations", "Parking fees"], "C", "idea principal", "Nuevas estaciones de carga."),
      q("e7-r-157", "Why were the stations added?", ["The train station closed.", "A car company paid for them.", "Gas prices increased.", "More residents own electric cars."], "D", "inferencia", "Los autos eléctricos se triplicaron."),
      q("e7-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"After that, drivers will pay a small fee.\"", POSITIONS, "B", "insertar oración", "Sigue a la frase sobre el uso gratuito durante el primer año: posición [2]."),
    ]),
    reading("e7-p7-6", "Questions refer to the following form.", [
      psg("Form", "**Westside Community Center · Room Request**\nName: Hannah Becker\nOrganization: Westside Garden Club\nRoom: Activity Room 2\nDate: Saturday, April 6, 1–4 P.M.\nNumber of people: 25\nEquipment needed: tables, projector\nPurpose: Spring planting workshop\nStaff use only: Approved — fee waived (nonprofit group)"),
    ], [
      q("e7-r-159", "Why did Ms. Becker fill out the form?", ["To reserve a room", "To join a club", "To rent a projector", "To sign up for a class"], "A", "propósito", "Es una solicitud de sala."),
      q("e7-r-160", "What will happen on April 6?", ["A club election", "A plant sale", "A community dinner", "A gardening workshop"], "D", "detalle", "Taller de siembra de primavera."),
      q("e7-r-161", "Why will Ms. Becker not pay a fee?", ["She is a center employee.", "The room is small.", "Her group is a nonprofit.", "She booked early."], "C", "detalle", "Se exentó la cuota por ser una organización sin fines de lucro."),
    ]),
    reading("e7-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Omar Aziz [9:10]**: Did anyone order the name tags for tomorrow's seminar?\n\n**Lisa Grant [9:11]**: I thought Paolo was doing that.\n\n**Paolo Ricci [9:13]**: I ordered them on Monday, but they haven't arrived.\n\n**Omar Aziz [9:14]**: Let's not take a chance. Lisa, could you print some here as a backup?\n\n**Lisa Grant [9:15]**: Sure. I'll need the list of attendees."),
    ], [
      q("e7-r-162", "What are the writers discussing?", ["Name tags for a seminar", "A seminar location", "A delivery address", "A list of speakers"], "A", "tema", "Los gafetes para el seminario."),
      q("e7-r-163", "At 9:14, what does Mr. Aziz mean when he writes, \"Let's not take a chance\"?", ["He wants to cancel the seminar.", "He wants a backup plan.", "He thinks the order was wrong.", "He wants to call the supplier."], "B", "intención", "Quiere un plan de respaldo por si no llegan."),
      q("e7-r-164", "What does Ms. Grant need?", ["A new printer", "A list of attendees", "Mr. Ricci's receipt", "A room key"], "B", "detalle", "La lista de asistentes."),
    ]),
    reading("e7-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Mr. Haddad,\n\nOn behalf of the Ferris Foundation, I am pleased to inform you that your organization, Bright Minds Tutoring, has been awarded a grant of $15,000.\n\nThe grant will fund your after-school math program for one year. As described in your application, the money should be used for teacher salaries and learning materials.\n\nIn return, we ask that you send us a short report every six months describing the program's progress. A representative from our foundation may also visit one of your classes.\n\nCongratulations, and thank you for your work in the community.\n\nSincerely,\nDana Fuller, Program Director"),
    ], [
      q("e7-r-165", "What is the purpose of the letter?", ["To request a donation", "To offer a teaching job", "To invite someone to an event", "To announce a grant"], "D", "propósito", "Les otorgaron una beca de $15,000."),
      q("e7-r-166", "What will the money be used for?", ["Salaries and materials", "A new building", "Student scholarships", "Advertising"], "A", "detalle", "Salarios de maestros y materiales."),
      q("e7-r-167", "How often must Mr. Haddad send a report?", ["Once a month", "Once a year", "Twice a year", "Every three months"], "C", "paráfrasis", "Cada seis meses = dos veces al año."),
      q("e7-r-168", "What may a foundation representative do?", ["Teach a lesson", "Review student grades", "Visit a class", "Interview teachers"], "C", "detalle", "Visitar una de sus clases."),
    ]),
    reading("e7-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**City Bikes — How It Works**\n1. Download the City Bikes app and create an account.\n2. Find a bike at any of our 120 stations.\n3. Scan the code on the bike to unlock it.\nThe first 30 minutes of every ride are free for members. After that, rides cost $1 for every 15 minutes. Annual membership: $60. Bikes must be returned to a station; bikes left elsewhere will result in a $25 fee."),
    ], [
      q("e7-r-169", "What does the Web page explain?", ["How to use a bike-sharing service", "How to repair a bike", "Where to buy a bike", "How to become a bike instructor"], "A", "propósito", "Cómo funciona el servicio de bicicletas compartidas."),
      q("e7-r-170", "How do users unlock a bike?", ["By using a key", "By scanning a code", "By calling a number", "By paying at the station"], "B", "detalle", "Escaneando el código."),
      q("e7-r-171", "How much would a member pay for a 45-minute ride?", ["$2", "$1", "$3", "Nothing"], "B", "inferencia", "30 minutos gratis + un bloque de 15 minutos a $1."),
      q("e7-r-172", "What will happen if a bike is not returned to a station?", ["The account will be closed.", "A fee will be charged.", "The bike will be locked.", "The membership will be canceled."], "B", "paráfrasis", "Se cobra un cargo de $25."),
    ]),
    reading("e7-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: All Staff\nFrom: Office Manager\nSubject: Recycling\n\nWe are introducing a new recycling system next week. — [1] — Blue bins will be for paper, and green bins will be for plastic and cans. — [2] — Please do not put food waste in either bin. — [3] — Bins will be emptied every Tuesday and Friday. — [4] —"),
    ], [
      q("e7-r-173", "What is the memo about?", ["An office cleaning service", "A change in lunch hours", "A new recycling system", "New office furniture"], "C", "tema", "Un nuevo sistema de reciclaje."),
      q("e7-r-174", "What should be put in the blue bins?", ["Paper", "Plastic", "Cans", "Food waste"], "A", "detalle", "Los azules son para papel."),
      q("e7-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"A separate container for food will be placed in the kitchen.\"", POSITIONS, "C", "insertar oración", "Sigue a la instrucción de no tirar comida en los contenedores: posición [3]."),
    ]),

    reading("e7-p7-11", "Questions refer to the following menu and e-mail.", [
      psg("Menu", "**Golden Spoon Catering — Lunch Platters**\n| Platter | Serves | Price\n| Sandwich platter | 10 | $85\n| Salad platter | 10 | $70\n| Hot pasta platter | 10 | $95\n| Fruit platter | 10 | $50\n\nOrders over $250 receive free delivery. Orders must be placed 48 hours in advance."),
      psg("E-mail", "Hello,\n\nI'd like to order lunch for a meeting of 20 people on Thursday at noon. Please send two sandwich platters and one hot pasta platter. We'll also need plates and napkins.\n\nThanks,\nRuth Akers, Office Coordinator",
        ["To: orders@goldenspoon.com", "From: Ruth Akers", "Date: Monday"]),
    ], [
      q("e7-r-176", "How much will Ms. Akers's food order cost?", ["$265", "$180", "$255", "$285"], "A", "cruzar textos", "2 × $85 + $95 = $265."),
      q("e7-r-177", "What is suggested about the delivery?", ["It will be free.", "It will arrive on Monday.", "It will cost extra.", "It will be late."], "A", "cruzar textos", "El pedido supera los $250: entrega gratis."),
      q("e7-r-178", "Why was the order placed in time?", ["It was sent by phone instead of e-mail.", "It was sent more than 48 hours before the meeting.", "It was paid for completely in advance.", "It was a repeat of a regular weekly order."], "B", "cruzar textos", "Lo pidió el lunes para el jueves."),
      q("e7-r-179", "What else does Ms. Akers request?", ["A dessert platter", "Drinks", "Plates and napkins", "A waiter"], "C", "detalle", "Platos y servilletas."),
      q("e7-r-180", "How many people will attend the meeting?", ["20", "10", "30", "25"], "A", "detalle", "Una reunión de 20 personas."),
    ]),
    reading("e7-p7-12", "Questions refer to the following job advertisement and e-mail.", [
      psg("Advertisement", "**Hiring: Hotel Front Desk Agent — Seaside Resort**\nFull-time position. Responsibilities include checking guests in and out, answering phone calls, and handling reservations. Requirements: at least one year of customer service experience and the ability to work weekends. Speaking a second language is a plus. Send your résumé to hr@seasideresort.com by May 20."),
      psg("E-mail", "Dear Hiring Manager,\n\nI am applying for the front desk agent position. For the past two years, I have worked as a cashier at a busy supermarket, where I helped hundreds of customers each day. I am fluent in English and Korean, and I am available to work any day of the week.\n\nMy résumé is attached.\n\nSincerely,\nJin Park",
        ["To: hr@seasideresort.com", "From: Jin Park", "Date: May 15"]),
    ], [
      q("e7-r-181", "What is NOT a responsibility of the position?", ["Answering phone calls", "Cleaning guest rooms", "Handling reservations", "Checking guests in"], "B", "NOT question", "La limpieza de cuartos no se menciona."),
      q("e7-r-182", "How does Mr. Park meet the experience requirement?", ["He studied hotel management.", "He has worked at a hotel.", "He worked as a cashier for two years.", "He works at a call center."], "C", "cruzar textos", "Dos años de cajero atendiendo clientes."),
      q("e7-r-183", "What is indicated about Mr. Park?", ["He prefers part-time work.", "He lives near the resort.", "He has managed a team.", "He can work weekends."], "D", "cruzar textos", "Puede trabajar cualquier día de la semana."),
      q("e7-r-184", "What will most likely give Mr. Park an advantage?", ["His university degree", "His computer skills", "His driving license", "His knowledge of Korean"], "D", "cruzar textos", "Hablar un segundo idioma es una ventaja."),
      q("e7-r-185", "What is suggested about Mr. Park's application?", ["It was sent before the deadline.", "It did not include a résumé.", "It was sent late.", "It was sent by mail."], "A", "cruzar textos", "La envió el 15 de mayo; la fecha límite era el 20."),
    ]),
    reading("e7-p7-13", "Questions refer to the following invitation, e-mail, and schedule.", [
      psg("Invitation", "**You're Invited: Brightwater Tech Open House**\nSaturday, October 5, 10 A.M.–3 P.M.\nTour our new headquarters, meet our engineers, and try our latest products. Light refreshments will be served. Please register by September 30 so we can prepare name badges."),
      psg("E-mail", "Hi Sam,\n\nI've registered both of us for the Brightwater open house. I'd especially like to see the product demonstration, since we're thinking of buying their scheduling software. I can't get there until 1 P.M. because of my son's soccer game, though.\n\nSee you there,\nNadia",
        ["To: Sam Torres", "From: Nadia Petrov", "Date: September 26"]),
      psg("Schedule", "**Open House Program**\n10:00 Welcome talk\n11:00 Building tour\n12:00 Product demonstration: scheduling software\n1:30 Product demonstration: scheduling software (repeat)\n2:30 Question-and-answer session with engineers"),
    ], [
      q("e7-r-186", "What is the purpose of the invitation?", ["To invite people to visit a company", "To announce a product sale", "To recruit engineers", "To promote a soccer game"], "A", "propósito", "Una jornada de puertas abiertas."),
      q("e7-r-187", "What is suggested about Ms. Petrov's registration?", ["It was made after the deadline passed.", "It was canceled by Mr. Torres.", "It was made before the deadline.", "It included a ticket for her son."], "C", "cruzar textos", "Escribió el 26 de septiembre; la fecha límite era el 30."),
      q("e7-r-188", "Why is Ms. Petrov interested in the event?", ["She is an engineer.", "She wants to work at Brightwater.", "Her company may buy some software.", "She wants to see the building."], "C", "detalle", "Están pensando en comprar su software."),
      q("e7-r-189", "What time will Ms. Petrov most likely see the product demonstration?", ["1:30", "12:00", "11:00", "2:30"], "A", "cruzar textos", "Llega a la 1:00, así que verá la repetición de la 1:30."),
      q("e7-r-190", "What will be provided at the event?", ["Free software", "Parking passes", "A full lunch", "Light refreshments"], "D", "detalle", "Refrigerios ligeros."),
    ]),
    reading("e7-p7-14", "Questions refer to the following notice, e-mail, and receipt.", [
      psg("Notice", "**Elmwood Dry Cleaners — Summer Special**\nJuly 1–31: 20% off all dry cleaning. Same-day service available for items dropped off before 9 A.M. (additional $5). Items not picked up within 30 days will be donated to charity."),
      psg("E-mail", "Hi Ben,\n\nCould you take my gray suit to Elmwood Dry Cleaners on your way to work tomorrow? I need it for a job interview on Friday evening. Please make sure you get there before 9 so it's ready the same day. Thanks!\n\nMaya",
        ["To: Ben Cho", "From: Maya Cho", "Date: July 17"]),
      psg("Receipt", "**Elmwood Dry Cleaners**\nDate: July 18 — Drop-off 8:40 A.M.\nItem: men's suit (gray)\nDry cleaning: $20.00\nSummer discount: −$4.00\nSame-day service: $5.00\nTotal: $21.00\nReady: July 18, 5 P.M."),
    ], [
      q("e7-r-191", "Why does Ms. Cho need her suit?", ["For a wedding", "For a job interview", "For a business trip", "For a dinner party"], "B", "detalle", "Una entrevista de trabajo el viernes."),
      q("e7-r-192", "Why did Mr. Cho go to the dry cleaners before 9 A.M.?", ["To get same-day service", "To avoid a line", "To donate some clothes", "To get a discount"], "A", "cruzar textos", "El servicio el mismo día es para entregas antes de las 9."),
      q("e7-r-193", "What is indicated on the receipt?", ["The summer discount was applied.", "The suit was donated.", "The service was free.", "The suit needed repairs."], "A", "cruzar textos", "Descuento de verano: −$4.00 (20 %)."),
      q("e7-r-194", "When will the suit be ready?", ["July 17 at 9 A.M.", "July 19 in the morning", "July 18 at 5 P.M.", "Friday evening"], "C", "detalle", "Ready: July 18, 5 P.M."),
      q("e7-r-195", "What will happen to items that are not picked up within 30 days?", ["They will be sold.", "They will be thrown away.", "They will be given to charity.", "They will be returned by mail."], "C", "paráfrasis", "Se donarán a la caridad."),
    ]),
    reading("e7-p7-15", "Questions refer to the following article, e-mail, and form.", [
      psg("Article", "**Lakeside Marathon Opens Registration**\nRegistration for the Lakeside Marathon on September 14 is now open. Runners can choose the full marathon (42 km), the half marathon (21 km), or a 10 km fun run. Fees are $80, $50, and $25, respectively. This year, runners who register before June 30 will receive a free running shirt. All money raised will support the city's children's hospital."),
      psg("E-mail", "Hi Leo,\n\nI just signed up for the race! I'm not ready for the full marathon yet, but I've been training for the half. Why don't you join me? You could do the fun run if you don't want to go too far.\n\nCarmen",
        ["To: Leo Grant", "From: Carmen Diaz", "Date: June 22"]),
      psg("Form", "**Lakeside Marathon Registration**\nName: Leo Grant\nRace: 10 km fun run\nFee paid: $25\nT-shirt size: Large\nDate: July 3"),
    ], [
      q("e7-r-196", "Who will benefit from the money raised?", ["A local running club", "A park near the lake", "A children's hospital", "A public elementary school"], "C", "detalle", "El hospital infantil de la ciudad."),
      q("e7-r-197", "How much did Ms. Diaz most likely pay?", ["$80", "$50", "$25", "Nothing"], "B", "cruzar textos", "Se inscribió en el medio maratón: $50."),
      q("e7-r-198", "What is suggested about Ms. Diaz?", ["She has run many marathons.", "She will run with Mr. Grant every day.", "She works at a hospital.", "She will receive a free shirt."], "D", "cruzar textos", "Se inscribió el 22 de junio, antes del 30."),
      q("e7-r-199", "What is true about Mr. Grant?", ["He followed Ms. Diaz's suggestion.", "He paid $50.", "He registered before Ms. Diaz.", "He chose the full marathon."], "A", "cruzar textos", "Eligió la carrera de 10 km que ella le sugirió."),
      q("e7-r-200", "Why will Mr. Grant probably NOT receive a free shirt?", ["He chose the shortest race.", "He did not give a shirt size.", "He registered after June 30.", "He paid the lowest fee."], "C", "cruzar textos", "Se inscribió el 3 de julio."),
    ]),
  ],
};
