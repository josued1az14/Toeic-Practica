import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 9 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam9Reading: Test = {
  id: "exam9-reading",
  title: "Examen 9 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e9-p5", [
      q("e9-r-101", "The list of approved vendors ------- updated every January.", ["is", "are", "were", "have been"], "A", "concordancia", "El sujeto es 'the list' (singular): is."),
      q("e9-r-102", "The training video is available ------- English and Spanish.", ["on", "in", "at", "by"], "B", "preposiciones", "Idiomas → in English."),
      q("e9-r-103", "Ms. Huang gave a very ------- speech at the opening ceremony.", ["memory", "memorably", "memorize", "memorable"], "D", "tipos de palabra", "Antes del sustantivo 'speech' → adjetivo: memorable."),
      q("e9-r-104", "The staff worked ------- to finish the project before the deadline.", ["tireless", "tired", "tirelessly", "tiring"], "C", "tipos de palabra", "Modifica al verbo worked → adverbio: tirelessly."),
      q("e9-r-105", "The company plans to ------- its operations to South America next year.", ["expansion", "expanding", "expansive", "expand"], "D", "formas verbales", "Plan to + forma base."),
      q("e9-r-106", "Our store will be closed ------- inventory on Sunday.", ["since", "at", "for", "of"], "C", "preposiciones", "Propósito con sustantivo → closed for inventory."),
      q("e9-r-107", "This laptop is ------- than the model we bought last year.", ["lighter", "light", "lightest", "lightly"], "A", "comparativos", "'Than' pide comparativo: lighter."),
      q("e9-r-108", "The director ------- the new budget at yesterday's meeting.", ["presents", "presented", "will present", "presenting"], "B", "tiempos verbales", "Yesterday → pasado: presented."),
      q("e9-r-109", "------- arriving at the hotel, guests will receive a welcome drink.", ["Upon", "During", "While", "Since"], "A", "preposiciones", "Upon + -ing = al llegar."),
      q("e9-r-110", "The parcel was ------- to the wrong address.", ["deliver", "delivering", "delivery", "delivered"], "D", "voz pasiva", "Was + participio → delivered."),
      q("e9-r-111", "Mr. Kovacs is the ------- experienced engineer on our team.", ["more", "most", "much", "many"], "B", "superlativos", "The + most + adjetivo."),
      q("e9-r-112", "By next June, Ms. Bello ------- at the firm for ten years.", ["has worked", "works", "will have worked", "worked"], "C", "tiempos verbales", "By + momento futuro → future perfect."),
      q("e9-r-113", "Visitors can get free ------- to the gallery with a student card.", ["admit", "admitted", "admitting", "admission"], "D", "tipos de palabra", "Después del adjetivo 'free' → sustantivo: admission."),
      q("e9-r-114", "Please turn off all lights ------- you leave the office.", ["before", "during", "until", "since"], "A", "conectores", "Antes de salir → before."),
      q("e9-r-115", "The volunteers, ------- came from many countries, worked together well.", ["which", "whose", "who", "what"], "C", "pronombres relativos", "Personas como sujeto → who."),
      q("e9-r-116", "Mr. Ndiaye has ------- time to review the contract this week.", ["few", "little", "many", "a few"], "B", "cuantificadores", "Time es incontable → little."),
      q("e9-r-117", "If we had more staff, we ------- open on Sundays.", ["can", "will", "could", "have"], "C", "condicionales", "Segundo condicional: if + pasado, could + forma base."),
      q("e9-r-118", "The instructions were ------- confusing that many people asked for help.", ["such", "so", "too", "very"], "B", "conectores", "So + adjetivo + that."),
      q("e9-r-119", "------- the rain, the outdoor market attracted many visitors.", ["In spite of", "Although", "Even if", "Because"], "A", "conectores", "Seguido de sustantivo con contraste → in spite of."),
      q("e9-r-120", "We received many ------- responses to our new advertising campaign.", ["positively", "positivity", "position", "positive"], "D", "tipos de palabra", "Antes del sustantivo 'responses' → adjetivo: positive."),
      q("e9-r-121", "A number of employees ------- asked for more parking spaces.", ["have", "has", "is", "was"], "A", "concordancia", "A number of + plural toma verbo plural: have."),
      q("e9-r-122", "The new policy applies ------- all full-time employees.", ["for", "with", "to", "at"], "C", "preposiciones", "Apply to = aplicarse a."),
      q("e9-r-123", "There are only a ------- tickets left for Saturday's show.", ["little", "lot", "much", "few"], "D", "cuantificadores", "Tickets es contable plural → a few."),
      q("e9-r-124", "The conference was ------- organized, and everything ran on time.", ["excellent", "excellently", "excellence", "excel"], "B", "tipos de palabra", "Modifica al participio organized → adverbio: excellently."),
      q("e9-r-125", "Mr. Bauer avoided ------- the same mistake twice.", ["making", "to make", "make", "made"], "A", "formas verbales", "Después de avoid se usa -ing: avoided making."),
      q("e9-r-126", "The firm offers ------- for employees who complete a degree.", ["bonus", "bonuses", "bonused", "bonusing"], "B", "tipos de palabra", "Sin artículo, el sustantivo contable va en plural: bonuses."),
      q("e9-r-127", "The meeting room is available ------- 9 A.M. and 5 P.M.", ["from", "among", "since", "between"], "D", "preposiciones", "Between … and …."),
      q("e9-r-128", "Only after the inspection ------- allowed to open the restaurant.", ["they were", "they are", "were they", "are"], "C", "inversión", "Only after … al inicio provoca inversión: were they."),
      q("e9-r-129", "The project was completed ------- the help of several volunteers.", ["by", "with", "from", "of"], "B", "preposiciones", "With the help of = con la ayuda de."),
      q("e9-r-130", "Employees should report any equipment problems ------- to their supervisors.", ["immediately", "immediate", "immediacy", "more immediate"], "A", "tipos de palabra", "Modifica al verbo report → adverbio: immediately."),
    ]),

    textCompletion("e9-p6-1",
      psg("E-mail",
        "Dear Mr. Tran,\n\nWe are pleased to confirm your reservation at the Pinecrest Mountain Lodge for three nights, from August 8 to August 11. Your room has a balcony with a view of the lake, as you {{1}}.\n\nCheck-in begins at 3 P.M. {{2}} Breakfast is served daily from 7 to 10 A.M. in the main dining room.\n\nIf you would like to book a guided hike {{3}} your stay, please let us know in advance, as space is limited. We look forward to {{4}} you.\n\nWarm regards,\nPinecrest Mountain Lodge",
        ["To: Minh Tran", "From: Pinecrest Mountain Lodge", "Subject: Reservation confirmed"]),
      [
        q("e9-r-131", undefined, ["request", "requesting", "will request", "requested"], "D", "tiempos verbales", "Lo pidió antes → pasado: requested."),
        q("e9-r-132", undefined, ["The lodge was built in 1950.", "Lakes are popular in summer.", "If you plan to arrive after 9 P.M., please call the front desk.", "Our staff wear uniforms."], "C", "insertar oración", "Sigue con información sobre la llegada."),
        q("e9-r-133", undefined, ["while", "since", "within of", "during"], "D", "preposiciones", "Seguido de sustantivo → during your stay."),
        q("e9-r-134", undefined, ["welcome", "welcoming", "welcomed", "welcomes"], "B", "formas verbales", "Look forward to + -ing."),
      ]),
    textCompletion("e9-p6-2",
      psg("Notice",
        "Attention, Employees:\n\nThe company cafeteria will be closed from June 10 to June 21 for {{1}}. During this time, a food truck will be parked outside the main entrance from 11:30 A.M. to 2 P.M.\n\n{{2}} The renovated cafeteria will feature a salad bar, more seating, and a new coffee counter. We are confident that the changes will be worth the {{3}} wait.\n\nThank you for your patience. {{4}} questions should be sent to the facilities office.",
        ["Notice"]),
      [
        q("e9-r-135", undefined, ["renovate", "renovated", "renovations", "renovating"], "C", "tipos de palabra", "For + sustantivo → for renovations."),
        q("e9-r-136", undefined, ["Employees may use their meal cards at the truck.", "The food truck is painted blue.", "Our company has 500 employees.", "Coffee prices will rise next year."], "A", "insertar oración", "Información práctica sobre el servicio temporal."),
        q("e9-r-137", undefined, ["shortly", "short", "shortage", "shorten"], "B", "tipos de palabra", "Antes del sustantivo 'wait' → adjetivo: short."),
        q("e9-r-138", undefined, ["Every", "Much", "Any", "Each"], "C", "cuantificadores", "Con sustantivo plural → any questions."),
      ]),
    textCompletion("e9-p6-3",
      psg("Article",
        "OAKVILLE — The Oakville Chamber of Commerce has named Tanya Brooks, owner of Brooks Bicycle Repair, as this year's Small Business Owner of the Year.\n\nMs. Brooks opened her shop six years ago {{1}} working as a mechanic for a large bike company. {{2}} The shop now employs eight people and also offers free repair classes for teenagers.\n\n\"Tanya has made a real {{3}} to our community,\" said Chamber president Leo Grant. Ms. Brooks will receive her award at the Chamber's annual dinner on November 4. Tickets are available {{4}} the Chamber's Web site.",
        ["Local Shop Owner Honored"]),
      [
        q("e9-r-139", undefined, ["during", "while", "since", "after"], "D", "preposiciones", "Después de trabajar como mecánica → after working."),
        q("e9-r-140", undefined, ["At first, she ran the business by herself from a small garage.", "Bicycles are good for the environment.", "The Chamber was founded in 1920.", "Many people ride bikes to work."], "A", "insertar oración", "Contrasta con 'now employs eight people'."),
        q("e9-r-141", undefined, ["different", "differently", "differ", "difference"], "D", "vocabulario", "Make a difference = marcar la diferencia."),
        q("e9-r-142", undefined, ["on", "in", "at", "for"], "A", "preposiciones", "On the Web site."),
      ]),
    textCompletion("e9-p6-4",
      psg("Memo",
        "To: All Department Heads\nFrom: Finance Office\n\nPlease submit your budget requests for next year by October 15. Requests should include all {{1}} costs, such as equipment, travel, and training.\n\n{{2}} Late requests may not be included in the final budget. If your department needs more time, please contact us {{3}} the deadline.\n\nThe budget will be {{4}} at the board meeting in November.",
        ["Memo"]),
      [
        q("e9-r-143", undefined, ["expecting", "expected", "expect", "expectation"], "B", "tipos de palabra", "Costos esperados → adjetivo participio: expected."),
        q("e9-r-144", undefined, ["Our office is on the third floor.", "Equipment is expensive.", "This deadline is earlier than last year's.", "Training is very important."], "C", "insertar oración", "Recalca la fecha antes de advertir sobre retrasos."),
        q("e9-r-145", undefined, ["until", "while", "since", "before"], "D", "preposiciones", "Avisar antes de la fecha límite → before."),
        q("e9-r-146", undefined, ["approve", "approving", "approved", "approval"], "C", "voz pasiva", "Will be + participio → approved."),
      ]),

    reading("e9-p7-1", "Questions refer to the following notice.", [
      psg("Notice", "**Lost and Found**\nItems found in the building are kept at the security desk in the main lobby for 30 days. After that, they will be donated. Please bring photo ID to claim an item."),
    ], [
      q("e9-r-147", "Where are found items kept?", ["In the mail room", "At the security desk", "At the front entrance", "In the basement"], "B", "detalle", "En el mostrador de seguridad."),
      q("e9-r-148", "What must people bring to claim an item?", ["Photo identification", "A store receipt", "A signed letter", "A key to the building"], "A", "paráfrasis", "Identificación con foto."),
    ]),
    reading("e9-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Erin Walsh (3:20 P.M.)**: The client meeting just ended. They want the proposal by Monday instead of Wednesday.\n\n**Joe Kim (3:22 P.M.)**: That's two days less. I'll ask Ana to help with the graphics.\n\n**Erin Walsh (3:23 P.M.)**: Good. I'll write the budget section tonight.\n\n**Joe Kim (3:24 P.M.)**: We'll make it."),
    ], [
      q("e9-r-149", "What has the client requested?", ["A lower budget", "An earlier deadline", "A different design", "Another meeting"], "B", "detalle", "Lo quieren el lunes, no el miércoles."),
      q("e9-r-150", "At 3:24 P.M., what does Mr. Kim mean when he writes, \"We'll make it\"?", ["He will build a model.", "He will make some graphics.", "He will go to the client's office.", "He is sure they will finish on time."], "D", "intención", "Confía en que terminarán a tiempo."),
    ]),
    reading("e9-p7-3", "Questions refer to the following advertisement.", [
      psg("Advertisement", "**Tutoring Available**\nExperienced math tutor offers lessons for high school students. Lessons are held at the Westside Library or online. $30 per hour; first lesson free. Call Mr. Ortiz at 555-0128."),
    ], [
      q("e9-r-151", "What is being offered?", ["Library cards", "Computer classes", "Math lessons", "A school job"], "C", "tema", "Clases de matemáticas."),
      q("e9-r-152", "What is indicated about the first lesson?", ["It is free.", "It must be online.", "It lasts two hours.", "It costs $30."], "A", "detalle", "La primera clase es gratis."),
    ]),
    reading("e9-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Dear Ms. Grant,\n\nThank you for your order from Leaf & Bloom Tea Company. Unfortunately, the jasmine green tea you ordered is temporarily out of stock. We expect to receive more in two weeks.\n\nThe rest of your order was shipped today and should arrive within three business days. We will ship the jasmine tea as soon as it arrives, at no extra charge.\n\nIf you would prefer a refund for the jasmine tea, please reply to this e-mail.\n\nKind regards,\nLeaf & Bloom Customer Service",
        ["To: Rachel Grant", "From: Leaf & Bloom", "Subject: Your order"]),
    ], [
      q("e9-r-153", "Why was the e-mail sent?", ["To advertise a new type of tea", "To explain a problem with an order", "To confirm that a payment was received", "To request a review of a product"], "B", "propósito", "Un producto está agotado."),
      q("e9-r-154", "What is indicated about the rest of the order?", ["It will arrive in two weeks.", "It was canceled.", "It has already been shipped.", "It costs extra to ship."], "C", "detalle", "El resto del pedido ya se envió (was shipped today)."),
      q("e9-r-155", "What can Ms. Grant do if she does not want to wait?", ["Request a refund", "Choose a different tea", "Pick up the tea at a store", "Call the warehouse"], "A", "detalle", "Pedir un reembolso."),
    ]),
    reading("e9-p7-5", "Questions refer to the following article.", [
      psg("Article", "Fairview High School students have built a small robot that helps clean the beach. — [1] — The robot moves along the sand and picks up plastic bottles and cans. — [2] — The students designed it for a national science competition, where it won second place. — [3] — Now, the city plans to test the robot on public beaches this summer. — [4] —", ["Students' Robot Cleans Beaches"]),
    ], [
      q("e9-r-156", "What is the article mainly about?", ["A beach festival", "A new science teacher", "A recycling law", "A robot made by students"], "D", "idea principal", "Un robot hecho por estudiantes."),
      q("e9-r-157", "What did the robot achieve?", ["It cleaned every beach in the city.", "It was sold to a company.", "It won second place in a competition.", "It won first prize."], "C", "detalle", "Segundo lugar en un concurso."),
      q("e9-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"It can collect up to five kilograms of trash per hour.\"", POSITIONS, "B", "insertar oración", "Sigue a la descripción de lo que recoge: posición [2]."),
    ]),
    reading("e9-p7-6", "Questions refer to the following receipt.", [
      psg("Receipt", "**City Parking Garage**\nEntry: 8:05 A.M. · Exit: 5:40 P.M.\nRate: $3 per hour (daily maximum $20)\nAmount charged: $20.00\nPaid by: credit card\nLost tickets are charged the daily maximum."),
    ], [
      q("e9-r-159", "What is the receipt for?", ["A taxi ride", "Parking", "A train ticket", "A car rental"], "B", "tema", "Un estacionamiento."),
      q("e9-r-160", "Why was the driver charged $20?", ["The daily maximum was reached.", "The ticket was lost.", "The rate increased.", "A fee was added for late exit."], "A", "inferencia", "Más de 9 horas a $3 superaría $20: se cobra el máximo diario."),
      q("e9-r-161", "How did the driver pay?", ["In cash at a booth", "By personal check", "Through a phone app", "By credit card"], "D", "detalle", "Con tarjeta de crédito."),
    ]),
    reading("e9-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Nina Brooks [1:15]**: The caterer just called. They can't deliver lunch for the board meeting until 1 P.M.\n\n**Paul Diaz [1:16]**: The meeting breaks for lunch at 12:30.\n\n**Kara Lee [1:17]**: There's a sandwich shop downstairs. I could pick up some food there.\n\n**Nina Brooks [1:18]**: Good idea. Paul, can you cancel the catering order?\n\n**Paul Diaz [1:19]**: Will do."),
    ], [
      q("e9-r-162", "What is the problem?", ["A meeting was canceled.", "A sandwich shop is closed.", "A lunch delivery will be late.", "A board member is sick."], "C", "problema", "La comida llegará hasta la 1."),
      q("e9-r-163", "At 1:16, why does Mr. Diaz write, \"The meeting breaks for lunch at 12:30\"?", ["To change the meeting time", "To show that 1 P.M. is too late", "To invite Ms. Lee to lunch", "To ask for a different caterer"], "B", "intención", "La 1 es demasiado tarde."),
      q("e9-r-164", "What will Mr. Diaz do?", ["Buy sandwiches", "Call the board", "Move the meeting", "Cancel an order"], "D", "detalle", "Cancelará el pedido de catering."),
    ]),
    reading("e9-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Mr. Adeyemi,\n\nThank you for your 15 years of membership with the Riverside Professional Association. To show our appreciation, we would like to invite you to our Members' Appreciation Dinner on Friday, November 21, at the Grand Plaza Hotel.\n\nThe evening will include a three-course dinner, live music, and a short speech by our president, Dr. Alice Moreno. Long-time members will also receive a special certificate.\n\nPlease let us know by November 10 whether you will attend. You are welcome to bring one guest.\n\nSincerely,\nMembership Committee"),
    ], [
      q("e9-r-165", "Why was the letter sent?", ["To invite a member to a dinner", "To ask for a membership fee", "To announce a new president", "To request a speech"], "A", "propósito", "Lo invitan a una cena."),
      q("e9-r-166", "What is indicated about Mr. Adeyemi?", ["He is the association's president.", "He works at the Grand Plaza Hotel.", "He has been a member for 15 years.", "He will perform music."], "C", "detalle", "Lleva 15 años como miembro."),
      q("e9-r-167", "What will Mr. Adeyemi most likely receive at the event?", ["A free membership", "A book", "A gift card", "A certificate"], "D", "inferencia", "Los miembros antiguos reciben un certificado."),
      q("e9-r-168", "What is Mr. Adeyemi asked to do by November 10?", ["Confirm whether he will attend", "Pay for his dinner ticket", "Send a list of his guests", "Prepare a short speech for dinner"], "A", "detalle", "Avisar si asistirá."),
    ]),
    reading("e9-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**Sunny Days Child Care — Enrollment**\nWe care for children aged 1 to 5 from 7 A.M. to 6 P.M., Monday to Friday. Healthy meals and snacks are included. Parents can choose full-time (5 days) or part-time (3 days) plans. A $50 registration fee is required for new families. Visits can be arranged by calling our office; we are currently accepting applications for September."),
    ], [
      q("e9-r-169", "What is the Web page about?", ["A school for teenagers", "A child care service", "A restaurant for families", "A health clinic"], "B", "tema", "Describe el servicio de cuidado infantil de Sunny Days."),
      q("e9-r-170", "What is included in the service?", ["Transportation", "Music lessons", "Meals", "Uniforms"], "C", "detalle", "Comidas y refrigerios."),
      q("e9-r-171", "What is suggested about families who are new?", ["They receive a discount.", "They must pay a fee.", "They must enroll full-time.", "They can only start in January."], "B", "detalle", "Pagan $50 de inscripción."),
      q("e9-r-172", "How can parents arrange a visit?", ["By sending an e-mail", "By filling out an online form", "By visiting any time", "By calling the office"], "D", "detalle", "Llamando a la oficina."),
    ]),
    reading("e9-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: Warehouse Staff\nFrom: Operations Manager\nSubject: New scanners\n\nNew barcode scanners will arrive on Monday. — [1] — They are faster and easier to use than the current ones. — [2] — Training will be held on Tuesday at 7 A.M., before the morning shift. — [3] — Please return the old scanners to the supply office by Wednesday. — [4] —"),
    ], [
      q("e9-r-173", "What is the memo about?", ["New equipment", "A new shift schedule", "A warehouse move", "A safety rule"], "A", "tema", "Nuevos escáneres."),
      q("e9-r-174", "When will the training take place?", ["On Monday afternoon after delivery", "Before the morning shift on Tuesday", "On Wednesday at the supply office", "After the evening shift on Tuesday"], "B", "detalle", "Martes a las 7, antes del turno."),
      q("e9-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Attendance is required for all staff who use scanners.\"", POSITIONS, "C", "insertar oración", "Sigue a la información de la capacitación: posición [3]."),
    ]),

    reading("e9-p7-11", "Questions refer to the following schedule and e-mail.", [
      psg("Schedule", "**Harborview Language School — Evening Classes**\n| Class | Days | Time\n| French 1 | Mon/Wed | 6:00–7:30 P.M.\n| French 2 | Tue/Thu | 6:00–7:30 P.M.\n| Japanese 1 | Mon/Wed | 7:45–9:15 P.M.\n| Japanese 2 | Tue/Thu | 7:45–9:15 P.M.\n\nEach class costs $280 for ten weeks. Students who take two classes receive $50 off the total."),
      psg("E-mail", "Hello,\n\nI studied French for two years in high school, so I'd like to continue at the intermediate level. I'd also like to start learning Japanese from the beginning. I can only come on Tuesdays and Thursdays. Is there a class that would work for me?\n\nThank you,\nSara Lind",
        ["To: info@harborviewlanguages.com", "From: Sara Lind"]),
    ], [
      q("e9-r-176", "Which French class will Ms. Lind most likely take?", ["French 1", "Neither", "Both", "French 2"], "D", "cruzar textos", "Nivel intermedio y martes/jueves: French 2."),
      q("e9-r-177", "Why will Ms. Lind probably not be able to take Japanese 1?", ["It meets on days she is not available.", "It is too advanced for a beginner.", "It is already full for this term.", "It is more expensive than French."], "A", "cruzar textos", "Japanese 1 es lunes y miércoles."),
      q("e9-r-178", "How much would two classes cost in total?", ["$280", "$500", "$510", "$560"], "C", "cruzar textos", "$280 × 2 − $50 = $510."),
      q("e9-r-179", "What is indicated about Ms. Lind?", ["She lived in Japan.", "She is a teacher.", "She works in the evenings.", "She studied French before."], "D", "detalle", "Estudió francés dos años."),
      q("e9-r-180", "How long is each course?", ["Ten weeks", "Two years", "Six months", "Four weeks"], "A", "detalle", "Cada clase cuesta $280 por diez semanas."),
    ]),
    reading("e9-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Hi Amir,\n\nI'm going to the Logistics Expo in Chicago next week, from Tuesday to Thursday. Could you book a hotel for me near the convention center? The company limit is $180 per night. Also, I'll need a rental car on Wednesday to visit a client outside the city.\n\nThanks,\nHelen",
        ["To: Amir Haddad", "From: Helen Ward", "Date: May 2"]),
      psg("E-mail", "Hi Helen,\n\nI've booked two nights at the Lakeshore Inn, a five-minute walk from the convention center, for $165 per night. Breakfast is included. Your rental car will be ready at the hotel at 8 A.M. on Wednesday. I've sent the confirmations to your e-mail.\n\nAmir",
        ["To: Helen Ward", "From: Amir Haddad", "Date: May 3"]),
    ], [
      q("e9-r-181", "Why is Ms. Ward going to Chicago?", ["To open an office", "To interview for a job", "To attend an expo", "To take a vacation"], "C", "propósito", "Para la Logistics Expo."),
      q("e9-r-182", "What is suggested about the hotel?", ["It is far from the convention center.", "It is within the company's limit.", "It does not serve breakfast.", "It is fully booked."], "B", "cruzar textos", "$165 es menos que el límite de $180."),
      q("e9-r-183", "Why does Ms. Ward need a car?", ["To go to the airport", "To attend the expo", "To visit a client", "To go sightseeing"], "C", "detalle", "Para visitar a un cliente fuera de la ciudad."),
      q("e9-r-184", "Where will Ms. Ward pick up the car?", ["At her hotel", "At the airport", "At the convention center", "At the client's office"], "A", "detalle", "El auto estará listo en el hotel a las 8 a. m."),
      q("e9-r-185", "How many nights will Ms. Ward stay at the hotel?", ["One", "Two", "Three", "Four"], "B", "detalle", "Amir reservó dos noches en el Lakeshore Inn."),
    ]),
    reading("e9-p7-13", "Questions refer to the following advertisement, form, and e-mail.", [
      psg("Advertisement", "**Pro Clean Carpet Care**\nRoom cleaning: $40 per room. Stairs: $30. Stain protection: add $15 per room. Book online before March 31 and receive 10% off. All work guaranteed: if you're not satisfied, we'll clean again for free."),
      psg("Form", "**Online Booking Form**\nName: Victor Hale\nRooms: 3\nStairs: Yes\nStain protection: No\nPreferred date: March 22\nDate submitted: March 15"),
      psg("E-mail", "Dear Pro Clean,\n\nYour team cleaned my carpets yesterday. The living room looks great, but there is still a dark spot in the bedroom near the window. Could someone come back to look at it?\n\nVictor Hale",
        ["To: Pro Clean Carpet Care", "From: Victor Hale", "Date: March 23"]),
    ], [
      q("e9-r-186", "How much was Mr. Hale's service before the discount?", ["$120", "$150", "$165", "$195"], "B", "cruzar textos", "3 cuartos × $40 + escaleras $30 = $150."),
      q("e9-r-187", "Why did Mr. Hale most likely receive a discount?", ["He booked online before March 31.", "He ordered stain protection.", "He cleaned three rooms.", "He is a repeat customer."], "A", "cruzar textos", "Reservó en línea el 15 de marzo."),
      q("e9-r-188", "When were Mr. Hale's carpets cleaned?", ["March 22", "March 15", "March 23", "March 31"], "A", "cruzar textos", "El correo del 23 dice que fue 'ayer'."),
      q("e9-r-189", "What problem does Mr. Hale report?", ["The staff arrived late.", "The price was wrong.", "A spot remains on a carpet.", "The stairs were not cleaned."], "C", "problema", "Queda una mancha en la recámara."),
      q("e9-r-190", "What will most likely happen next?", ["Mr. Hale will receive a refund.", "Mr. Hale will buy stain protection.", "The living room will be cleaned again.", "The bedroom will be cleaned again for free."], "D", "cruzar textos", "La garantía promete volver a limpiar gratis."),
    ]),
    reading("e9-p7-14", "Questions refer to the following article, schedule, and e-mail.", [
      psg("Article", "**Greenway Trail Opens**\nThe new Greenway Trail, a 12-kilometer path for walking and cycling, opened on Saturday along the old railway line. The trail connects the town center with Maple Lake. Bicycles can be rented at both ends of the trail. On weekends, a shuttle bus will carry people and bikes back to their starting point."),
      psg("Schedule", "**Greenway Shuttle (Weekends) — Maple Lake to Town Center**\n11:00 A.M. · 1:00 P.M. · 3:00 P.M. · 5:00 P.M.\nFare: $3 (bicycles free)"),
      psg("E-mail", "Hi Tom,\n\nShall we try the Greenway Trail this Saturday? We could rent bikes in the town center, ride to Maple Lake, have lunch at the café there, and take the shuttle back. If we start at 10:30, we should reach the lake by noon. Then we can take the 1:00 or 3:00 shuttle, depending on how long lunch takes.\n\nLena",
        ["To: Tom Becker", "From: Lena Vogel"]),
    ], [
      q("e9-r-191", "What is the article about?", ["A railway station", "A new trail", "A bicycle shop", "A lake festival"], "B", "tema", "Un sendero nuevo."),
      q("e9-r-192", "What is indicated about the trail?", ["It is closed on weekends.", "It is only for walking.", "It is 20 kilometers long.", "It follows an old railway line."], "D", "detalle", "Va por la antigua vía del tren."),
      q("e9-r-193", "Where does Ms. Vogel suggest renting bikes?", ["In the town center", "At Maple Lake", "At a café", "At the train station"], "A", "detalle", "En el centro del pueblo."),
      q("e9-r-194", "What is suggested about the shuttle?", ["It only runs from Monday to Friday.", "It does not have room for bicycles.", "Their bicycles can ride on it for free.", "It leaves the lake every hour."], "C", "cruzar textos", "Las bicicletas viajan gratis."),
      q("e9-r-195", "Which shuttle will they most likely NOT take?", ["1:00 P.M.", "11:00 A.M.", "3:00 P.M.", "Both afternoon shuttles"], "B", "cruzar textos", "Llegarán al lago al mediodía; el de las 11 ya habrá salido."),
    ]),
    reading("e9-p7-15", "Questions refer to the following job posting, e-mail, and note.", [
      psg("Job posting", "**Part-time Graphic Designer — Mosaic Magazine**\n20 hours per week, flexible schedule. Must have at least two years of experience designing for print. Knowledge of photo-editing software is required. Experience with video is a plus. Please send a portfolio with five examples of your work."),
      psg("E-mail", "Dear Hiring Manager,\n\nI'm interested in the part-time graphic designer position. I have three years of experience designing brochures and posters for a printing company, and I use photo-editing software every day. I have also made short videos for social media. My portfolio, with five examples, is attached.\n\nBest regards,\nJulia Moretti",
        ["To: jobs@mosaicmag.com", "From: Julia Moretti"]),
      psg("Note", "Julia Moretti — strong portfolio. Her video experience could help with our new online edition. Invite her to interview on Monday or Tuesday.\n— Editor, D. Chang"),
    ], [
      q("e9-r-196", "What is required for the position?", ["Photo-editing skills", "Video experience", "A full-time schedule", "A university degree"], "A", "detalle", "Conocimiento de edición de fotos."),
      q("e9-r-197", "How does Ms. Moretti meet the experience requirement?", ["She has worked at a magazine before.", "She has designed for print for three years.", "She has made videos for social media.", "She has studied design at a university."], "B", "cruzar textos", "Tres años diseñando material impreso."),
      q("e9-r-198", "What did Ms. Moretti send with her e-mail?", ["A video", "A reference letter", "A schedule", "A portfolio"], "D", "detalle", "Adjuntó su portafolio con cinco ejemplos."),
      q("e9-r-199", "Why does Mr. Chang find Ms. Moretti's video experience useful?", ["The magazine sells videos.", "The magazine is hiring a video editor.", "The magazine has a new online edition.", "The magazine needs a photographer."], "C", "cruzar textos", "Podría ayudar con la nueva edición en línea."),
      q("e9-r-200", "What will most likely happen next?", ["Ms. Moretti will be invited to an interview.", "Ms. Moretti will start working on Monday.", "Ms. Moretti will send more examples.", "The job will be advertised again."], "A", "inferencia", "La invitarán a entrevista."),
    ]),
  ],
};
