import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 5 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam5Reading: Test = {
  id: "exam5-reading",
  title: "Examen 5 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e5-p5", [
      q("e5-r-101", "The warehouse staff ------- the inventory every Friday afternoon.", ["counts", "count", "counting", "to count"], "B", "concordancia", "Staff (el personal) con verbo en plural en presente: count."),
      q("e5-r-102", "Ms. Ibarra will be traveling to Lima ------- the first week of June.", ["among", "while", "during", "since"], "C", "preposiciones", "Seguido de un sustantivo de tiempo → during."),
      q("e5-r-103", "The instructions were written ------- so that every customer could follow them.", ["clear", "clearance", "clearer", "clearly"], "D", "tipos de palabra", "Modifica al verbo written → adverbio: clearly."),
      q("e5-r-104", "Our new headquarters will be ------- to the central train station.", ["closely", "closing", "close", "closure"], "C", "tipos de palabra", "Be close to = estar cerca de."),
      q("e5-r-105", "The director asked that all reports ------- by Thursday.", ["be submitted", "submit", "are submitting", "will submit"], "A", "subjuntivo", "Ask that + forma base en pasiva: be submitted."),
      q("e5-r-106", "Mr. Osei has ------- experience in international sales.", ["extensive", "extensively", "extension", "extend"], "A", "tipos de palabra", "Antes del sustantivo 'experience' → adjetivo: extensive."),
      q("e5-r-107", "------- you need help with the software, call the IT help desk.", ["Whereas", "Whenever", "Unless", "Whether"], "B", "conectores", "Cada vez que necesites ayuda → whenever."),
      q("e5-r-108", "The company's profits rose ------- after the new product was launched.", ["sharpness", "sharp", "sharpen", "sharply"], "D", "tipos de palabra", "Modifica al verbo rose → adverbio: sharply."),
      q("e5-r-109", "The marketing campaign will be ------- by an outside agency.", ["handle", "handled", "handling", "handles"], "B", "voz pasiva", "Will be + participio → handled."),
      q("e5-r-110", "All visitors must wear a badge ------- they are in the building.", ["while", "during", "until", "unless"], "A", "conectores", "Seguido de oración completa → while (mientras)."),
      q("e5-r-111", "This year's conference attracted ------- participants than last year's.", ["much", "most", "many", "more"], "D", "comparativos", "'Than' pide comparativo: more."),
      q("e5-r-112", "The board ------- the proposal before the end of the meeting.", ["approves", "approval", "approving", "approved"], "D", "tiempos verbales", "Hecho terminado en el pasado → approved."),
      q("e5-r-113", "Please ------- us if you are unable to attend the training.", ["information", "informed", "informative", "inform"], "D", "formas verbales", "Imperativo: please + forma base."),
      q("e5-r-114", "Customers are ------- satisfied with the new checkout process.", ["general", "generality", "generally", "generalize"], "C", "tipos de palabra", "Modifica al adjetivo satisfied → adverbio: generally."),
      q("e5-r-115", "The firm is looking for a candidate ------- can speak Portuguese.", ["who", "whom", "whose", "what"], "A", "pronombres relativos", "Persona que funciona como sujeto (the candidate can speak) → who."),
      q("e5-r-116", "The shipment was sent ------- express mail to arrive on time.", ["with", "on", "at", "by"], "D", "preposiciones", "Medio de envío → by express mail."),
      q("e5-r-117", "By the time the guests arrived, the caterers ------- the tables.", ["had set", "set", "have set", "will set"], "A", "tiempos verbales", "Acción anterior a otra en el pasado → past perfect: had set."),
      q("e5-r-118", "The new software makes it ------- for employees to share files.", ["easier", "easiest", "easily", "easy"], "A", "comparativos", "Make it + adjetivo; comparado con antes → easier."),
      q("e5-r-119", "The company will reimburse travel expenses ------- receipts are provided.", ["as long as", "in case of", "instead of", "because of"], "A", "conectores", "Seguido de oración completa y condición → as long as (siempre que)."),
      q("e5-r-120", "Ms. Kowalski was praised for her ------- to the project.", ["contribute", "contribution", "contributed", "contributor"], "B", "tipos de palabra", "Después de 'her' → sustantivo: contribution."),
      q("e5-r-121", "Neither of the proposals ------- the committee's requirements.", ["meet", "meeting", "have met", "meets"], "D", "concordancia", "Neither of the proposals toma verbo singular: meets."),
      q("e5-r-122", "The museum will be closed to the public ------- further notice.", ["by", "for", "since", "until"], "D", "preposiciones", "Until further notice = hasta nuevo aviso."),
      q("e5-r-123", "The training was so useful that many employees asked for ------- session.", ["others", "other", "another", "the others"], "C", "cuantificadores", "Otra sesión (singular, indefinida) → another."),
      q("e5-r-124", "Mr. Gómez prefers to review contracts ------- before signing them.", ["careful", "care", "carefully", "cared"], "C", "tipos de palabra", "Modifica al verbo review → adverbio: carefully."),
      q("e5-r-125", "The new branch is expected to ------- in the spring.", ["opening", "opens", "opened", "open"], "D", "formas verbales", "Be expected to + forma base."),
      q("e5-r-126", "The price includes breakfast but ------- airport transfers.", ["not", "no", "neither", "none"], "A", "conectores", "But not = pero no."),
      q("e5-r-127", "The factory operates twenty-four hours a day, seven days a -------.", ["weekly", "weekend", "week", "weeks"], "C", "vocabulario", "Seven days a week = siete días a la semana."),
      q("e5-r-128", "Rarely ------- the company missed a delivery deadline.", ["does", "it has", "had it", "has"], "D", "inversión", "Rarely al inicio provoca inversión: Rarely has the company missed..."),
      q("e5-r-129", "The project manager must approve any changes ------- they are made.", ["during", "between", "before", "among"], "C", "conectores", "Antes de que se hagan → before."),
      q("e5-r-130", "Employees who work overtime are ------- to additional pay.", ["entitle", "entitling", "entitled", "entitlement"], "C", "vocabulario", "Be entitled to = tener derecho a."),
    ]),

    textCompletion("e5-p6-1",
      psg("E-mail",
        "Dear Ms. Chen,\n\nThank you for your order from Riverstone Office Supply. Unfortunately, the blue ink cartridges you ordered are {{1}} out of stock. We expect to receive more on April 18.\n\n{{2}} We can ship the rest of your order today and send the cartridges as soon as they arrive, at no extra cost. {{3}}, you may cancel that part of your order and receive a full refund.\n\nPlease reply to this e-mail to let us know your {{4}}.\n\nBest regards,\nCustomer Service, Riverstone Office Supply",
        ["To: Lily Chen", "From: Riverstone Office Supply", "Subject: Your order #20413"]),
      [
        q("e5-r-131", undefined, ["temporary", "tempo", "temporariness", "temporarily"], "D", "tipos de palabra", "Modifica a 'out of stock' → adverbio: temporarily."),
        q("e5-r-132", undefined, ["We apologize for the inconvenience.", "Our store is located downtown.", "Ink cartridges are very popular.", "Thank you for your payment."], "A", "insertar oración", "Pide disculpas antes de ofrecer opciones."),
        q("e5-r-133", undefined, ["Alternatively", "Therefore", "Similarly", "Moreover"], "A", "conectores", "Ofrece otra opción → alternatively."),
        q("e5-r-134", undefined, ["preferably", "prefer", "preferable", "preference"], "D", "tipos de palabra", "Después de 'your' → sustantivo: preference."),
      ]),
    textCompletion("e5-p6-2",
      psg("Notice",
        "Attention, Residents:\n\nThe Harbor View swimming pool will reopen on May 1 after {{1}} cleaning and repairs. New lights have been installed, and the changing rooms have been completely renovated.\n\n{{2}} The pool will be open from 6 A.M. to 9 P.M. every day. Children under twelve must be {{3}} by an adult at all times. Residents may bring up to two guests per visit. {{4}} guests must sign in at the front desk.\n\nBuilding Management",
        ["Notice"]),
      [
        q("e5-r-135", undefined, ["extend", "extensive", "extensively", "extent"], "B", "tipos de palabra", "Antes de los sustantivos 'cleaning and repairs' → adjetivo: extensive."),
        q("e5-r-136", undefined, ["The building was built in 1990.", "Opening hours have also been extended.", "Parking spaces are limited.", "Rent is due on the first of the month."], "B", "insertar oración", "Introduce el nuevo horario que se da a continuación."),
        q("e5-r-137", undefined, ["accompanying", "accompanied", "accompany", "accompanies"], "B", "voz pasiva", "Must be + participio → accompanied."),
        q("e5-r-138", undefined, ["All", "Each of", "Much", "Every"], "A", "cuantificadores", "Con sustantivo plural sin artículo → all guests."),
      ]),
    textCompletion("e5-p6-3",
      psg("Article",
        "KENTON — Local software company Brightpath has been named one of the region's best places to work. The award is based on an employee survey that asks about salaries, training, and work-life balance.\n\nBrightpath, which has 150 employees, offers flexible working hours and allows staff to work from home two days a week. {{1}} \"We believe happy employees are more {{2}},\" said CEO Maria Lopes.\n\nThe company plans to hire forty more people this year. Most of the new positions will be in software {{3}}. Interested applicants can find more information {{4}} the company's Web site.",
        ["Brightpath Named a Top Employer"]),
      [
        q("e5-r-139", undefined, ["The company was founded in a garage.", "Its office is near the river.", "It also pays for employees to attend training courses.", "Many companies sell software."], "C", "insertar oración", "Sigue enumerando beneficios para empleados."),
        q("e5-r-140", undefined, ["productive", "product", "production", "productively"], "A", "tipos de palabra", "Después de 'are more' → adjetivo: productive."),
        q("e5-r-141", undefined, ["develop", "development", "developer", "developed"], "B", "tipos de palabra", "Software development = desarrollo de software (sustantivo)."),
        q("e5-r-142", undefined, ["on", "in", "at", "to"], "A", "preposiciones", "Con sitios web se usa la preposición on: on the company's Web site."),
      ]),
    textCompletion("e5-p6-4",
      psg("Memo",
        "To: All Staff\nFrom: Facilities\n\nThe third-floor kitchen will be closed next week {{1}} the installation of a new dishwasher and coffee machine. During this time, please use the kitchen on the second floor.\n\nWe also remind everyone to label food stored in the refrigerators. {{2}} Any unlabeled items will be {{3}} on Friday afternoons.\n\nThank you for your {{4}}.",
        ["Memo"]),
      [
        q("e5-r-143", undefined, ["while", "because", "for", "although"], "C", "preposiciones", "Seguido de sustantivo y con sentido de propósito → for."),
        q("e5-r-144", undefined, ["The coffee machine is very popular.", "Labels and markers are available next to the sink.", "Lunch breaks last one hour.", "The second floor has more windows."], "B", "insertar oración", "Dice dónde conseguir etiquetas, justo después de pedir etiquetar."),
        q("e5-r-145", undefined, ["discard", "discarded", "discarding", "discards"], "B", "voz pasiva", "Will be + participio → discarded."),
        q("e5-r-146", undefined, ["cooperate", "cooperative", "cooperation", "cooperatively"], "C", "tipos de palabra", "Después de 'your' → sustantivo: cooperation."),
      ]),

    reading("e5-p7-1", "Questions refer to the following sign.", [
      psg("Sign", "**Please Note**\nThe east entrance is closed for repairs until July 15. Please use the north entrance on Oak Street. Wheelchair access is available at the north entrance. We apologize for the inconvenience."),
    ], [
      q("e5-r-147", "Why is the east entrance closed?", ["It is being repaired.", "It is too small.", "It is only for staff.", "It is being painted."], "A", "detalle", "'Closed for repairs.'"),
      q("e5-r-148", "What is indicated about the north entrance?", ["It can be used by wheelchair users.", "It is located on Elm Street.", "It will close for repairs on July 15.", "It is closed on weekends and holidays."], "A", "detalle", "'Wheelchair access is available at the north entrance.'"),
    ]),
    reading("e5-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Omar Haddad (1:10 P.M.)**: The client just asked if we can deliver the brochures a day early.\n\n**June Park (1:12 P.M.)**: The printer said Thursday at the earliest.\n\n**Omar Haddad (1:13 P.M.)**: Could we pick them up ourselves on Thursday morning and take them over?\n\n**June Park (1:15 P.M.)**: That works. I'll call the printer now."),
    ], [
      q("e5-r-149", "What does the client want?", ["A different design", "More brochures", "An earlier delivery", "A lower price"], "C", "detalle", "Entregar los folletos un día antes."),
      q("e5-r-150", "At 1:15 P.M., what does Ms. Park mean when she writes, \"That works\"?", ["The printer is working again.", "The client approved the design.", "She has finished her work.", "She agrees with Mr. Haddad's plan."], "D", "intención", "Acepta la idea de recogerlos ellos mismos."),
    ]),
    reading("e5-p7-3", "Questions refer to the following advertisement.", [
      psg("Advertisement", "**Fresh Start Juice Bar — Now Open on Main Street!**\nTry our cold-pressed juices and fruit bowls, made fresh every morning. Show this ad at the counter during our first week and receive a free smoothie with any purchase. Open daily from 7 A.M. to 7 P.M."),
    ], [
      q("e5-r-151", "What is being advertised?", ["A fruit farm", "A cooking class", "A grocery store", "A new juice bar"], "D", "tema", "Un bar de jugos recién abierto."),
      q("e5-r-152", "How can customers receive a free smoothie?", ["By visiting on a weekend", "By buying two juices", "By joining a club", "By showing the advertisement"], "D", "paráfrasis", "Mostrar el anuncio en el mostrador la primera semana."),
    ]),
    reading("e5-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Mr. Valdez,\n\nThank you for your application for the position of graphic designer. We were impressed by your portfolio, especially your work for small restaurants.\n\nWe would like to invite you to a second interview on Tuesday, March 9, at 2 P.M. During this interview, you will be asked to complete a short design task, so please bring your own laptop.\n\nPlease confirm your attendance by Friday.\n\nSincerely,\nNora Bell, Creative Director",
        ["To: Felipe Valdez", "From: Nora Bell", "Subject: Second interview"]),
    ], [
      q("e5-r-153", "What is the purpose of the e-mail?", ["To offer a full-time job to an applicant", "To explain why an application was rejected", "To invite a candidate to an interview", "To request a copy of a portfolio"], "C", "propósito", "Lo invitan a una segunda entrevista."),
      q("e5-r-154", "What did Ms. Bell like about Mr. Valdez's work?", ["His photographs of local events", "His Web sites for small shops", "His designs for restaurants", "His use of bright colors"], "C", "detalle", "Su trabajo para restaurantes pequeños."),
      q("e5-r-155", "What should Mr. Valdez bring?", ["His portfolio", "A laptop", "References", "A photo ID"], "B", "detalle", "'Please bring your own laptop.'"),
    ]),
    reading("e5-p7-5", "Questions refer to the following article.", [
      psg("Article", "Westport's annual Harbor Festival will return on August 9 and 10 with more than eighty food and craft booths. — [1] — This year, organizers have added a children's area with games and face painting. — [2] — Admission is free, but visitors are encouraged to use public transportation because parking near the harbor is limited. — [3] — Extra buses will run every ten minutes from the city center during the festival. — [4] —", ["Harbor Festival Returns"]),
    ], [
      q("e5-r-156", "What is the article mainly about?", ["A new bus route", "A harbor renovation", "An upcoming festival", "A craft store"], "C", "idea principal", "El festival del puerto que regresa."),
      q("e5-r-157", "What is new this year?", ["Food booths", "Free admission", "A children's area", "Extra parking"], "C", "detalle", "Agregaron un área para niños."),
      q("e5-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The last bus back to the city center will leave at 11 P.M.\"", POSITIONS, "D", "insertar oración", "Sigue a la información sobre los autobuses extra: posición [4]."),
    ]),
    reading("e5-p7-6", "Questions refer to the following receipt.", [
      psg("Receipt", "**Green Leaf Garden Center**\nDate: May 3\n2 tomato plants — $9.00\n1 bag of soil — $12.50\n1 watering can — $15.00\nMember discount (10%) — −$3.65\nTotal: $32.85\nItems may be returned within 14 days with this receipt. Plants cannot be returned."),
    ], [
      q("e5-r-159", "What did the customer buy?", ["Kitchen tools", "Office furniture", "Gardening supplies", "Groceries"], "C", "inferencia", "Plantas, tierra y una regadera."),
      q("e5-r-160", "Why did the customer receive a discount?", ["The items were on sale.", "It was the store's anniversary.", "The customer used a coupon.", "The customer is a member."], "D", "detalle", "Member discount."),
      q("e5-r-161", "Which item can NOT be returned?", ["The tomato plants", "The watering can", "All of the items", "The soil"], "A", "detalle", "'Plants cannot be returned.'"),
    ]),
    reading("e5-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Lena Fox [3:30]**: Has anyone booked a room for the budget meeting tomorrow?\n\n**Carl Weber [3:32]**: I tried, but the large meeting room is taken all day.\n\n**Mina Sato [3:33]**: We could use the café on the ground floor. It's quiet after two.\n\n**Lena Fox [3:34]**: Good idea. Mina, can you tell everyone about the change?\n\n**Mina Sato [3:35]**: Sure, I'll send an e-mail now."),
    ], [
      q("e5-r-162", "What are the writers discussing?", ["A budget increase", "A new café", "A lunch order", "A place for a meeting"], "D", "tema", "Dónde hacer la reunión de presupuesto."),
      q("e5-r-163", "At 3:33, why does Ms. Sato mention that the café is quiet after two?", ["To complain about the noise", "To suggest it as a meeting place", "To explain its opening hours", "To invite her colleagues for coffee"], "B", "intención", "Propone usar el café como sala de reunión."),
      q("e5-r-164", "What will Ms. Sato do next?", ["Send an e-mail", "Book a room", "Call the café", "Prepare a budget"], "A", "siguiente acción", "Avisará a todos por correo."),
    ]),
    reading("e5-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Customer,\n\nThank you for being a loyal customer of Clearwave Internet for the past five years. We are writing to let you know that we will be upgrading our network in your area during the week of October 6.\n\nDuring the upgrade, your Internet service may be interrupted for up to two hours at a time, mostly between midnight and 5 A.M. After the upgrade, your connection speed will increase at no extra cost.\n\nIf you experience any problems after October 12, please call our support team at 555-0199. As a thank-you for your patience, we will give you a $10 credit on your November bill.\n\nSincerely,\nClearwave Internet"),
    ], [
      q("e5-r-165", "Why was the letter sent?", ["To announce a price increase", "To advertise a new service", "To request a payment", "To announce a network upgrade"], "D", "propósito", "Avisa de una mejora de la red."),
      q("e5-r-166", "When will service interruptions most likely happen?", ["In the afternoon", "At night", "During business hours", "On weekends only"], "B", "paráfrasis", "Entre medianoche y las 5 a. m."),
      q("e5-r-167", "What will customers receive after the upgrade?", ["A new router", "Faster Internet", "A lower monthly price", "Free phone calls"], "B", "paráfrasis", "Mayor velocidad sin costo extra."),
      q("e5-r-168", "What will customers receive on their November bill?", ["A late fee", "A new plan", "A credit", "A survey"], "C", "detalle", "Un crédito de $10."),
    ]),
    reading("e5-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**Lakeside Hotel — Frequently Asked Questions**\n**What time is check-in?** Check-in begins at 3 P.M. Early check-in may be available for a fee of $20.\n**Is breakfast included?** Breakfast is included for guests who book directly on our Web site.\n**Do you have parking?** Yes. Parking costs $15 per night. Electric vehicles can charge for free.\n**Are pets allowed?** Small dogs are welcome in selected rooms for an additional $25 per stay."),
    ], [
      q("e5-r-169", "What is the purpose of the Web page?", ["To advertise a new hotel", "To announce new prices", "To list local restaurants", "To answer common questions"], "D", "propósito", "Es una página de preguntas frecuentes."),
      q("e5-r-170", "Who receives free breakfast?", ["Guests who stay two nights or more", "Guests who book on the hotel's Web site", "Guests who arrive before 3 P.M.", "Guests who park an electric car"], "B", "detalle", "Quienes reservan directamente en el sitio web."),
      q("e5-r-171", "What is free at the hotel?", ["Bringing a small dog", "Parking a car overnight", "Checking in before 3 P.M.", "Charging an electric car"], "D", "detalle", "'Electric vehicles can charge for free.'"),
      q("e5-r-172", "What is NOT mentioned as costing extra?", ["Early check-in", "Late checkout", "Bringing a dog", "Parking"], "B", "NOT question", "La salida tarde no se menciona."),
    ]),
    reading("e5-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: Sales Team\nFrom: Daniel Ruiz, Sales Manager\nSubject: Client visits\n\nStarting next month, each sales representative will visit at least five clients in person per month. — [1] — These visits help us build stronger relationships and learn about our clients' needs. — [2] — Please record each visit in the customer database within two days. — [3] — Travel expenses will be reimbursed as usual. — [4] —"),
    ], [
      q("e5-r-173", "What is the main purpose of the memo?", ["To announce a new client", "To change a travel policy", "To introduce a new requirement", "To introduce a new database"], "C", "propósito", "Cada representante deberá visitar al menos cinco clientes al mes."),
      q("e5-r-174", "What must representatives do after each visit?", ["Record it in a database", "Call their manager", "Send a gift to the client", "Write a long report"], "A", "detalle", "Registrar la visita en la base de datos en dos días."),
      q("e5-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Include the client's main concerns and any follow-up actions.\"", POSITIONS, "C", "insertar oración", "Detalla qué anotar al registrar la visita: posición [3]."),
    ]),

    reading("e5-p7-11", "Questions refer to the following price list and e-mail.", [
      psg("Price list", "**ClearView Window Cleaning**\n| Service | Price\n| Small office (up to 20 windows) | $120\n| Medium office (21–50 windows) | $250\n| Large office (51–100 windows) | $450\n\nOutside windows above the second floor: add $80. Regular customers (monthly service) receive 15 percent off."),
      psg("E-mail", "Hello,\n\nOur office has 35 windows on the first and second floors. We'd like you to clean them once a month, starting in June. Could you send me a contract?\n\nThank you,\nKaren Holt, Office Manager",
        ["To: info@clearviewcleaning.com", "From: Karen Holt"]),
    ], [
      q("e5-r-176", "Which service does Ms. Holt's office need?", ["Outside windows only", "Small office", "Large office", "Medium office"], "D", "cruzar textos", "35 ventanas: rango de 21 a 50."),
      q("e5-r-177", "Why will Ms. Holt NOT pay the extra $80?", ["She has fewer than twenty windows in total.", "She is signing up as a new customer.", "Her windows are not above the second floor.", "She paid for the first cleaning in advance."], "C", "cruzar textos", "Sus ventanas están en el primer y segundo piso."),
      q("e5-r-178", "How much will Ms. Holt most likely pay for each cleaning?", ["$212.50", "$250.00", "$120.00", "$330.00"], "A", "cruzar textos", "$250 con 15 % de descuento por servicio mensual = $212.50."),
      q("e5-r-179", "What does Ms. Holt request?", ["A contract", "A visit to her office", "A price list", "A free trial"], "A", "detalle", "'Could you send me a contract?'"),
      q("e5-r-180", "When will the service begin?", ["Next week", "In June", "In May", "In July"], "B", "detalle", "'Starting in June.'"),
    ]),
    reading("e5-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Hi Tom,\n\nI'm planning the team dinner for Friday, June 20, to celebrate the end of the project. There will be fourteen of us. I was thinking of Casa Lupe on Harbor Street, since several people mentioned it. Could you call and see if they have a private room?\n\nThanks,\nAisha",
        ["To: Tom Becker", "From: Aisha Khan", "Date: June 10"]),
      psg("E-mail", "Hi Aisha,\n\nI called Casa Lupe. Their private room only holds twelve people, but they can give us a long table in the main dining room. They also offer a set menu for groups of ten or more at $35 per person. I've made a reservation for 7 P.M. Let me know if you'd like me to change anything.\n\nTom",
        ["To: Aisha Khan", "From: Tom Becker", "Date: June 11"]),
    ], [
      q("e5-r-181", "Why is the team having a dinner?", ["To welcome a new employee", "To celebrate a finished project", "To meet a client", "To celebrate a birthday"], "B", "propósito", "Para celebrar el fin del proyecto."),
      q("e5-r-182", "Why will the team NOT use the private room?", ["It is already booked.", "It costs too much.", "It is too small for the group.", "It is closed on Fridays."], "C", "cruzar textos", "Caben doce; ellos son catorce."),
      q("e5-r-183", "What is indicated about the set menu?", ["It is only available at lunch.", "It must be ordered a month ahead.", "It costs $12 per person.", "The team is large enough to order it."], "D", "cruzar textos", "Es para grupos de diez o más; son catorce."),
      q("e5-r-184", "What time is the reservation?", ["7 P.M.", "6 P.M.", "8 P.M.", "7:30 P.M."], "A", "detalle", "'I've made a reservation for 7 P.M.'"),
      q("e5-r-185", "Why did Ms. Khan choose Casa Lupe?", ["It is near the office.", "Coworkers had recommended it.", "It is inexpensive.", "It has a private room for fourteen."], "B", "detalle", "Varias personas la mencionaron."),
    ]),
    reading("e5-p7-13", "Questions refer to the following announcement, form, and e-mail.", [
      psg("Announcement", "**Riverside Arts Council · Mural Contest**\nLocal artists are invited to submit designs for a mural on the wall of the new public library. The winner will receive $3,000 and paint the mural in September. Designs must show the history of Riverside. Submissions are due by June 30. Each artist may submit one design."),
      psg("Form", "**Submission Form**\nName: Elena Ortiz\nTitle of design: \"Riverside Through the Years\"\nDescription: Scenes of the town's founding, the old train station, and the first river bridge\nDate submitted: June 24"),
      psg("E-mail", "Dear Ms. Ortiz,\n\nCongratulations! The judges have selected your design as the winner of this year's mural contest. They were particularly impressed by your painting of the old train station. Please contact us to discuss the schedule for painting the mural.\n\nRiverside Arts Council",
        ["To: Elena Ortiz", "From: Riverside Arts Council", "Date: July 15"]),
    ], [
      q("e5-r-186", "What is the purpose of the contest?", ["To raise money for a library", "To choose a design for a mural", "To sell paintings", "To find an art teacher"], "B", "propósito", "Elegir el diseño de un mural."),
      q("e5-r-187", "How does Ms. Ortiz's design meet the contest's requirement?", ["It was submitted by email.", "It shows the town's history.", "It includes the new library.", "It is very large."], "B", "cruzar textos", "Los diseños debían mostrar la historia; el suyo muestra la fundación, la estación y el primer puente."),
      q("e5-r-188", "What is suggested about Ms. Ortiz's submission?", ["It was sent late.", "It included two designs.", "It was rejected.", "It was sent before the deadline."], "D", "cruzar textos", "La envió el 24 de junio; la fecha límite era el 30."),
      q("e5-r-189", "What will Ms. Ortiz most likely do in September?", ["Visit a train station", "Judge a contest", "Open a gallery", "Paint a mural"], "D", "cruzar textos", "El ganador pinta el mural en septiembre."),
      q("e5-r-190", "What part of the design did the judges especially like?", ["The train station", "The town's founding", "The library", "The river bridge"], "A", "detalle", "La pintura de la antigua estación de tren."),
    ]),
    reading("e5-p7-14", "Questions refer to the following schedule, e-mail, and text message.", [
      psg("Schedule", "**Coastline Ferry · Weekend Schedule**\n| Departs Port Rowan | Arrives Gull Island\n| 8:00 A.M. | 8:50 A.M.\n| 10:30 A.M. | 11:20 A.M.\n| 1:00 P.M. | 1:50 P.M.\n| 4:00 P.M. | 4:50 P.M.\nBicycles: $5 extra. Cars must be reserved in advance."),
      psg("E-mail", "Hi team,\n\nThis Saturday's team outing to Gull Island starts with a guided bike tour at noon. Please meet at the Port Rowan ferry terminal in time for the ferry that gets us there before the tour. Bring your own bike if you have one; otherwise, bikes can be rented on the island.\n\nSee you there!\nMarta",
        ["To: Design Team", "From: Marta Lindqvist"]),
      psg("Text message", "**From Kevin to Marta (Saturday, 9:55 A.M.)**: I'm running late. I'll take the next ferry and meet you at lunch after the tour."),
    ], [
      q("e5-r-191", "What will the team do at noon?", ["Have lunch", "Board a ferry", "Rent cars", "Take a bike tour"], "D", "detalle", "'A guided bike tour at noon.'"),
      q("e5-r-192", "Which ferry does Marta want the team to take?", ["10:30 A.M.", "8:00 A.M.", "1:00 P.M.", "4:00 P.M."], "A", "cruzar textos", "El de las 10:30 llega a las 11:20, antes del recorrido de mediodía."),
      q("e5-r-193", "What is indicated about bicycles?", ["They are free on the ferry.", "They must be reserved.", "They can be rented on the island.", "They are not allowed on the ferry."], "C", "detalle", "Se pueden rentar en la isla."),
      q("e5-r-194", "Which ferry will Kevin most likely take?", ["1:00 P.M.", "10:30 A.M.", "8:00 A.M.", "4:00 P.M."], "A", "cruzar textos", "Perderá el de las 10:30; el siguiente sale a la 1:00."),
      q("e5-r-195", "What is suggested about Kevin?", ["He will drive to the island.", "He will not attend the outing.", "He will miss the bike tour.", "He forgot his bike."], "C", "inferencia", "Los alcanzará en la comida después del recorrido."),
    ]),
    reading("e5-p7-15", "Questions refer to the following job posting, e-mail, and note.", [
      psg("Job posting", "**Part-Time Library Assistant — Oakdale Public Library**\nHours: Saturdays and Sundays, 10 A.M. to 4 P.M.\nDuties: helping visitors find books, checking out materials, and organizing shelves. Experience with computers is required. Experience in a library is preferred but not required. Applications are due by March 15."),
      psg("E-mail", "Dear Hiring Manager,\n\nI am a university student studying history, and I'm applying for the part-time library assistant position. I'm available every weekend. I have worked for two years in a computer store, so I'm comfortable with technology. Although I have not worked in a library, I spend many hours in our university library and know how it is organized.\n\nSincerely,\nNoah Kim",
        ["To: jobs@oakdalelibrary.org", "From: Noah Kim", "Date: March 10"]),
      psg("Note", "Noah Kim — meets the requirements. Schedule an interview for next week. Ask if he could also cover some evening shifts during the summer.\n— S. Patel"),
    ], [
      q("e5-r-196", "What is a requirement for the position?", ["Computer experience", "A university degree", "Library experience", "Weekday availability"], "A", "detalle", "'Experience with computers is required.'"),
      q("e5-r-197", "How does Mr. Kim meet the computer requirement?", ["He worked in a computer store.", "He studies computer science.", "He repairs library computers.", "He took an online course."], "A", "cruzar textos", "Trabajó dos años en una tienda de computadoras."),
      q("e5-r-198", "What is suggested about Mr. Kim's application?", ["It was sent by mail.", "It was sent after the deadline.", "It did not include his availability.", "It was sent before the deadline."], "D", "cruzar textos", "La envió el 10 de marzo; la fecha límite era el 15."),
      q("e5-r-199", "What qualification does Mr. Kim NOT have?", ["Availability on Saturdays and Sundays", "An interest in history and books", "Experience using computers", "Experience working in a library"], "D", "cruzar textos", "No ha trabajado en una biblioteca (se prefiere, no se exige)."),
      q("e5-r-200", "What will S. Patel ask Mr. Kim about?", ["Working some evenings", "His previous salary", "His university library", "His history studies"], "A", "detalle", "Si podría cubrir turnos nocturnos en verano."),
    ]),
  ],
};
