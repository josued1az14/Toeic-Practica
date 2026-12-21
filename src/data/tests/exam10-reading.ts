import type { Test } from "@/lib/types";
import { POSITIONS, psg, q, reading, sentences, textCompletion } from "./helpers";

/**
 * Examen 10 · Reading. Material inédito (ver docs/plantillas/examen.md).
 * Part 7: 10 textos individuales (29 preguntas: 2,2,2,3,3,3,3,4,4,3) + 2 dobles y 3 triples de 5.
 */
export const exam10Reading: Test = {
  id: "exam10-reading",
  title: "Examen 10 · Reading",
  section: "reading",
  variant: "exam",
  description: "100 preguntas inéditas (Part 5 a 7) con la distribución oficial y 75 minutos.",
  minutes: 75,
  sets: [
    sentences("e10-p5", [
      q("e10-r-101", "The results of the customer survey ------- very encouraging.", ["was", "is", "were", "has been"], "C", "concordancia", "El sujeto es 'the results' (plural): were."),
      q("e10-r-102", "The shuttle bus stops ------- front of the main entrance.", ["in", "at", "on", "by"], "A", "preposiciones", "In front of = enfrente de."),
      q("e10-r-103", "The manager praised the team for its ------- work on the project.", ["outstand", "outstandingly", "outstood", "outstanding"], "D", "tipos de palabra", "Antes del sustantivo 'work' → adjetivo: outstanding."),
      q("e10-r-104", "Prices at the new grocery store are ------- lower than at its competitors.", ["consistent", "consistently", "consistency", "consist"], "B", "tipos de palabra", "Modifica al adjetivo lower → adverbio: consistently."),
      q("e10-r-105", "Ms. Takeda will ------- the company at the international trade fair.", ["representative", "representation", "represent", "represented"], "C", "formas verbales", "Will + forma base."),
      q("e10-r-106", "Employees can park in the garage ------- charge.", ["out of", "free of", "instead of", "in spite of"], "B", "vocabulario", "Free of charge = sin costo."),
      q("e10-r-107", "This year's sales event was ------- successful than last year's.", ["most", "much", "many", "more"], "D", "comparativos", "'Than' pide comparativo: more successful."),
      q("e10-r-108", "The marketing team ------- a new slogan when the director arrived.", ["was discussing", "discusses", "has discussed", "will discuss"], "A", "tiempos verbales", "Acción en progreso interrumpida en el pasado → past continuous."),
      q("e10-r-109", "Ms. Lopez requested a refund ------- the product was damaged.", ["due to", "despite", "although", "because"], "D", "conectores", "Seguido de oración completa con causa → because."),
      q("e10-r-110", "The office supplies will be ------- on Thursday morning.", ["deliver", "delivering", "delivered", "delivery"], "C", "voz pasiva", "Will be + participio → delivered."),
      q("e10-r-111", "The keynote speaker was the ------- person at the conference.", ["busiest", "busier", "busy", "busily"], "A", "superlativos", "The + superlativo: busiest."),
      q("e10-r-112", "Mr. Park ------- the report by the time the meeting starts.", ["finished", "will have finished", "has finished", "finishes"], "B", "tiempos verbales", "Acción terminada antes de un momento futuro → future perfect."),
      q("e10-r-113", "The company is known for the ------- of its products.", ["reliable", "reliably", "rely", "reliability"], "D", "tipos de palabra", "Después de 'the' y antes de 'of' → sustantivo: reliability."),
      q("e10-r-114", "Please notify the front desk ------- you plan to check out late.", ["unless", "whether", "if", "though"], "C", "conectores", "Condición → if."),
      q("e10-r-115", "The architect ------- designed the building will speak at the ceremony.", ["who", "whom", "whose", "which"], "A", "pronombres relativos", "Persona como sujeto → who."),
      q("e10-r-116", "There is not ------- room in the van for all the equipment.", ["many", "enough", "few", "several"], "B", "cuantificadores", "Room (espacio) es incontable → enough room."),
      q("e10-r-117", "If the weather had been better, the picnic ------- outdoors.", ["would have been held", "would be held", "will be held", "was held"], "A", "condicionales", "Tercer condicional: would have + participio."),
      q("e10-r-118", "The new hires were ------- trained before starting work.", ["thorough", "thoroughly", "thoroughness", "more thorough"], "B", "tipos de palabra", "Modifica al participio trained → adverbio: thoroughly."),
      q("e10-r-119", "------- she had little experience, Ms. Ruiz was hired as team leader.", ["Despite", "Because of", "However", "Although"], "D", "conectores", "Seguido de oración con contraste → although."),
      q("e10-r-120", "The software update fixed several ------- problems.", ["technically", "technician", "technical", "technique"], "C", "tipos de palabra", "Antes del sustantivo 'problems' → adjetivo: technical."),
      q("e10-r-121", "Everyone in the department ------- invited to the holiday party.", ["is", "are", "were", "have been"], "A", "concordancia", "Everyone toma verbo singular: is."),
      q("e10-r-122", "The store will be closed ------- January 1 for the holiday.", ["in", "at", "by", "on"], "D", "preposiciones", "Fecha específica → on."),
      q("e10-r-123", "We received ------- applications for the position than we expected.", ["less", "little", "fewer", "few"], "C", "comparativos", "Applications es contable → fewer … than."),
      q("e10-r-124", "The team responded ------- to the client's urgent request.", ["quick", "quickly", "quickness", "quicken"], "B", "tipos de palabra", "Modifica al verbo responded → adverbio: quickly."),
      q("e10-r-125", "Ms. Becker is considering ------- a second store next year.", ["to open", "open", "opening", "opened"], "C", "formas verbales", "Consider + -ing."),
      q("e10-r-126", "All ------- must wear safety glasses in the laboratory.", ["visit", "visiting", "visited", "visitors"], "D", "tipos de palabra", "All + sustantivo plural → visitors."),
      q("e10-r-127", "The flight was delayed ------- two hours because of fog.", ["for", "since", "at", "on"], "A", "preposiciones", "Duración → for two hours."),
      q("e10-r-128", "Under no circumstances ------- employees share their passwords.", ["they should", "should", "do", "they do"], "B", "inversión", "Under no circumstances al inicio provoca inversión: should employees share."),
      q("e10-r-129", "The training session is ------- for all new employees.", ["mandate", "mandatorily", "mandating", "mandatory"], "D", "vocabulario", "Is + adjetivo: mandatory (obligatorio)."),
      q("e10-r-130", "Customers can return items within 30 days ------- they keep the receipt.", ["even though", "as long as", "so that", "in case"], "B", "conectores", "Condición → as long as (siempre que)."),
    ]),

    textCompletion("e10-p6-1",
      psg("E-mail",
        "Dear Mr. Silva,\n\nThank you for applying for the position of warehouse supervisor at Norland Distribution. We were impressed {{1}} your experience in managing large teams.\n\nWe would like to invite you to an interview on Thursday, April 10, at 10 A.M. {{2}} The interview will last about an hour and will include a short tour of our warehouse.\n\nPlease {{3}} your attendance by replying to this e-mail. We look forward to meeting you.\n\nSincerely,\nKaren Doyle\nHuman Resources\n\nP.S. Visitor parking is {{4}} next to the main gate.",
        ["To: Paulo Silva", "From: Karen Doyle", "Subject: Interview invitation"]),
      [
        q("e10-r-131", undefined, ["for", "at", "by", "to"], "C", "preposiciones", "Be impressed by = estar impresionado por."),
        q("e10-r-132", undefined, ["Please bring two forms of identification.", "Our warehouse was built in 1995.", "Many people apply every year.", "The position pays well."], "A", "insertar oración", "Indicación práctica para la entrevista."),
        q("e10-r-133", undefined, ["confirmation", "confirm", "confirmed", "confirming"], "B", "formas verbales", "Please + forma base."),
        q("e10-r-134", undefined, ["locating", "location", "locate", "located"], "D", "voz pasiva", "Is located = está ubicado."),
      ]),
    textCompletion("e10-p6-2",
      psg("Notice",
        "To All Residents:\n\nThe building's elevators will be {{1}} serviced on Tuesday, May 6, between 9 A.M. and 3 P.M. During this time, only one elevator will be in operation.\n\n{{2}} Residents who need assistance with heavy items should contact the front desk in advance. We {{3}} for any inconvenience this may cause.\n\nThank you for your {{4}}.\nBuilding Management",
        ["Notice"]),
      [
        q("e10-r-135", undefined, ["regularly", "regular", "regularity", "regulate"], "A", "tipos de palabra", "Modifica al participio serviced → adverbio: regularly."),
        q("e10-r-136", undefined, ["The elevators were installed in 2010.", "The building has a gym.", "Please expect longer waiting times.", "Rent is due on the first."], "C", "insertar oración", "Consecuencia de que solo funcione un elevador."),
        q("e10-r-137", undefined, ["apologize", "apology", "apologizing", "apologized"], "A", "formas verbales", "Sujeto 'we' + verbo en presente: apologize."),
        q("e10-r-138", undefined, ["understand", "understood", "understandably", "understanding"], "D", "tipos de palabra", "Después de 'your' → sustantivo: understanding."),
      ]),
    textCompletion("e10-p6-3",
      psg("Article",
        "BAYSIDE — Local tech company Brightline has launched a free coding program for high school students. The program, which runs every Saturday morning, teaches students how to build Web sites and simple apps.\n\n\"We want to help young people discover careers in technology,\" said Brightline founder Omar Reyes. {{1}} So far, more than sixty students have signed up.\n\nClasses are taught by Brightline employees, who {{2}} their time. Students who complete the program will receive a certificate and may be {{3}} for summer internships at the company. {{4}} interested should visit the company's Web site to apply.",
        ["Free Coding Classes for Teens"]),
      [
        q("e10-r-139", undefined, ["Bayside has two high schools.", "Apps are popular with teenagers.", "Mr. Reyes himself learned to code as a teenager.", "Saturday is a busy day."], "C", "insertar oración", "Agrega contexto sobre el fundador tras su cita."),
        q("e10-r-140", undefined, ["volunteers", "volunteer", "volunteering", "voluntary"], "B", "formas verbales", "Sujeto 'who' (los empleados, plural) + presente: volunteer."),
        q("e10-r-141", undefined, ["considered", "considering", "consider", "consideration"], "A", "voz pasiva", "May be + participio → considered."),
        q("e10-r-142", undefined, ["Someone", "Anyone", "Whoever", "Each"], "B", "pronombres", "Anyone interested = cualquier interesado."),
      ]),
    textCompletion("e10-p6-4",
      psg("Memo",
        "To: All Staff\nFrom: IT Department\n\nTo improve security, all employees will be required to change their passwords every 90 days, {{1}} next month. You will receive a reminder e-mail one week before your password expires.\n\nNew passwords must be at least twelve characters long. {{2}} Please do not use the same password for more than one account.\n\nIf you have trouble logging in, call the help desk at extension 400. We {{3}} your cooperation in keeping our systems {{4}}.",
        ["Memo"]),
      [
        q("e10-r-143", undefined, ["started", "starts", "start", "starting"], "D", "formas verbales", "Starting next month = a partir del próximo mes."),
        q("e10-r-144", undefined, ["Our office opens at eight.", "The help desk is very busy.", "They should also include at least one number.", "Computers are expensive."], "C", "insertar oración", "Agrega otro requisito para la contraseña."),
        q("e10-r-145", undefined, ["appreciation", "appreciative", "appreciated", "appreciate"], "D", "formas verbales", "Sujeto 'we' + presente: appreciate."),
        q("e10-r-146", undefined, ["securely", "security", "secure", "secured by"], "C", "tipos de palabra", "Keep + objeto + adjetivo: keep our systems secure."),
      ]),

    reading("e10-p7-1", "Questions refer to the following notice.", [
      psg("Notice", "**Elevator Out of Service**\nThe elevator on the east side of the building is being repaired today. Please use the west elevator or the stairs. We expect the repairs to be finished by 5 P.M."),
    ], [
      q("e10-r-147", "What is the problem?", ["The stairs are closed.", "An elevator is not working.", "The west elevator is slow.", "The building is closed."], "B", "problema", "El elevador del lado este está en reparación."),
      q("e10-r-148", "When will the repairs most likely be finished?", ["By 5 P.M. today", "Tomorrow morning", "Next week", "By noon"], "A", "detalle", "Esperan terminar las reparaciones a las 5 p. m. de hoy."),
    ]),
    reading("e10-p7-2", "Questions refer to the following text-message chain.", [
      psg("Text-message chain", "**Marta Gil (10:30 A.M.)**: I'm at the printer's. They printed our logo in green instead of blue.\n\n**Sam Fox (10:31 A.M.)**: Can they fix it before Friday?\n\n**Marta Gil (10:33 A.M.)**: They said Thursday afternoon, at no charge.\n\n**Sam Fox (10:34 A.M.)**: That's cutting it close, but OK."),
    ], [
      q("e10-r-149", "What problem does Ms. Gil report?", ["The printer's shop is closed today.", "The order costs more than expected.", "The printing will be late this week.", "A logo was printed in the wrong color."], "D", "problema", "El logo salió verde en vez de azul."),
      q("e10-r-150", "At 10:34 A.M., what does Mr. Fox imply when he writes, \"That's cutting it close\"?", ["The price is too high.", "The printer is too far away.", "There will be very little extra time.", "The colors are too similar."], "C", "intención", "Quedará muy poco margen antes del viernes."),
    ]),
    reading("e10-p7-3", "Questions refer to the following voucher.", [
      psg("Voucher", "**Riverside Cinema — Free Popcorn**\nPresent this voucher at the snack counter to receive one free small popcorn with the purchase of any movie ticket. Valid until June 30. Not valid on holidays."),
    ], [
      q("e10-r-151", "What can the voucher be exchanged for?", ["Popcorn", "A movie ticket", "A drink", "A poster"], "A", "detalle", "Palomitas pequeñas gratis."),
      q("e10-r-152", "What is required to use the voucher?", ["Showing an ID", "Buying a movie ticket", "Visiting on a holiday", "Becoming a member"], "B", "detalle", "Comprar un boleto de cine."),
    ]),
    reading("e10-p7-4", "Questions refer to the following e-mail.", [
      psg("E-mail", "Hi team,\n\nThe kitchen on the fifth floor will be renovated next week. While the work is being done, please use the kitchen on the third floor.\n\nThe new kitchen will have a larger refrigerator, a second microwave, and a coffee machine that makes espresso. We expect it to reopen on Monday, October 20.\n\nThank you for your patience.\n\nFacilities Team",
        ["To: All Fifth-Floor Staff", "From: Facilities Team", "Subject: Kitchen renovation"]),
    ], [
      q("e10-r-153", "What is the purpose of the e-mail?", ["To introduce a new employee", "To change office hours", "To announce a renovation", "To announce a lunch event"], "C", "propósito", "Anuncia la remodelación de la cocina."),
      q("e10-r-154", "Where should staff go during the work?", ["To the third floor", "To the fourth floor", "To a café", "To the lobby"], "A", "detalle", "A la cocina del tercer piso."),
      q("e10-r-155", "What is NOT mentioned as a new feature?", ["A larger refrigerator", "A dishwasher", "A second microwave", "An espresso machine"], "B", "NOT question", "No se menciona un lavavajillas."),
    ]),
    reading("e10-p7-5", "Questions refer to the following article.", [
      psg("Article", "Downtown Westfield will soon have its first rooftop garden. — [1] — The garden, on top of the city library, will grow vegetables for local food banks. — [2] — Volunteers will take care of the plants, and students from Westfield College will study how the garden affects the building's temperature. — [3] — The project is expected to be completed by May. — [4] —", ["Library to Get Rooftop Garden"]),
    ], [
      q("e10-r-156", "What is the article mainly about?", ["A college course", "A library renovation", "A food bank opening", "A new rooftop garden"], "D", "idea principal", "Un jardín en la azotea."),
      q("e10-r-157", "Who will receive the vegetables?", ["College students", "Library staff", "Food banks", "Local restaurants"], "C", "detalle", "Los bancos de alimentos."),
      q("e10-r-158", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Anyone interested in helping can sign up at the library's front desk.\"", POSITIONS, "C", "insertar oración", "Sigue a la mención de los voluntarios: posición [3]."),
    ]),
    reading("e10-p7-6", "Questions refer to the following invoice.", [
      psg("Invoice", "**Pine Valley Landscaping — Invoice #3318**\nCustomer: Hilltop Apartments\nLawn mowing (4 visits): $240.00\nHedge trimming: $90.00\nLeaf removal: $60.00\nTotal: $390.00\nPayment due: November 30. A 2% discount applies if paid within 10 days."),
    ], [
      q("e10-r-159", "What type of service did Pine Valley provide?", ["Garden maintenance", "Apartment cleaning", "Roof repairs", "Snow removal"], "A", "inferencia", "Corte de césped, setos y hojas."),
      q("e10-r-160", "How many times was the lawn mowed?", ["Two", "Three", "Four", "Ten"], "C", "detalle", "Cuatro visitas."),
      q("e10-r-161", "How can the customer receive a discount?", ["By booking more visits", "By paying within 10 days", "By paying in cash", "By signing a contract"], "B", "detalle", "Pagando en los primeros 10 días."),
    ]),
    reading("e10-p7-7", "Questions refer to the following online chat discussion.", [
      psg("Online chat", "**Rob Lane [4:02]**: The client wants to move tomorrow's call from 10 A.M. to 2 P.M.\n\n**Mia Chen [4:03]**: I have a dentist appointment at 2.\n\n**Tara Singh [4:04]**: I can lead the call if you send me your notes, Mia.\n\n**Mia Chen [4:05]**: Thanks, Tara! I'll e-mail them tonight.\n\n**Rob Lane [4:06]**: Great. I'll confirm the new time with the client."),
    ], [
      q("e10-r-162", "What has the client requested?", ["A new contract for next year", "A meeting in person instead", "A lower price for the service", "A different time for a call"], "D", "detalle", "Mover la llamada a las 2."),
      q("e10-r-163", "At 4:03, why does Ms. Chen write, \"I have a dentist appointment at 2\"?", ["To ask for the afternoon off", "To suggest another dentist", "To say she cannot join the call", "To explain why she was late"], "C", "intención", "Indica que no podrá participar."),
      q("e10-r-164", "What will Ms. Chen do tonight?", ["Send her notes", "Call the client", "Lead the call", "Visit the dentist"], "A", "siguiente acción", "Mandará sus notas por correo."),
    ]),
    reading("e10-p7-8", "Questions refer to the following letter.", [
      psg("Letter", "Dear Ms. Okafor,\n\nOn behalf of the Westlake Business Association, I am delighted to inform you that you have been selected to receive this year's Young Entrepreneur Award. The award recognizes business owners under 35 who have made an important contribution to our city.\n\nYour company, GreenCycle, has collected and recycled more than 50 tons of electronic waste since it opened three years ago, and it now employs 18 local residents.\n\nThe award will be presented at our annual dinner on March 12 at the Lakeview Hotel. We would be honored if you could give a short speech of about five minutes.\n\nSincerely,\nDaniel Brooks, President"),
    ], [
      q("e10-r-165", "Why did Mr. Brooks write the letter?", ["To invite a speaker to a class", "To offer a job", "To request a donation", "To inform someone of an award"], "D", "propósito", "Le avisa que ganó el premio."),
      q("e10-r-166", "What is suggested about Ms. Okafor?", ["She works at a hotel.", "She is younger than 35.", "She is the association's president.", "She has owned GreenCycle for ten years."], "B", "inferencia", "El premio es para menores de 35."),
      q("e10-r-167", "What does GreenCycle do?", ["It sells new computers.", "It builds hotels.", "It recycles electronic waste.", "It trains business owners."], "C", "detalle", "Recicla desechos electrónicos."),
      q("e10-r-168", "What is Ms. Okafor asked to do?", ["Organize a dinner", "Give a short speech", "Write an article", "Hire more staff"], "B", "petición", "Dar un breve discurso."),
    ]),
    reading("e10-p7-9", "Questions refer to the following Web page.", [
      psg("Web page", "**Maple Street Market — Vendor Information**\nThe market is held every Saturday from May to October, 8 A.M. to 1 P.M. Booth spaces are 3 × 3 meters and cost $35 per day or $500 for the whole season. Vendors must bring their own tables and tents. Only food grown or made in the region may be sold. Applications for next season open on February 1."),
    ], [
      q("e10-r-169", "Who is the Web page intended for?", ["Shoppers looking for discounts", "Tent manufacturers", "Restaurant owners", "People who want to sell at a market"], "D", "propósito", "Información para vendedores."),
      q("e10-r-170", "What must vendors provide?", ["Tables and tents", "Electricity", "Parking", "Shopping bags"], "A", "detalle", "Sus propias mesas y carpas."),
      q("e10-r-171", "What kind of products are allowed?", ["Clothing", "Imported goods", "Electronics", "Local food"], "D", "paráfrasis", "Solo comida de la región."),
      q("e10-r-172", "When can people apply for next season?", ["In May, when it opens", "In October, after it closes", "Starting February 1", "At any time of year"], "C", "detalle", "Desde el 1 de febrero."),
    ]),
    reading("e10-p7-10", "Questions refer to the following memo.", [
      psg("Memo", "To: All Employees\nFrom: Human Resources\nSubject: Health insurance enrollment\n\nThe annual enrollment period for health insurance begins on November 1 and ends on November 15. — [1] — During this time, you may change your plan or add family members. — [2] — Information sessions will be held in the main conference room on November 3 and 5. — [3] — Changes cannot be made after November 15 unless you have a major life event. — [4] —"),
    ], [
      q("e10-r-173", "What is the memo about?", ["A new hiring policy for staff", "Health insurance enrollment", "Changes to vacation days", "An office relocation plan"], "B", "tema", "Inscripción al seguro médico."),
      q("e10-r-174", "What can employees do during the period?", ["Change their plan", "Request a raise", "Take extra vacation", "Move to another office"], "A", "detalle", "Cambiar de plan o agregar familiares."),
      q("e10-r-175", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Examples include getting married or having a baby.\"", POSITIONS, "D", "insertar oración", "Ejemplifica 'major life event': posición [4]."),
    ]),

    reading("e10-p7-11", "Questions refer to the following advertisement and e-mail.", [
      psg("Advertisement", "**Skyline Event Hall — Rental Packages**\n| Package | Guests | Hours | Price\n| Basic | up to 50 | 4 | $900\n| Standard | up to 100 | 5 | $1,600\n| Premium | up to 150 | 6 | $2,400\n\nAll packages include tables, chairs, and a sound system. Catering is not included. Book before March 1 and save 10%."),
      psg("E-mail", "Hello,\n\nI'm planning a retirement party for about 80 guests on Saturday, April 26. We'd like the hall for five hours, from 6 to 11 P.M. We'll hire our own caterer. Could you send me a contract? I'd like to book this week, before the end of February.\n\nThank you,\nGrace Lin",
        ["To: events@skylinehall.com", "From: Grace Lin", "Date: February 24"]),
    ], [
      q("e10-r-176", "Which package will Ms. Lin most likely book?", ["Basic", "Premium", "None", "Standard"], "D", "cruzar textos", "80 invitados y cinco horas: Standard."),
      q("e10-r-177", "What is suggested about Ms. Lin's booking?", ["It will qualify for a discount.", "It includes catering.", "It is for 150 guests.", "It must be paid in cash."], "A", "cruzar textos", "Reservará antes del 1 de marzo: 10 % menos."),
      q("e10-r-178", "How much will Ms. Lin most likely pay?", ["$900", "$1,440", "$1,600", "$2,160"], "B", "cruzar textos", "$1,600 con 10 % de descuento = $1,440."),
      q("e10-r-179", "What does Ms. Lin say about food?", ["She wants the hall to provide it.", "She has not decided.", "She will arrange it herself.", "There will be no food."], "C", "detalle", "Contratará a su propio proveedor."),
      q("e10-r-180", "What is the event?", ["A wedding", "A retirement party", "A product launch", "A birthday party"], "B", "detalle", "Una fiesta de jubilación."),
    ]),
    reading("e10-p7-12", "Questions refer to the following e-mails.", [
      psg("E-mail", "Dear Mr. Navarro,\n\nI ordered a standing desk from your Web site on June 2 (order #8834). It arrived yesterday, but one of the legs is bent, so the desk wobbles. I'd like a replacement leg rather than a new desk, since everything else is fine.\n\nRegards,\nIngrid Holm",
        ["To: support@uprightdesks.com", "From: Ingrid Holm", "Date: June 9"]),
      psg("E-mail", "Dear Ms. Holm,\n\nI'm very sorry about the damaged leg. A replacement leg will be shipped today by express delivery and should arrive within two days. You do not need to return the bent leg. I've also added a free monitor stand to your shipment as an apology.\n\nBest regards,\nLuis Navarro, Customer Support",
        ["To: Ingrid Holm", "From: Luis Navarro", "Date: June 10"]),
    ], [
      q("e10-r-181", "What problem does Ms. Holm report?", ["The desk arrived late.", "The wrong desk was sent.", "A desk leg is damaged.", "The desk is too small."], "C", "problema", "Una pata está doblada."),
      q("e10-r-182", "What does Ms. Holm request?", ["A full refund of the price", "A completely new desk", "A discount on her order", "A replacement part"], "D", "petición", "Una pata de repuesto."),
      q("e10-r-183", "When will the replacement most likely arrive?", ["On June 9", "By June 12", "On June 2", "In two weeks"], "B", "cruzar textos", "Se envía el 10 y llega en dos días."),
      q("e10-r-184", "What is Ms. Holm told about the bent leg?", ["She can keep it.", "She must return it.", "She must pay for it.", "It will be repaired."], "A", "paráfrasis", "No necesita devolverla."),
      q("e10-r-185", "What else will Ms. Holm receive?", ["An office chair", "A store gift card", "A monitor stand", "A small desk lamp"], "C", "detalle", "Un soporte para monitor gratis."),
    ]),
    reading("e10-p7-13", "Questions refer to the following notice, form, and e-mail.", [
      psg("Notice", "**Bayview Public Library — Meeting Room Rental**\nRooms may be reserved by local nonprofit groups free of charge. Businesses pay $25 per hour. Room A holds 12 people; Room B holds 40 people. Reservations must be made at least one week in advance."),
      psg("Form", "**Room Reservation Form**\nOrganization: Bayview Hiking Club (nonprofit)\nContact: Leo Marsh\nRoom: B\nDate: Saturday, September 13, 2–4 P.M.\nExpected attendance: 30\nDate submitted: September 2"),
      psg("E-mail", "Dear Mr. Marsh,\n\nYour reservation for Room B on September 13 is confirmed. Please note that the projector in Room B is being repaired, but you may borrow a portable one from the front desk. Please return the key to the front desk when you leave.\n\nBayview Public Library",
        ["To: Leo Marsh", "From: Bayview Public Library"]),
    ], [
      q("e10-r-186", "How much will the hiking club pay for the room?", ["$25.00", "Nothing", "$50.00", "$100.00"], "B", "cruzar textos", "Es una organización sin fines de lucro: gratis."),
      q("e10-r-187", "Why did Mr. Marsh choose Room B?", ["Room A is too small for his group.", "Room B has a working projector.", "Room B is cheaper for nonprofits.", "Room A was already reserved that day."], "A", "cruzar textos", "Esperan 30 personas; Room A admite 12."),
      q("e10-r-188", "What is suggested about the reservation?", ["It was made after the deadline passed.", "It was canceled by the hiking club.", "It was changed from Room B to Room A.", "It was made more than a week in advance."], "D", "cruzar textos", "La hizo el 2 para el 13 de septiembre."),
      q("e10-r-189", "What problem is mentioned in the e-mail?", ["Room B is not available.", "The library will close early.", "A projector is being repaired.", "The key is missing."], "C", "problema", "El proyector de Room B está en reparación."),
      q("e10-r-190", "What is Mr. Marsh asked to do?", ["Pay a deposit", "Return a key", "Bring his own chairs", "Arrive early"], "B", "petición", "Devolver la llave en recepción."),
    ]),
    reading("e10-p7-14", "Questions refer to the following article, schedule, and e-mail.", [
      psg("Article", "**Riverside Film Festival Returns**\nThe Riverside Film Festival will take place from July 18 to 20 at the Grand Cinema. This year's festival will show 30 films from 15 countries. Tickets are $12 per film, or $50 for a festival pass that includes all screenings. Several directors will answer audience questions after their films."),
      psg("Schedule", "**Saturday, July 19**\n2:00 P.M. — *The Long Road* (Brazil) — director Q&A\n5:00 P.M. — *Silent Water* (Japan)\n8:00 P.M. — *Northern Lights* (Norway) — director Q&A"),
      psg("E-mail", "Hi Ken,\n\nI'm going to the film festival on Saturday. I really want to hear a director talk about making a film, but I have a work lunch that won't finish until 3. Do you want to join me for the evening film? I'll buy the tickets.\n\nAlice",
        ["To: Ken Ito", "From: Alice Wong", "Date: July 15"]),
    ], [
      q("e10-r-191", "What is indicated about the festival?", ["It lasts one week.", "It is free.", "It takes place in several cinemas.", "It shows films from many countries."], "D", "detalle", "Películas de 15 países."),
      q("e10-r-192", "Which film will Ms. Wong most likely see?", ["Northern Lights", "The Long Road", "Silent Water", "All three films"], "A", "cruzar textos", "Quiere una sesión con director y no llega a la de las 2: la de las 8 (Northern Lights)."),
      q("e10-r-193", "Why can Ms. Wong not attend the 2:00 film?", ["It is sold out.", "She has already seen it.", "She has a work lunch.", "It has no Q&A."], "C", "detalle", "Tiene una comida de trabajo hasta las 3."),
      q("e10-r-194", "How much will Ms. Wong most likely pay for two tickets?", ["$12", "$24", "$50", "$100"], "B", "cruzar textos", "Dos boletos a $12 = $24."),
      q("e10-r-195", "What does Ms. Wong offer to do?", ["Drive Mr. Ito", "Meet the director", "Pay for dinner", "Buy the tickets"], "D", "oferta", "Comprará los boletos."),
    ]),
    reading("e10-p7-15", "Questions refer to the following job posting, e-mail, and schedule.", [
      psg("Job posting", "**Seasonal Tour Guide — Coastal Heritage Museum**\nJune–August, 25 hours per week. Lead tours for groups of up to 20 visitors. Must be comfortable speaking in public. Knowledge of local history required; a second language is a plus. Training will be held during the last week of May."),
      psg("E-mail", "Dear Hiring Committee,\n\nI'm a history student at Coastal University and would love to work as a tour guide this summer. I've given presentations to large classes and enjoy public speaking. I also speak French fluently. I'm available from June 1, but I have exams until May 28.\n\nSincerely,\nNora Fischer",
        ["To: jobs@coastalheritage.org", "From: Nora Fischer"]),
      psg("Schedule", "**Tour Guide Training — May**\nMay 26: Museum history (all day)\nMay 28: Tour practice (morning)\nMay 30: Safety and first aid (morning)"),
    ], [
      q("e10-r-196", "What is required for the position?", ["Knowledge of local history", "Speaking a second language", "A university degree in history", "A valid driver's license"], "A", "detalle", "Conocer la historia local."),
      q("e10-r-197", "What makes Ms. Fischer a strong candidate?", ["She has worked at a museum.", "She speaks a second language.", "She is available all year.", "She has a car."], "B", "cruzar textos", "Habla francés, lo cual es una ventaja."),
      q("e10-r-198", "Which training session can Ms. Fischer most likely attend?", ["May 26", "May 28", "All of them", "May 30"], "D", "cruzar textos", "Tiene exámenes hasta el 28; solo puede el 30."),
      q("e10-r-199", "How does Ms. Fischer meet the public speaking requirement?", ["She has presented to large classes.", "She has led tours before.", "She teaches French.", "She works at a radio station."], "A", "cruzar textos", "Ha dado presentaciones a grupos grandes."),
      q("e10-r-200", "How many visitors will a guide lead at most?", ["15", "20", "25", "30"], "B", "detalle", "Grupos de hasta 20."),
    ]),
  ],
};
