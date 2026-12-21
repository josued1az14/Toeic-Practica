import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 3 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam3Reading: Test = {
  id: "exam3-reading",
  title: "Examen 3 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e3-p5", [
      q("e3-r-101", "The sales team ------- its target for the third quarter in a row.", ["exceeded", "exceed", "exceeding", "to exceed"], "A", "tiempos verbales", "Acción terminada en el pasado → exceeded."),
      q("e3-r-102", "Please keep your receipt ------- you need to return the item.", ["so that", "in case", "even though", "as well as"], "B", "conectores", "Por si acaso necesitas devolverlo → in case."),
      q("e3-r-103", "Ms. Liang is ------- qualified for the position of finance director.", ["high", "higher", "highly", "height"], "C", "tipos de palabra", "Modifica al adjetivo qualified → adverbio: highly."),
      q("e3-r-104", "The new branch office is located ------- the bank and the post office.", ["among", "within", "along", "between"], "D", "preposiciones", "Entre dos lugares → between."),
      q("e3-r-105", "All employees must complete the online safety course ------- the end of June.", ["until", "by", "since", "during"], "B", "preposiciones", "Fecha límite → by. Until expresa duración, no límite."),
      q("e3-r-106", "The ------- of the new software has reduced processing time by half.", ["introduce", "introduced", "introductory", "introduction"], "D", "tipos de palabra", "Después de 'the' y antes de 'of' va un sustantivo: introduction."),
      q("e3-r-107", "Mr. Barros asked his assistant to ------- the meeting for Thursday.", ["arranges", "arranging", "arrange", "arranged"], "C", "formas verbales", "Ask someone to + forma base → arrange."),
      q("e3-r-108", "Neither the director ------- the managers were informed of the change.", ["nor", "or", "and", "but"], "A", "conectores", "Neither... nor."),
      q("e3-r-109", "The hotel's restaurant is popular ------- both guests and local residents.", ["of", "at", "with", "for"], "C", "preposiciones", "Popular with someone = popular entre alguien."),
      q("e3-r-110", "Our profits this year were ------- than we had predicted.", ["high", "higher", "highest", "highly"], "B", "comparativos", "'Than' pide comparativo: higher."),
      q("e3-r-111", "The conference room ------- by another team when we arrived.", ["was using", "has used", "uses", "was being used"], "D", "voz pasiva", "La sala estaba siendo usada → pasado continuo pasivo."),
      q("e3-r-112", "------- the delay, the shipment arrived in perfect condition.", ["Despite", "Although", "Because", "Unless"], "A", "conectores", "Seguido de sustantivo (the delay) y con contraste → despite."),
      q("e3-r-113", "The manager wants each report ------- in a different color.", ["highlight", "highlighting", "to highlighting", "highlighted"], "D", "formas verbales", "Want something + participio (que algo sea hecho) → highlighted."),
      q("e3-r-114", "Customers can track their orders ------- on our Web site.", ["easy", "easily", "ease", "easier"], "B", "tipos de palabra", "Modifica al verbo track → adverbio: easily."),
      q("e3-r-115", "The company will hire ------- staff to handle the busy season.", ["temporarily", "temporariness", "temporary", "tempo"], "C", "tipos de palabra", "Antes del sustantivo 'staff' → adjetivo: temporary."),
      q("e3-r-116", "By next March, Dr. Kwame ------- at the clinic for twenty years.", ["will have worked", "works", "has worked", "worked"], "A", "tiempos verbales", "Duración que se completará en un momento futuro → future perfect."),
      q("e3-r-117", "The board approved the budget ------- a few small changes.", ["beside", "upon", "toward", "with"], "D", "preposiciones", "Con algunos cambios → with."),
      q("e3-r-118", "Ms. Ortiz is the consultant ------- we hired to improve our logistics.", ["whose", "whom", "which", "what"], "B", "pronombres relativos", "Persona que funciona como objeto (we hired her) → whom."),
      q("e3-r-119", "The museum offers free ------- on the first Sunday of every month.", ["admission", "admit", "admitted", "admissible"], "A", "tipos de palabra", "Después del adjetivo 'free' va un sustantivo: admission (entrada)."),
      q("e3-r-120", "If the order ------- before noon, it will be delivered the same day.", ["placed", "will place", "is placed", "would be placed"], "C", "condicionales", "Primer condicional en pasiva: if + is placed, will en la otra parte."),
      q("e3-r-121", "Applicants should describe ------- experience in customer service.", ["their", "they", "them", "theirs"], "A", "pronombres", "Antes del sustantivo 'experience' → posesivo: their."),
      q("e3-r-122", "The renovation of the lobby is ------- complete.", ["near", "nearly", "nearest", "nearness"], "B", "tipos de palabra", "Casi completa → nearly (adverbio)."),
      q("e3-r-123", "The training session was so ------- that many people asked for a second one.", ["inform", "information", "informative", "informatively"], "C", "tipos de palabra", "So + adjetivo + that → informative."),
      q("e3-r-124", "We are pleased to ------- that our new store will open on May 3.", ["announcement", "announcing", "announced", "announce"], "D", "formas verbales", "Be pleased to + forma base → announce."),
      q("e3-r-125", "The director will be unavailable ------- the morning because of a client visit.", ["between", "throughout", "among", "beyond"], "B", "preposiciones", "Durante toda la mañana → throughout."),
      q("e3-r-126", "------- we receive your payment, we will ship your order.", ["As soon as", "In order to", "Because of", "In spite of"], "A", "conectores", "Seguido de oración completa y con sentido de tiempo → as soon as."),
      q("e3-r-127", "Visitors are requested to sign in ------- arriving at the front desk.", ["into", "onto", "upon", "within"], "C", "preposiciones", "Upon + -ing = al (hacer algo)."),
      q("e3-r-128", "The new policy applies to ------- employee in the company.", ["all", "many", "several", "every"], "D", "cuantificadores", "Con sustantivo singular (employee) → every."),
      q("e3-r-129", "Had the shipment arrived on time, we ------- the deadline.", ["would have met", "meet", "would meet", "will have met"], "A", "condicionales", "Tercer condicional invertido: had + participio → would have + participio."),
      q("e3-r-130", "The software update must be installed ------- to avoid security problems.", ["prompt", "promptly", "promptness", "prompted"], "B", "tipos de palabra", "Modifica al verbo be installed → adverbio: promptly."),
    ]),

    textCompletion("e3-p6-1",
      psg("E-mail",
        "Dear Mr. Hoffman,\n\nThank you for choosing Crestview Car Rentals for your trip to Denver. Your reservation for a midsize car from June 8 to June 12 has been {{1}}. You can pick up the car at our counter in the airport's arrivals hall.\n\n{{2}} Please bring your driver's license and the credit card you used to make the reservation. If you would like to add a second driver, he or she must also be present at the {{3}}.\n\nWe hope you have a {{4}} trip.\n\nCrestview Car Rentals",
        ["To: Paul Hoffman", "From: Crestview Car Rentals", "Subject: Reservation confirmed"]),
      [
        q("e3-r-131", undefined, ["confirm", "confirming", "confirmed", "confirmation"], "C", "voz pasiva", "Has been + participio → confirmed."),
        q("e3-r-132", undefined, ["Our company was founded in 1985.", "We also sell used cars.", "Denver is a popular destination.", "The counter is open twenty-four hours a day."], "D", "insertar oración", "Sigue hablando del mostrador donde recoge el carro."),
        q("e3-r-133", undefined, ["pick", "pickup", "picked", "picks"], "B", "tipos de palabra", "Después de 'the' va un sustantivo: pickup (la entrega del carro)."),
        q("e3-r-134", undefined, ["pleasantly", "pleasure", "please", "pleasant"], "D", "tipos de palabra", "Antes del sustantivo 'trip' → adjetivo: pleasant."),
      ]),
    textCompletion("e3-p6-2",
      psg("Notice",
        "Attention all staff:\n\nThe company cafeteria will be closed from August 4 to August 15 {{1}} new kitchen equipment is installed. During this period, a food truck will be parked in front of the main entrance from 11:30 A.M. to 2:00 P.M. {{2}}\n\nEmployees can also use their cafeteria cards at Lena's Café across the street, which has agreed to {{3}} them. We apologize for the inconvenience and look forward to {{4}} you in our improved cafeteria.\n\nFacilities Department",
        ["Notice"]),
      [
        q("e3-r-135", undefined, ["during", "because of", "while", "in order"], "C", "conectores", "Seguido de oración completa (new kitchen equipment is installed) → while."),
        q("e3-r-136", undefined, ["It will offer sandwiches, salads, and hot drinks.", "The cafeteria opened ten years ago.", "Please clean your desk before leaving.", "The parking lot will be repaved."], "A", "insertar oración", "Explica qué ofrecerá el camión de comida mencionado antes."),
        q("e3-r-137", undefined, ["except", "accept", "expect", "access"], "B", "vocabulario", "Aceptar las tarjetas → accept."),
        q("e3-r-138", undefined, ["serving", "serve", "served", "serves"], "A", "gerundio e infinitivo", "Look forward to + -ing → serving."),
      ]),
    textCompletion("e3-p6-3",
      psg("Article",
        "LAKEWOOD — Pinecrest Bakery, a family business that has served Lakewood for more than thirty years, will open its first shop outside the city next month. The new location, in the town of Fairhaven, will be {{1}} than the original store and will include a seating area for forty customers.\n\n\"Many of our customers {{2}} from Fairhaven every weekend,\" said owner Rosa Delgado. \"Now they won't have to make the trip.\" {{3}}\n\nThe bakery is currently hiring bakers and sales staff for the new shop. {{4}}, applicants should visit the bakery's Web site.",
        ["Pinecrest Bakery Expands"]),
      [
        q("e3-r-139", undefined, ["large", "largest", "larger", "largely"], "C", "comparativos", "'Than' pide comparativo: larger."),
        q("e3-r-140", undefined, ["driven", "to drive", "driving", "drive"], "D", "concordancia", "Presente simple con sujeto plural (many of our customers) → drive."),
        q("e3-r-141", undefined, ["The shop will offer the same breads and cakes as the original store.", "Fairhaven is known for its beaches.", "Ms. Delgado studied business in college.", "The original store closed last year."], "A", "insertar oración", "Sigue describiendo la nueva tienda. La última opción contradice el texto."),
        q("e3-r-142", undefined, ["Applying", "Applied", "To apply", "Application"], "C", "formas verbales", "Finalidad: to + verbo → para postularse."),
      ]),
    textCompletion("e3-p6-4",
      psg("Memo",
        "To: All Sales Representatives\nFrom: Nadia Rahman, Sales Director\n\nStarting next month, all expense reports must be submitted through the new online system {{1}} of on paper. The system will automatically check that each expense follows company policy, which should make the approval process much {{2}}.\n\nA short training video is available on the intranet. {{3}} If you have any questions after watching it, please contact Jonah Weeks in accounting, who {{4}} the system for the past two months.",
        ["Memo"]),
      [
        q("e3-r-143", undefined, ["rather", "except", "apart", "instead"], "D", "conectores", "Instead of = en lugar de."),
        q("e3-r-144", undefined, ["fast", "faster", "fastest", "fastly"], "B", "comparativos", "Much + comparativo → faster."),
        q("e3-r-145", undefined, ["Paper is expensive.", "Sales increased last quarter.", "It takes about ten minutes to watch.", "Our office will be closed on Friday."], "C", "insertar oración", "Sigue hablando del video de capacitación."),
        q("e3-r-146", undefined, ["tests", "has been testing", "tested", "will test"], "B", "tiempos verbales", "'For the past two months' pide present perfect (continuo)."),
      ]),

    reading("e3-p7-1", "Questions refer to the following text message.", [
      psg("Text message", "**From: Andre Silva (4:52 P.M.)**\nHi Mia, the client wants to see the revised floor plans tomorrow instead of Friday. Can you finish the changes tonight? I'll cover your shift at the front desk tomorrow morning if you need to come in late."),
    ], [
      q("e3-r-147", "Why did Mr. Silva send the message?", ["To cancel a meeting", "To ask for a day off", "To request new floor plans", "To report a schedule change"], "D", "propósito", "El cliente quiere ver los planos un día antes."),
      q("e3-r-148", "What does Mr. Silva offer to do?", ["Work in Mia's place", "Call the client", "Draw the plans himself", "Move the meeting to Friday"], "A", "paráfrasis", "'I'll cover your shift' = trabajar en su lugar."),
    ]),
    reading("e3-p7-2", "Questions refer to the following sign.", [
      psg("Sign", "**Visitor Parking**\nSpaces 1–20 are reserved for visitors to Bramwell Medical Center. Please display your visitor pass on the dashboard. Passes are available at the main reception desk. Vehicles without a pass may be towed at the owner's expense."),
    ], [
      q("e3-r-149", "Where can visitors get a pass?", ["From a machine in the parking lot", "At the main reception desk", "At the security office", "On the center's Web site"], "B", "detalle", "'Passes are available at the main reception desk.'"),
      q("e3-r-150", "What may happen to vehicles without a pass?", ["They may receive a warning.", "They may be charged a daily fee.", "They may be removed.", "They may be moved to space 20."], "C", "paráfrasis", "'May be towed' = pueden ser retirados (con grúa)."),
    ]),
    reading("e3-p7-3", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Nora Bell [10:15]**: Has anyone booked the van for Thursday's trade show?\n\n**Felix Tan [10:16]**: I tried, but it's already reserved by the design team.\n\n**Nora Bell [10:17]**: We have twelve boxes of samples to take.\n\n**Felix Tan [10:18]**: I'll ask if we can share it. They're only bringing a few posters."),
    ], [
      q("e3-r-151", "What problem do the writers have?", ["A vehicle is not available.", "Some samples are missing.", "A trade show was canceled.", "Some posters are damaged."], "A", "problema", "La camioneta ya está reservada por otro equipo."),
      q("e3-r-152", "At 10:17, why does Ms. Bell write, \"We have twelve boxes of samples to take\"?", ["To ask for help packing", "To complain about the design team", "To correct a number", "To stress that they need transportation"], "D", "intención", "Recalca que necesitan un vehículo para tantas cajas."),
    ]),
    reading("e3-p7-4", "Questions refer to the following advertisement.", [
      psg("Advertisement", "**Westside Language School**\nImprove your business English in just eight weeks! Our evening courses are taught by experienced instructors and focus on meetings, presentations, and e-mails. Classes are limited to ten students. Sign up before September 1 and receive a free textbook. Call 555-0193 or visit westsidelanguage.com."),
    ], [
      q("e3-r-153", "What is being advertised?", ["A translation service", "A bookstore", "English courses", "An online dictionary"], "C", "idea principal", "Cursos de inglés de negocios."),
      q("e3-r-154", "What is indicated about the classes?", ["They meet on weekends.", "They are small.", "They last one year.", "They are taught online."], "B", "paráfrasis", "'Limited to ten students' = grupos pequeños."),
      q("e3-r-155", "How can students receive a free book?", ["By bringing a friend", "By paying in cash", "By taking a test", "By registering early"], "D", "paráfrasis", "Inscribirse antes del 1 de septiembre = registrarse temprano."),
    ]),
    reading("e3-p7-5", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Ms. Grant,\n\nThank you for your interest in renting space at the Harbor Business Center. Unfortunately, the office you visited last week has just been rented by another company. — [1] — However, a similar office on the fifth floor will become available on October 1. — [2] — It is slightly smaller, but it has a view of the harbor and costs $200 less per month. — [3] — Please let me know if you would like to see it. — [4] —\n\nBest regards,\nLeo Martins, Leasing Manager",
        ["To: Alicia Grant", "From: Leo Martins", "Subject: Office space"]),
    ], [
      q("e3-r-156", "Why did Mr. Martins write to Ms. Grant?", ["To tell her an office is no longer available", "To ask her to pay a deposit for an office", "To confirm the details of a rental agreement", "To invite her to an event at the center"], "A", "propósito", "La oficina que vio ya se rentó."),
      q("e3-r-157", "What is suggested about the office on the fifth floor?", ["It is larger.", "It is less expensive.", "It is available now.", "It has no windows."], "B", "inferencia", "Cuesta 200 dólares menos al mes."),
      q("e3-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"I am available to show it to you any weekday afternoon.\"", POSITIONS, "D", "insertar oración", "Va al final, después de 'Please let me know if you would like to see it': posición [4]."),
    ]),
    reading("e3-p7-6", "Questions refer to the following invoice.", [
      psg("Invoice", "**Sunrise Printing · Invoice #7713**\nCustomer: Delta Event Planners\nBusiness cards (500) — $60\nEvent posters (25) — $175\nBanners (2) — $140\nDesign service — $0 (included for orders over $300)\nTotal: $375\nPayment due: within 30 days of delivery"),
    ], [
      q("e3-r-159", "How many posters did Delta Event Planners order?", ["2", "25", "60", "500"], "B", "detalle", "Event posters (25)."),
      q("e3-r-160", "Why was the design service free?", ["It was a first order.", "The customer used a coupon.", "The order was large enough.", "The design was simple."], "C", "inferencia", "Incluido en pedidos de más de $300; el total fue $375."),
      q("e3-r-161", "When must the invoice be paid?", ["Within a month after delivery", "Before the order is printed", "On the day of the event", "At the end of the year"], "A", "paráfrasis", "'Within 30 days of delivery.'"),
    ]),
    reading("e3-p7-7", "Questions refer to the following article.", [
      psg("Article", "Northfield's public bus service will begin using electric buses on three of its busiest routes this spring. The city purchased fifteen new buses with funds from a national clean-transport program. Officials say the buses will reduce fuel costs by about 40 percent and make the routes much quieter for nearby residents. Riders will also notice new features, including free Wi-Fi and USB charging ports at every seat. If the program is successful, the city plans to replace its entire fleet by 2032.", ["City Buses Go Electric"]),
    ], [
      q("e3-r-162", "What is the article mainly about?", ["A change in bus fares", "A new bus station", "A road construction project", "New buses for the city"], "D", "idea principal", "Autobuses eléctricos nuevos."),
      q("e3-r-163", "How did the city pay for the buses?", ["By raising fares", "With money from a national program", "With a loan from a bank", "With donations from residents"], "B", "detalle", "Con fondos de un programa nacional de transporte limpio."),
      q("e3-r-164", "What is NOT mentioned as a benefit of the new buses?", ["Lower fuel costs", "Less noise", "Faster travel times", "Charging ports"], "C", "NOT question", "No se dice que los viajes sean más rápidos."),
    ]),
    reading("e3-p7-8", "Questions refer to the following memo.", [
      psg("Memo", "To: All Employees\nFrom: Human Resources\nSubject: Volunteer day\n\nThis year's company volunteer day will take place on Friday, May 16. Employees may choose to help at the city food bank, plant trees in Riverside Park, or paint classrooms at Hillcrest Elementary School. Each activity will last from 9 A.M. to 3 P.M., and lunch will be provided. Participation is optional, and employees who volunteer will receive their regular pay for the day. To sign up, please complete the form on the intranet by May 2. Spaces at the school are limited to fifteen people."),
    ], [
      q("e3-r-165", "What is the purpose of the memo?", ["To announce a volunteer event", "To introduce a new policy on pay", "To invite employees to a party", "To request donations"], "A", "propósito", "Anuncia el día de voluntariado."),
      q("e3-r-166", "What is NOT one of the activities?", ["Helping at a food bank", "Planting trees", "Painting classrooms", "Cleaning a beach"], "D", "NOT question", "Limpiar una playa no se menciona."),
      q("e3-r-167", "What is indicated about volunteers?", ["They must work on Saturday.", "They will be paid as usual.", "They must bring their own lunch.", "They will receive a gift."], "B", "paráfrasis", "'Will receive their regular pay for the day.'"),
      q("e3-r-168", "Which activity has a limited number of places?", ["The school painting", "The tree planting", "The food bank", "All of the activities"], "A", "detalle", "'Spaces at the school are limited to fifteen people.'"),
    ]),
    reading("e3-p7-9", "Questions refer to the following letter.", [
      psg("Letter", "Dear Ms. Novak,\n\nI am writing to thank you for the excellent service your team provided at our company's anniversary dinner on April 12. Our guests were impressed by the food, especially the grilled salmon, and several asked for the name of your company.\n\nI was also grateful for how quickly your staff responded when we realized we had twenty more guests than expected. They added tables and adjusted the menu in less than an hour without any problems.\n\nWe will certainly use your services again for our holiday party in December. Please send me information about your winter menus when they are ready.\n\nSincerely,\nGareth Lyons, Office Manager, Brightline Consulting"),
    ], [
      q("e3-r-169", "Why did Mr. Lyons write the letter?", ["To complain about a dinner", "To ask for a refund", "To express his thanks", "To cancel an event"], "C", "propósito", "Agradece el excelente servicio."),
      q("e3-r-170", "What does Mr. Lyons say about the guests?", ["Many arrived late.", "Most did not like the salmon.", "They preferred a different menu.", "Some asked about the caterer."], "D", "paráfrasis", "Varios preguntaron el nombre de la empresa de banquetes."),
      q("e3-r-171", "What problem occurred during the event?", ["A dish was not available.", "The tables were too small.", "More people came than planned.", "The dinner started late."], "C", "paráfrasis", "Llegaron veinte invitados más de lo previsto."),
      q("e3-r-172", "What does Mr. Lyons request?", ["Details about seasonal menus", "A discount on the next event", "A list of staff members", "Photos from the dinner"], "A", "paráfrasis", "Información sobre los menús de invierno = menús de temporada."),
    ]),
    reading("e3-p7-10", "Questions refer to the following product description.", [
      psg("Product description", "**TravelPro 40 Backpack**\nDesigned for business travelers, the TravelPro 40 meets the carry-on size limits of most airlines. — [1] — A padded compartment holds laptops up to 16 inches, and a separate pocket keeps chargers and cables organized. — [2] — The water-resistant material protects your belongings in light rain. — [3] — Every TravelPro bag comes with a five-year warranty. — [4] —"),
    ], [
      q("e3-r-173", "Who is the product mainly designed for?", ["University students who carry books", "People who travel for work", "Hikers who walk long distances", "Photographers with heavy equipment"], "B", "paráfrasis", "'Designed for business travelers.'"),
      q("e3-r-174", "What is indicated about the backpack?", ["It is completely waterproof in heavy rain.", "It has room for two laptops at once.", "It is sold only on the company's Web site.", "It can be taken on most airplanes as hand luggage."], "D", "paráfrasis", "Cumple los límites de equipaje de mano de la mayoría de las aerolíneas."),
      q("e3-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"If any part breaks during that time, we will repair or replace it for free.\"", POSITIONS, "D", "insertar oración", "«That time» se refiere a la garantía de cinco años, que se menciona justo antes: posición [4]."),
    ]),

    reading("e3-p7-11", "Questions refer to the following notice and e-mail.", [
      psg("Notice", "**Glenwood Community Center · Room Rentals**\n| Room | Capacity | Price per hour\n| Garden Room | 20 people | $30\n| Oak Hall | 60 people | $55\n| Main Auditorium | 200 people | $120\n\nAll rooms include chairs, tables, and Wi-Fi. A projector can be added for $15 per hour. Rentals must be booked at least two weeks in advance."),
      psg("E-mail", "Hello,\n\nI'd like to rent a room for our company's training workshop on Saturday, March 22, from 9 A.M. to 1 P.M. We are expecting about 45 participants, and we will need a projector for the presentations. Please let me know if a room is available.\n\nThank you,\nIsabel Ferreira, Lumen Software",
        ["To: rentals@glenwoodcc.org", "From: Isabel Ferreira", "Date: February 28"]),
    ], [
      q("e3-r-176", "What is included in all room rentals?", ["A projector", "Lunch", "Wi-Fi", "A technician"], "C", "detalle", "'All rooms include chairs, tables, and Wi-Fi.'"),
      q("e3-r-177", "Which room will Ms. Ferreira most likely rent?", ["Garden Room", "Oak Hall", "Main Auditorium", "None of the rooms"], "B", "cruzar textos", "45 personas: no caben en el Garden Room (20); Oak Hall tiene capacidad para 60."),
      q("e3-r-178", "How much will the room and projector cost per hour?", ["$45", "$55", "$70", "$135"], "C", "cruzar textos", "Oak Hall $55 + proyector $15 = $70 por hora."),
      q("e3-r-179", "What is suggested about Ms. Ferreira's request?", ["It was sent early enough.", "It was sent too late.", "It is for a weekday.", "It does not include a date."], "A", "cruzar textos", "Escribió el 28 de febrero para el 22 de marzo: más de dos semanas de anticipación."),
      q("e3-r-180", "What does Ms. Ferreira's company most likely do?", ["Rent rooms", "Organize concerts", "Sell projectors", "Develop software"], "D", "inferencia", "Firma como empleada de Lumen Software."),
    ]),
    reading("e3-p7-12", "Questions refer to the following article and review.", [
      psg("Article", "RIVERTON — The Blue Kettle, a new tea house on Market Street, opened last week. Owner Hana Mori, who lived in Kyoto for ten years, serves more than forty kinds of tea along with homemade pastries. The tea house is open from 8 A.M. to 6 P.M., Tuesday through Sunday. Ms. Mori also plans to offer tea-tasting classes on Sunday afternoons starting next month.", ["New Tea House Opens"]),
      psg("Review", "★★★★☆\nI visited the Blue Kettle on a Monday after reading about it in the Riverton Gazette, only to find it closed! I went back the next day and was not disappointed. The green tea was excellent, and the owner explained the different kinds very patiently. The pastries were a little expensive, but delicious. I've already signed up for the class next month.\n— Tomás R."),
    ], [
      q("e3-r-181", "What is indicated about Ms. Mori?", ["She lived abroad for many years.", "She owns several restaurants.", "She writes for a newspaper.", "She teaches cooking classes."], "A", "detalle", "Vivió diez años en Kioto."),
      q("e3-r-182", "Why was the Blue Kettle closed when Tomás first visited?", ["It was being renovated.", "It does not open on Mondays.", "It had not opened yet.", "It closed early that day."], "B", "cruzar textos", "Abre de martes a domingo; él fue un lunes."),
      q("e3-r-183", "What did Tomás like about his visit?", ["The low prices", "The large seating area", "The music", "The owner's explanations"], "D", "detalle", "La dueña le explicó con paciencia los tipos de té."),
      q("e3-r-184", "What is suggested about Tomás?", ["He works at the Riverton Gazette.", "He prefers coffee to tea.", "He will attend a tea-tasting class.", "He has visited Kyoto."], "C", "cruzar textos", "Se inscribió en la clase del próximo mes: las catas de té de los domingos."),
      q("e3-r-185", "In the review, the word \"patiently\" is closest in meaning to", ["quickly", "calmly", "briefly", "loudly"], "B", "sinónimo", "Con paciencia = con calma."),
    ]),
    reading("e3-p7-13", "Questions refer to the following e-mails and schedule.", [
      psg("E-mail", "Hi Theo,\n\nOur team from the Madrid office arrives next Monday for the product training. Could you arrange airport pickup for them? Their flight lands at 2:40 P.M. on Monday, and there are six people. They'll be staying at the Parkside Hotel.\n\nThanks,\nCarmen",
        ["To: Theo Brandt", "From: Carmen Ruiz", "Date: May 7"]),
      psg("Schedule", "**Parkside Hotel · Free Airport Shuttle**\n| Leaves airport | Arrives hotel\n| 1:30 P.M. | 2:10 P.M.\n| 3:30 P.M. | 4:10 P.M.\n| 5:30 P.M. | 6:10 P.M.\nThe shuttle seats eight passengers. Reservations are required for groups of more than four."),
      psg("E-mail", "Hi Carmen,\n\nI've reserved six seats on the hotel shuttle for the Madrid team. That will give them almost an hour to collect their bags after landing. I also told the hotel they'll be arriving together, so their rooms will be ready.\n\nTheo",
        ["To: Carmen Ruiz", "From: Theo Brandt", "Date: May 8"]),
    ], [
      q("e3-r-186", "Why is the Madrid team traveling?", ["To attend a training", "To open a new office", "To meet a client", "To attend a conference"], "A", "propósito", "Vienen para la capacitación del producto."),
      q("e3-r-187", "Which shuttle will the team most likely take?", ["1:30 P.M.", "5:30 P.M.", "None of them", "3:30 P.M."], "D", "cruzar textos", "Aterrizan 2:40; Theo dice que tendrán casi una hora: el de las 3:30."),
      q("e3-r-188", "Why did Mr. Brandt make a reservation?", ["The shuttle is not free.", "The hotel requires it for all guests.", "The group has more than four people.", "The flight arrives late at night."], "C", "cruzar textos", "Se requiere reservación para grupos de más de cuatro; son seis."),
      q("e3-r-189", "When will the team most likely arrive at the hotel?", ["2:10 P.M.", "4:10 P.M.", "6:10 P.M.", "2:40 P.M."], "B", "cruzar textos", "El transporte de las 3:30 llega a las 4:10."),
      q("e3-r-190", "What did Mr. Brandt tell the hotel?", ["The guests need an extra room.", "The guests will pay for the shuttle.", "The guests will arrive on Tuesday.", "The guests will arrive at the same time."], "D", "paráfrasis", "'They'll be arriving together.'"),
    ]),
    reading("e3-p7-14", "Questions refer to the following job posting, résumé summary, and e-mail.", [
      psg("Job posting", "**Event Coordinator — Summit Hotels**\nResponsibilities: plan conferences and weddings, manage budgets, and work with suppliers. Requirements: at least three years of event-planning experience and excellent communication skills. Knowledge of a second language is an advantage. The position is based in Chicago, with occasional travel."),
      psg("Résumé summary", "**Priya Nair**\nEvent planner, Lakeside Conference Center (2021–present): organized more than sixty corporate events per year.\nAssistant planner, Bloom Weddings (2019–2021).\nLanguages: English, Hindi, Spanish.\nCurrently lives in Milwaukee; willing to relocate."),
      psg("E-mail", "Dear Ms. Nair,\n\nThank you for applying for the Event Coordinator position. We were impressed by your experience with corporate events and your language skills. We would like to invite you to an interview at our Chicago office on June 3 at 11 A.M. We will reimburse your travel costs.\n\nBest regards,\nOliver Grant, Human Resources, Summit Hotels",
        ["To: Priya Nair", "From: Oliver Grant", "Date: May 20"]),
    ], [
      q("e3-r-191", "What is a requirement for the position?", ["A degree in hotel management", "Knowledge of two languages", "Three years of experience", "A driver's license"], "C", "detalle", "Al menos tres años de experiencia."),
      q("e3-r-192", "How does Ms. Nair meet the requirement for experience?", ["She has worked in event planning since 2019.", "She studied event management in college.", "She has managed a hotel for several years.", "She has worked at hotels in Chicago."], "A", "cruzar textos", "Trabaja en eventos desde 2019: más de tres años."),
      q("e3-r-193", "What qualification of Ms. Nair's is an advantage but not required?", ["Organizing wedding receptions", "Speaking several languages", "Managing large event budgets", "Living close to the city of Chicago"], "B", "cruzar textos", "El segundo idioma es una ventaja; ella habla tres."),
      q("e3-r-194", "What is suggested about the interview?", ["Ms. Nair will travel from Milwaukee for it.", "It will take place online by video call.", "It will be held at an office in Milwaukee.", "It has been postponed until next month."], "A", "cruzar textos", "Vive en Milwaukee y la entrevista es en Chicago; le pagarán el viaje."),
      q("e3-r-195", "In the e-mail, the word \"reimburse\" is closest in meaning to", ["reduce", "pay back", "calculate", "book"], "B", "sinónimo", "Reimburse = devolver el dinero."),
    ]),
    reading("e3-p7-15", "Questions refer to the following advertisement, form, and e-mail.", [
      psg("Advertisement", "**Brightway Cleaning Services**\nOffice cleaning for businesses of all sizes.\nWeekly plan: $220 per month\nTwice-weekly plan: $400 per month\nDaily plan (Monday–Friday): $850 per month\nNew customers who sign a one-year contract receive their first month free."),
      psg("Form", "**Service Request**\nCompany: Vega Architects\nOffice size: 12 employees, 2 floors\nPreferred plan: Twice-weekly\nPreferred days: Tuesday and Friday evenings\nContract length: 1 year\nStart date: September 1"),
      psg("E-mail", "Dear Ms. Vega,\n\nThank you for choosing Brightway. Your contract begins on September 1. Unfortunately, our team is not available on Friday evenings in your area, so we have scheduled your second cleaning for Thursday evenings instead. Please let me know if this is acceptable. Your first invoice will be sent in early October.\n\nSincerely,\nMalik Owens, Customer Service",
        ["To: Lucia Vega", "From: Malik Owens"]),
    ], [
      q("e3-r-196", "How much will Vega Architects normally pay each month?", ["$220", "$400", "$850", "$0"], "B", "cruzar textos", "Eligió el plan de dos veces por semana: $400 al mes."),
      q("e3-r-197", "Why will Vega Architects receive its first invoice in October?", ["It paid in advance.", "Its service starts in October.", "It signed a one-year contract.", "It used a discount code."], "C", "cruzar textos", "Los clientes nuevos con contrato de un año no pagan el primer mes (septiembre)."),
      q("e3-r-198", "What change does Mr. Owens propose?", ["A different plan", "A later start date", "A higher price", "A different cleaning day"], "D", "paráfrasis", "Cambiar el viernes por el jueves."),
      q("e3-r-199", "What is indicated about Vega Architects' office?", ["It has fifty employees.", "It is on two floors.", "It is cleaned every day.", "It is in a shopping center."], "B", "detalle", "El formulario indica que la oficina ocupa dos pisos (2 floors)."),
      q("e3-r-200", "On which days will the office most likely be cleaned?", ["Tuesday and Friday", "Monday and Friday", "Tuesday and Thursday", "Every weekday"], "C", "cruzar textos", "Pidió martes y viernes; el viernes se cambia por jueves."),
    ]),
  ],
};
