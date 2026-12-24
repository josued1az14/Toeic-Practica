import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 2 · Reading. Material inédito. Distribución de ETS: Part 5 = 30, Part 6 = 16 (4 textos),
 * Part 7 = 54 (10 textos individuales con 29 preguntas + 2 dobles y 3 triples con 5 preguntas cada uno).
 */
export const exam2Reading: Test = {
  id: "exam2-reading",
  title: "Examen 2 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e2-p5", [
      q("e2-r-101", "The company ------- its annual sales conference in Miami every spring.", ["hold", "holding", "holds", "to hold"], "C", "concordancia", "Sujeto singular (the company) en presente → holds."),
      q("e2-r-102", "Mr. Fischer has worked at the firm ------- 2015.", ["for", "since", "from", "during"], "B", "preposiciones", "Punto de inicio con present perfect → since."),
      q("e2-r-103", "Please read the instructions ------- before installing the software.", ["careful", "carefully", "care", "carefulness"], "B", "tipos de palabra", "Modifica al verbo read → adverbio."),
      q("e2-r-104", "The new branch will be managed by ------- with ten years of experience.", ["anyone", "someone", "everyone", "no one"], "B", "pronombres", "Una persona concreta (alguien) → someone."),
      q("e2-r-105", "Our ------- to customer satisfaction has made us a market leader.", ["commitment", "committed", "committing", "commit"], "A", "tipos de palabra", "Después de 'our' va un sustantivo: commitment."),
      q("e2-r-106", "The meeting was canceled ------- the manager was ill.", ["because of", "despite", "because", "so that"], "C", "conectores", "Va una oración completa (the manager was ill) → because."),
      q("e2-r-107", "This is the ------- proposal we have received so far.", ["strong", "stronger", "strongest", "more strong"], "C", "comparativos", "'So far' y 'the' piden superlativo."),
      q("e2-r-108", "Employees who wish to attend the seminar should ------- by Thursday.", ["registers", "registration", "registered", "register"], "D", "formas verbales", "Modal + forma base."),
      q("e2-r-109", "The building's ------- was delayed by several weeks of rain.", ["construct", "constructive", "constructively", "construction"], "D", "tipos de palabra", "Después del posesivo va un sustantivo."),
      q("e2-r-110", "Ms. Abe will ------- the team while Mr. Ruiz is on leave.", ["supervise", "supervisor", "supervision", "supervisory"], "A", "formas verbales", "Will + verbo base."),
      q("e2-r-111", "Visitors are asked to turn off their phones ------- the performance.", ["during", "when", "since", "while"], "A", "preposiciones", "Con un sustantivo (the performance) → during."),
      q("e2-r-112", "The products are tested ------- to ensure they meet safety standards.", ["regular", "regularity", "regularly", "regulate"], "C", "tipos de palabra", "Modifica al verbo → adverbio."),
      q("e2-r-113", "The accounting team ------- the audit by the time the director returns.", ["will have finished", "finished", "finishes", "has finished"], "A", "tiempos verbales", "Acción terminada antes de un momento futuro → future perfect."),
      q("e2-r-114", "We received ------- applications for the internship than last year.", ["much", "most", "more", "many"], "C", "comparativos", "'Than' pide comparativo: more."),
      q("e2-r-115", "The front desk staff were extremely ------- when our flight was canceled.", ["help", "helping", "helpfully", "helpful"], "D", "tipos de palabra", "Después de 'were extremely' → adjetivo."),
      q("e2-r-116", "------- you need further information, please contact our office.", ["Would", "Should", "Unless", "Whether"], "B", "inversión", "'Should you need' = if you need (inversión formal)."),
      q("e2-r-117", "The board approved the plan ------- some members had concerns.", ["although", "however", "despite", "because of"], "A", "conectores", "Va una oración completa y hay contraste → although."),
      q("e2-r-118", "All employees are ------- to attend the safety training.", ["require", "requirement", "requiring", "required"], "D", "voz pasiva", "Be required to = estar obligado a."),
      q("e2-r-119", "The marketing campaign was ------- successful that it was extended for another month.", ["such", "so", "too", "very"], "B", "conectores", "So + adjetivo + that."),
      q("e2-r-120", "Mr. Tan prefers to handle client complaints -------.", ["himself", "his", "he", "him"], "A", "pronombres", "Él mismo → himself."),
      q("e2-r-121", "The warehouse is located ------- the train station and the highway.", ["among", "through", "between", "across"], "C", "preposiciones", "Entre dos cosas → between."),
      q("e2-r-122", "The museum's new exhibit has attracted ------- 20,000 visitors in its first week.", ["near", "nearest", "nearly", "nearness"], "C", "tipos de palabra", "Casi → nearly (adverbio antes de un número)."),
      q("e2-r-123", "The proposal ------- by the committee next Tuesday.", ["will be discussed", "discusses", "will discuss", "is discussing"], "A", "voz pasiva", "La propuesta no discute; será discutida."),
      q("e2-r-124", "Ms. Silva is responsible ------- training new sales staff.", ["of", "to", "for", "with"], "C", "preposiciones", "Responsible for."),
      q("e2-r-125", "The ------- of the new software will take place over the weekend.", ["install", "installation", "installer", "installed"], "B", "tipos de palabra", "Después de 'the' y antes de 'of' → sustantivo."),
      q("e2-r-126", "Had we known about the delay, we ------- the meeting.", ["would postpone", "will postpone", "postponed", "would have postponed"], "D", "condicionales", "Tercer condicional invertido: had + participio → would have + participio."),
      q("e2-r-127", "The firm hired a consultant to make its operations more -------.", ["efficiently", "efficiencies", "efficiency", "efficient"], "D", "tipos de palabra", "Make + objeto + adjetivo."),
      q("e2-r-128", "Applicants must have ------- a degree in engineering or five years of experience.", ["either", "neither", "both", "whether"], "A", "conectores", "Either... or: una de las dos condiciones."),
      q("e2-r-129", "Sales have increased ------- since the new store opened.", ["significantly", "significant", "significance", "signify"], "A", "tipos de palabra", "Modifica al verbo increased → adverbio."),
      q("e2-r-130", "The client asked that the report ------- in Spanish as well.", ["is written", "will be written", "writes", "be written"], "D", "subjuntivo", "Después de ask that → be + participio."),
    ]),

    textCompletion("e2-p6-1",
      psg("E-mail",
        "Dear Mr. Novak,\n\nThank you for your order from Greenleaf Office Furniture. We are writing to let you know that the standing desk you ordered is temporarily {{1}}. A new shipment is expected to arrive at our warehouse on October 12.\n\n{{2}} If you prefer, you may cancel the order and receive a full refund. {{3}}, you can choose a similar model that is available now at the same price.\n\nPlease reply to this e-mail to let us know how you would like to {{4}}.\n\nCustomer Service, Greenleaf",
        ["To: Daniel Novak", "From: Greenleaf Customer Service", "Subject: Your order #55190"]),
      [
        q("e2-r-131", undefined, ["available", "unavailability", "unavailably", "unavailable"], "D", "tipos de palabra", "Después de 'is temporarily' → adjetivo; por el contexto, no disponible."),
        q("e2-r-132", undefined, ["The desk was delivered yesterday.", "Our warehouse is closed permanently.", "Your payment was declined.", "We will ship your desk as soon as it arrives."], "D", "insertar oración", "Explica qué pasará cuando llegue el envío; las demás contradicen el texto."),
        q("e2-r-133", undefined, ["Alternatively", "Similarly", "Therefore", "As a result"], "A", "conectores", "Ofrece otra opción → alternatively."),
        q("e2-r-134", undefined, ["proceeds", "proceed", "procedure", "proceeding"], "B", "formas verbales", "Would like to + forma base."),
      ]),
    textCompletion("e2-p6-2",
      psg("Article",
        "BRIDGEPORT — The Bridgeport City Council has approved a plan to plant 5,000 trees across the city over the next three years. The project aims to provide more shade and {{1}} air quality in busy neighborhoods.\n\nResidents can request a free tree for the street in front of their homes. {{2}} The city will cover the cost of planting, and trained volunteers will {{3}} the young trees during their first summer.\n\n\"This project will make our streets cooler and more {{4}},\" said Mayor Ellen Park.",
        ["City to Plant 5,000 Trees"]),
      [
        q("e2-r-135", undefined, ["improved", "improves", "improve", "improvement"], "C", "formas verbales", "Paralelo con 'provide': aims to provide... and improve."),
        q("e2-r-136", undefined, ["Trees need water to grow.", "The mayor was elected last year.", "Requests can be made on the city's Web site.", "Some trees are very tall."], "C", "insertar oración", "Explica cómo hacer la solicitud que se acaba de mencionar."),
        q("e2-r-137", undefined, ["care", "take", "watch at", "look after"], "D", "vocabulario", "Look after = cuidar; 'care' necesitaría 'for'."),
        q("e2-r-138", undefined, ["attraction", "attract", "attractively", "attractive"], "D", "tipos de palabra", "Paralelo con 'cooler' → adjetivo: attractive."),
      ]),
    textCompletion("e2-p6-3",
      psg("Notice",
        "To all tenants:\n\nThe water supply to the building will be shut off on Wednesday, May 21, from 10 A.M. to 2 P.M. {{1}} a new water heater is installed in the basement. We recommend that you store some water {{2}} for drinking and cooking.\n\n{{3}} We will post a notice in the lobby as soon as the work is complete. We appreciate your {{4}}.\n\nCarter Property Management",
        ["Notice"]),
      [
        q("e2-r-139", undefined, ["during", "because of", "until", "while"], "D", "conectores", "Va una oración completa (a new water heater is installed) → while."),
        q("e2-r-140", undefined, ["in addition", "in advance", "in fact", "in case"], "B", "vocabulario", "Con anticipación → in advance."),
        q("e2-r-141", undefined, ["The work may take longer than expected.", "The basement is used for storage.", "Rent is due on the first of the month.", "Water bills will increase."], "A", "insertar oración", "Prepara la idea de avisar cuando termine el trabajo."),
        q("e2-r-142", undefined, ["patiently", "patient", "patience", "patients"], "C", "tipos de palabra", "Después de 'your' → sustantivo: patience (paciencia)."),
      ]),
    textCompletion("e2-p6-4",
      psg("Letter",
        "Dear Ms. Laurent,\n\nI am writing to recommend Thomas Reed for the position of project coordinator at your company. Thomas worked {{1}} my supervision at Altura Engineering for four years.\n\nDuring that time, he coordinated more than twenty projects, all of which were completed on schedule. {{2}} His colleagues also valued his calm and friendly manner.\n\nI am {{3}} that Thomas would be an excellent addition to your team. Please feel free to contact me if you {{4}} any further information.\n\nSincerely,\nMaria Gómez, Director of Operations"),
      [
        q("e2-r-143", undefined, ["below", "beneath", "under", "down"], "C", "preposiciones", "Under someone's supervision = bajo la supervisión de."),
        q("e2-r-144", undefined, ["Altura Engineering was founded in 1990.", "He prefers to work alone.", "He also stayed within budget on most of them.", "Our office is very large."], "C", "insertar oración", "Sigue elogiando su trabajo en los proyectos."),
        q("e2-r-145", undefined, ["confidence", "confide", "confidently", "confident"], "D", "tipos de palabra", "Después de 'I am' → adjetivo: confident."),
        q("e2-r-146", undefined, ["require", "requires", "required", "requiring"], "A", "concordancia", "Sujeto 'you' en presente → require."),
      ]),

    reading("e2-p7-1", "Questions refer to the following text message.", [
      psg("Text message", "**From: Marina Costa (11:05 A.M.)**\nHi Peter, the 1 P.M. client call has been moved to 3. The client's flight landed late. I've already updated the calendar invite. Can you still join?"),
    ], [
      q("e2-r-147", "Why was the call moved?", ["The client arrived late.", "The calendar was wrong.", "Peter is busy.", "Marina is sick."], "A", "razón", "El vuelo del cliente aterrizó tarde."),
      q("e2-r-148", "What does Ms. Costa ask Peter?", ["To book a flight for the client", "To update a calendar", "Whether he is available at the new time", "To call the client before the meeting"], "C", "paráfrasis", "'Can you still join?'"),
    ]),
    reading("e2-p7-2", "Questions refer to the following coupon.", [
      psg("Coupon", "**Bella Pasta**\n20% off your total bill, Monday to Thursday.\nValid for dine-in only. Not valid with other offers or on holidays. Expires June 30."),
    ], [
      q("e2-r-149", "When can the coupon be used?", ["Any day of the week", "Only on national holidays", "Only on Saturdays and Sundays", "On weekdays from Monday to Thursday"], "D", "detalle", "De lunes a jueves."),
      q("e2-r-150", "What is a condition of the coupon?", ["It is for takeout orders.", "Customers must eat at the restaurant.", "It can be used with other offers.", "It requires a membership."], "B", "paráfrasis", "'Dine-in only' = comer en el restaurante."),
    ]),
    reading("e2-p7-3", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Hiro Tanaka [3:30]**: The projector in Room 5 isn't turning on. The training starts in ten minutes.\n\n**Lisa Grant [3:31]**: Did you check the power cable? Sometimes it gets loose.\n\n**Hiro Tanaka [3:33]**: That was it. Thanks!\n\n**Lisa Grant [3:33]**: No problem."),
    ], [
      q("e2-r-151", "What problem does Mr. Tanaka have?", ["Some equipment is not working.", "A room is double-booked.", "A trainer is late.", "He cannot find Room 5."], "A", "problema", "El proyector no enciende."),
      q("e2-r-152", "At 3:33, what does Mr. Tanaka mean when he writes, \"That was it\"?", ["He has no more questions about the training.", "The training session has already ended.", "He found the right room.", "Ms. Grant's suggestion solved the problem."], "D", "intención", "El cable flojo era la causa."),
    ]),
    reading("e2-p7-4", "Questions refer to the following notice.", [
      psg("Notice", "**Lost and Found**\nItems found in the Westfield Mall are kept at the customer service desk on the ground floor for 60 days. To claim an item, you must describe it and show a photo ID. Items not claimed after 60 days are donated to local charities."),
    ], [
      q("e2-r-153", "Where is the notice most likely posted?", ["In a library", "In a hotel", "At a train station", "In a mall"], "D", "lugar", "'Items found in the Westfield Mall.'"),
      q("e2-r-154", "What must people do to claim an item?", ["Pay a fee", "Fill out an online form", "Show identification", "Call the police"], "C", "paráfrasis", "Mostrar una identificación con foto."),
      q("e2-r-155", "What happens to items after 60 days?", ["They are given away.", "They are sold.", "They are thrown away.", "They are sent to the police."], "A", "paráfrasis", "'Donated' = se regalan a beneficencia."),
    ]),
    reading("e2-p7-5", "Questions refer to the following e-mail.", [
      psg("E-mail", "Hi Team,\n\nI'm happy to share that we've reached our sales goal for the year, two months early! — [1] — Thanks to everyone for the extra effort.\n\nAs a thank-you, the office will close at noon on Friday, December 19. — [2] — You'll be paid for the full day. Also, please remember that the holiday party has been moved from the 19th to the 20th. — [3] — Enjoy the long weekend! — [4] —\n\nThanks again,\nMonica",
        ["To: Sales Team", "From: Monica Ruiz", "Subject: Great news!"]),
    ], [
      q("e2-r-156", "What is the purpose of the e-mail?", ["To announce a new sales goal", "To thank staff for their work", "To introduce a new manager", "To invite clients to a party"], "B", "propósito", "Agradece el esfuerzo por llegar a la meta."),
      q("e2-r-157", "What will happen on December 19?", ["A party will be held.", "Employees will leave work early.", "Sales targets will be announced.", "The office will be closed all day."], "B", "detalle", "La oficina cierra a mediodía."),
      q("e2-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Further details about the location will be sent next week.\"", POSITIONS, "C", "insertar oración", "Habla del lugar de la fiesta: va justo después de la mención de la fiesta, en [3]."),
    ]),
    reading("e2-p7-6", "Questions refer to the following advertisement.", [
      psg("Advertisement", "**Now Hiring: Delivery Drivers**\nSwiftShip is looking for full-time and part-time drivers in the Clarkson area. Applicants must have a valid driver's license and a clean driving record. No experience is necessary; we provide two weeks of paid training. Drivers earn $22 per hour plus fuel expenses. Apply at swiftship.com/jobs."),
    ], [
      q("e2-r-159", "What is a requirement for the job?", ["Previous experience", "A personal vehicle", "A university degree", "A valid license"], "D", "detalle", "Licencia vigente."),
      q("e2-r-160", "What is indicated about the training?", ["It is unpaid.", "It lasts two weeks.", "It is online.", "It is optional."], "B", "detalle", "'Two weeks of paid training.'"),
      q("e2-r-161", "What will drivers receive in addition to their hourly pay?", ["A uniform", "Money for fuel", "A company car", "Health insurance"], "B", "paráfrasis", "'Plus fuel expenses.'"),
    ]),
    reading("e2-p7-7", "Questions refer to the following article.", [
      psg("Article", "Coffee shop chain Morning Brew will begin offering reusable cups at all 85 of its locations starting next month. — [1] — Customers who buy a cup for $3 will receive a 25-cent discount on every drink they order in it. — [2] — The company estimates the program will save over two million paper cups each year. — [3] — A similar program in Morning Brew's Portland stores last year was so popular that cups sold out in two weeks. — [4] —", ["Morning Brew Introduces Reusable Cups"]),
    ], [
      q("e2-r-162", "What is the article mainly about?", ["A program to reduce waste", "A store opening in Portland", "A price increase", "A new coffee flavor"], "A", "idea principal", "Vasos reutilizables para ahorrar vasos de papel."),
      q("e2-r-163", "How can customers save money?", ["By ordering online", "By buying coffee beans", "By using a reusable cup", "By joining a club"], "C", "detalle", "Descuento de 25 centavos con el vaso reutilizable."),
      q("e2-r-164", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The company has ordered three times as many cups this time.\"", POSITIONS, "D", "insertar oración", "Sigue a la mención de que se agotaron en Portland: [4]."),
    ]),
    reading("e2-p7-8", "Questions refer to the following web page.", [
      psg("Web page", "**Kenton Community College — Evening Courses**\nOur evening courses are designed for working adults. Classes meet once a week from 6:30 to 9:00 P.M. for ten weeks. Course materials are included in the fee.\n\nNew this term: Introduction to Data Analysis and Public Speaking for Professionals.\n\nStudents who complete three courses receive a Certificate in Professional Skills. Register online by August 25. Late registration is possible until September 1 with a $15 fee."),
    ], [
      q("e2-r-165", "Who are the courses intended for?", ["High school students", "College professors", "Retired teachers", "People with jobs"], "D", "paráfrasis", "'Working adults' = personas que trabajan."),
      q("e2-r-166", "What is included in the course fee?", ["A laptop", "Parking", "Meals", "Materials"], "D", "detalle", "'Course materials are included.'"),
      q("e2-r-167", "How can students earn a certificate?", ["By passing an exam", "By completing three courses", "By attending for one year", "By paying an extra fee"], "B", "detalle", "Al completar tres cursos."),
      q("e2-r-168", "What happens if someone registers on August 28?", ["They get a discount.", "They cannot register.", "They pay an extra charge.", "They must register in person."], "C", "inferencia", "Después del 25 y antes del 1: inscripción tardía con cargo de $15."),
    ]),
    reading("e2-p7-9", "Questions refer to the following memo.", [
      psg("Memo", "To: All Staff\nFrom: Human Resources\nSubject: Employee wellness program\n\nWe are pleased to introduce a new wellness program starting in March. All full-time employees will receive a free membership at FitLife Gym, located across the street. Part-time employees can join at half price.\n\nIn addition, a nutritionist will visit our office on the first Tuesday of every month to answer questions. Appointments are not necessary.\n\nTo get your gym card, please visit the HR office with your employee ID."),
    ], [
      q("e2-r-169", "What is the memo mainly about?", ["The opening of a new gym across the street", "A program to support employee health", "Changes to working hours", "The arrival of a new HR manager"], "B", "idea principal", "Programa de bienestar."),
      q("e2-r-170", "What is indicated about part-time employees?", ["They cannot join the program.", "They receive a discount.", "They must visit the nutritionist.", "They get free memberships."], "B", "paráfrasis", "'At half price' = con descuento."),
      q("e2-r-171", "What is NOT mentioned about the nutritionist?", ["Appointments are not required.", "She will visit monthly.", "She works at FitLife Gym.", "She will answer questions."], "C", "NOT question", "No se dice que trabaje en el gimnasio."),
      q("e2-r-172", "How can employees get a gym card?", ["By e-mailing HR", "By visiting the gym", "By going to the HR office", "By filling out an online form"], "C", "detalle", "Ir a la oficina de RR. HH. con su gafete."),
    ]),
    reading("e2-p7-10", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Carla Mendes (8:12 A.M.)**: The train is stopped between stations. I might miss the 9 o'clock interview.\n\n**Owen Blake (8:14 A.M.)**: I can start it with the candidate if you're not here.\n\n**Carla Mendes (8:15 A.M.)**: Would you? Her résumé is in the shared folder.\n\n**Owen Blake (8:16 A.M.)**: Got it. Let me know when you're close."),
    ], [
      q("e2-r-173", "Why might Ms. Mendes be late?", ["She has another meeting.", "She overslept.", "She is lost.", "Her train is delayed."], "D", "razón", "El tren está detenido."),
      q("e2-r-174", "At 8:15 A.M., what does Ms. Mendes mean when she writes, \"Would you?\"", ["She wants to cancel the interview.", "She accepts Mr. Blake's offer.", "She doesn't trust Mr. Blake.", "She is asking for directions."], "B", "intención", "Acepta con agradecimiento que él empiece."),
      q("e2-r-175", "Where can Mr. Blake find the résumé?", ["In his e-mail", "In a shared folder", "On Ms. Mendes's desk", "At the reception desk"], "B", "detalle", "'In the shared folder.'"),
    ]),

    reading("e2-p7-11", "Questions refer to the following e-mail and invoice.", [
      psg("E-mail", "Dear Mr. Ito,\n\nThank you for choosing Bright Events for your company's anniversary dinner on May 16. As agreed, the price includes a three-course meal for 60 guests, flowers for each table, and live music. Please note that we charge an extra $10 per guest for any guests added after May 1.\n\nKind regards,\nAmelia Hart, Bright Events",
        ["To: Kenji Ito", "From: Amelia Hart", "Date: April 10"]),
      psg("Invoice", "**Bright Events · Invoice #2291**\nClient: Kenji Ito, Sora Technologies\nDinner for 60 guests — $4,800\nTable flowers — $300\nLive music — $600\nAdditional guests (5, added May 4) — $450\n**Total: $6,150**"),
    ], [
      q("e2-r-176", "What event is being planned?", ["A product launch for a client", "A company anniversary dinner", "A wedding celebration", "A music festival"], "B", "detalle", "La cena de aniversario."),
      q("e2-r-177", "What is NOT included in the original agreement?", ["A three-course meal", "Flowers for the tables", "Transportation", "Live music"], "C", "NOT question", "Transporte no se menciona."),
      q("e2-r-178", "What is suggested about the additional guests?", ["They were added before May 1.", "They are company clients.", "They will not receive meals.", "They were charged a late fee."], "D", "cruzar textos", "Se agregaron el 4 de mayo, después del 1: aplica el cargo extra."),
      q("e2-r-179", "How much was charged for each additional guest?", ["$90", "$80", "$10", "$450"], "A", "cruzar textos", "$4,800 / 60 = $80 + $10 extra = $90 × 5 = $450."),
      q("e2-r-180", "In the e-mail, the word \"note\" is closest in meaning to", ["write", "sign", "be aware", "record"], "C", "sinónimo", "'Please note' = tenga en cuenta."),
    ]),
    reading("e2-p7-12", "Questions refer to the following article and e-mail.", [
      psg("Article", "HARTFORD — Local bakery Golden Crust has won first place in the state's annual Best Bread competition for the third year in a row. Owner Sam Patel credits the success to the bakery's slow fermentation process, which takes 48 hours. Golden Crust plans to open a second shop on Oak Street in the fall.", ["Golden Crust Wins Again"]),
      psg("E-mail", "Hi Sam,\n\nCongratulations on the award! I read about it in the Hartford Times. I manage the café at Hartford Public Library, and we'd love to sell your bread. Once your Oak Street shop opens, it will be just a block from us, which would make daily deliveries easy. Could we meet to talk about it?\n\nBest,\nNora Kim",
        ["To: Sam Patel", "From: Nora Kim", "Subject: Partnership idea"]),
    ], [
      q("e2-r-181", "What is indicated about Golden Crust?", ["It opened its first shop last year.", "It has won the competition before.", "It sells only cakes.", "It already has five shops in Hartford."], "B", "detalle", "Tercer año seguido."),
      q("e2-r-182", "According to the article, why is Golden Crust's bread successful?", ["Its prices are lower than its competitors'", "Its imported flour", "Its long preparation process", "Its large and modern kitchen"], "C", "paráfrasis", "Fermentación lenta de 48 horas."),
      q("e2-r-183", "Why did Ms. Kim write to Mr. Patel?", ["To invite him to a library event", "To order a cake", "To request an interview", "To propose a business arrangement"], "D", "propósito", "Quiere vender su pan en el café."),
      q("e2-r-184", "What is suggested about the Hartford Public Library?", ["It will close in the fall.", "It has a bakery.", "It sponsored the competition.", "It is near Oak Street."], "D", "cruzar textos", "La tienda de Oak Street quedará a una cuadra."),
      q("e2-r-185", "When will deliveries most likely begin?", ["Immediately", "Next year", "After the new shop opens", "After the competition"], "C", "inferencia", "Las entregas serían fáciles una vez que abra la nueva tienda (otoño)."),
    ]),
    reading("e2-p7-13", "Questions refer to the following announcement, form, and e-mail.", [
      psg("Announcement", "**Riverside Photo Contest**\nTheme: \"Life by the River.\" Open to residents of Riverside County. Each person may submit up to two photos. Entries are due by July 31. Winners will be announced on August 20 and will have their photos displayed at City Hall for one month. First prize: $500."),
      psg("Form", "**Entry Form**\nName: Tom Alvarez\nAddress: 14 Pine Road, Riverside County\nNumber of photos: 3\nTitles: \"Morning Fog,\" \"Fishing Boats,\" \"Bridge at Night\"\nDate submitted: July 28"),
      psg("E-mail", "Dear Mr. Alvarez,\n\nThank you for your entry. Unfortunately, we can accept only two of your photos. Please let us know which two you would like us to consider. Our judges were very impressed by \"Fishing Boats,\" so we suggest keeping that one.\n\nContest Committee",
        ["To: Tom Alvarez", "From: Riverside Photo Contest", "Date: July 29"]),
    ], [
      q("e2-r-186", "What is the theme of the contest?", ["Wildlife", "City life", "Life by the river", "Night photography"], "C", "detalle", "'Life by the River.'"),
      q("e2-r-187", "Why did the committee contact Mr. Alvarez?", ["He sent his entry late.", "He won first prize.", "He does not live in the county.", "He submitted too many photos."], "D", "cruzar textos", "Envió 3 fotos; el límite es 2."),
      q("e2-r-188", "What is indicated about Mr. Alvarez's entry?", ["It was rejected.", "It had no titles.", "It arrived before the deadline.", "It was submitted by mail."], "C", "cruzar textos", "28 de julio, antes del 31."),
      q("e2-r-189", "What does the committee recommend?", ["Keeping a specific photo", "Sending a new photo", "Changing a title", "Paying a fee"], "A", "detalle", "Conservar \"Fishing Boats\"."),
      q("e2-r-190", "What will happen to the winning photos?", ["They will be sold.", "They will be shown at City Hall.", "They will be printed in a newspaper.", "They will be returned."], "B", "detalle", "Se exhibirán en el ayuntamiento un mes."),
    ]),
    reading("e2-p7-14", "Questions refer to the following web page, e-mail, and schedule.", [
      psg("Web page", "**Summit Coworking — Membership Options**\n| Plan | Access | Meeting room hours | Price / month\n| Flex | 10 days per month | 2 | $120\n| Regular | Weekdays | 5 | $250\n| Unlimited | 24/7 | 15 | $400\n\nAll plans include coffee and high-speed Internet. Members can bring one guest per day free of charge."),
      psg("E-mail", "Hello,\n\nI'm a freelance designer and I'd like to join Summit Coworking. I work Monday to Friday, during normal business hours, and I meet clients in person about four hours a month. I'd like the most affordable option that covers this.\n\nThanks,\nIrene Walsh",
        ["To: info@summitcowork.com", "From: Irene Walsh"]),
      psg("Schedule", "**Meeting Room B · Bookings (Week of March 3)**\n| Day | Time | Member\n| Monday | 10:00–11:00 | I. Walsh\n| Tuesday | 2:00–4:00 | D. Cho\n| Thursday | 9:00–10:30 | I. Walsh"),
    ], [
      q("e2-r-191", "What is included in all membership plans?", ["A private desk", "Free parking", "Unlimited meeting room hours", "Coffee and Internet"], "D", "detalle", "Café e Internet."),
      q("e2-r-192", "Which plan did Ms. Walsh most likely choose?", ["Regular", "Flex", "Unlimited", "A custom plan"], "A", "cruzar textos", "Trabaja entre semana y necesita unas 4 horas de sala: Regular (5 h). Flex no cubre días ni horas."),
      q("e2-r-193", "What is suggested about Ms. Walsh?", ["She usually works at night.", "She manages a design firm.", "She needs access to the space 24 hours a day.", "She meets clients at the coworking space."], "D", "cruzar textos", "Aparece reservando la sala de juntas."),
      q("e2-r-194", "How many meeting room hours has Ms. Walsh booked during the week of March 3?", ["1", "1.5", "2.5", "4"], "C", "tabla", "1 h el lunes + 1.5 h el jueves = 2.5 h."),
      q("e2-r-195", "What can members do free of charge?", ["Use the room all weekend", "Bring a guest once a day", "Print documents", "Store packages"], "B", "detalle", "'One guest per day free of charge.'"),
    ]),
    reading("e2-p7-15", "Questions refer to the following e-mails and review.", [
      psg("E-mail", "Dear Ms. Duarte,\n\nWe have received your reservation at the Seaview Hotel for March 14–17. You booked a standard room with a city view. For an additional $30 per night, you can upgrade to a room with an ocean view. Let us know if you're interested.\n\nReservations, Seaview Hotel",
        ["To: Paula Duarte", "From: Seaview Hotel", "Date: March 2"]),
      psg("E-mail", "Hello,\n\nYes, I'd like the ocean-view upgrade, please. Also, I'll be arriving on a late flight, around midnight on March 14. Will someone be at the front desk?\n\nPaula Duarte",
        ["To: Seaview Hotel", "From: Paula Duarte", "Date: March 3"]),
      psg("Review", "★★★★★ **Beautiful view, excellent service**\nI stayed at the Seaview for three nights in March. My flight was delayed and I didn't arrive until 1:30 A.M., but the night manager was waiting with my key. The extra cost for the view was absolutely worth it. The only downside: breakfast ends at 9:30, a bit early for me.\n— P. Duarte"),
    ], [
      q("e2-r-196", "Why did the hotel send the first e-mail?", ["To offer an upgrade", "To request payment", "To ask for a review", "To cancel a booking"], "A", "propósito", "Ofrece una habitación con vista al mar."),
      q("e2-r-197", "How much extra did Ms. Duarte most likely pay in total for the upgrade?", ["$30", "$60", "$90", "$120"], "C", "cruzar textos", "Tres noches (14–17) × $30 = $90."),
      q("e2-r-198", "What did Ms. Duarte ask about?", ["Front desk availability at night", "Airport transportation", "The hours when breakfast is served", "Parking at the hotel"], "A", "detalle", "Si habría alguien en recepción a medianoche."),
      q("e2-r-199", "What is indicated about Ms. Duarte's arrival?", ["It was later than she expected.", "It was on March 15.", "No one was at the hotel.", "It was earlier than planned."], "A", "cruzar textos", "Pensaba llegar a medianoche y llegó a la 1:30."),
      q("e2-r-200", "What did Ms. Duarte dislike?", ["The breakfast hours", "The staff at the front desk", "The room view", "The price of the upgrade"], "A", "detalle", "El desayuno termina temprano."),
    ]),
  ],
};
