import type { VocabWord } from "@/lib/types";

/**
 * Vocabulario ampliado en formato compacto: "término|tipo|significado|ejemplo".
 * Tipos: n = sustantivo, v = verbo, adj = adjetivo, adv = adverbio, ph = expresión.
 */
const POS = { n: "noun", v: "verb", adj: "adjective", adv: "adverb", ph: "phrase" } as const;

export function parseWords(block: string): VocabWord[] {
  if (!block.trim()) return [];
  return block
    .trim()
    .split("\n")
    .map((line) => {
      const [term, pos, es, example] = line.split("|").map((s) => s.trim());
      return { term, pos: POS[pos as keyof typeof POS], es, example };
    });
}

/** Palabras extra para los temas que ya existían. */
export const extraWords: Record<string, string> = {
  oficina: `
memo|n|memorándum, comunicado interno|Please read the memo about the new parking rules.
schedule|n|horario, calendario, agenda|The project is ahead of schedule.
proposal|n|propuesta|The board approved the marketing proposal.
department|n|departamento, área|Please send your request to the human resources department.
conference call|n|llamada en conferencia|The conference call with the Tokyo team starts at 8 A.M.
reschedule|v|reprogramar|Can we reschedule the interview for Thursday?
delegate|v|delegar|A good manager knows how to delegate tasks.
stationery|n|artículos de papelería|Order more stationery before the supply runs out.
coordinate|v|coordinar|Ms. Park will coordinate the visit of our clients.
facilitate|v|facilitar|The new software will facilitate communication between offices.
adjourn|v|levantar (una sesión), suspender|The meeting was adjourned at 5 P.M.
handout|n|material impreso que se reparte|Handouts will be distributed at the start of the seminar.
workload|n|carga de trabajo|We hired an assistant to reduce Mr. Lee's workload.
extension|n|extensión (telefónica); prórroga|Call me at extension 412. / We asked for an extension on the deadline.
tentative|adj|provisional, no confirmado|The tentative date for the launch is May 10.
mandatory|adj|obligatorio|Attendance at the safety training is mandatory.
confidential|adj|confidencial|These documents are strictly confidential.
punctual|adj|puntual|Please be punctual for the 9 A.M. session.
in advance|ph|con anticipación|Book the conference room at least two days in advance.
follow up|ph|dar seguimiento|I'll follow up with the client next week.
keep track of|ph|llevar el control de|We use a spreadsheet to keep track of expenses.
at your earliest convenience|ph|en cuanto le sea posible|Please reply at your earliest convenience.
overtime|n|horas extra|Staff who work overtime will be paid time and a half.
`,
  finanzas: `
quote|n|cotización|The contractor gave us a quote of $4,000.
receipt|n|recibo, comprobante|Keep the receipt in case you need to return the item.
balance|n|saldo|The remaining balance is due on delivery.
transaction|n|transacción, operación|All transactions are recorded automatically.
withdraw|v|retirar (dinero)|You can withdraw cash at any of our branches.
outstanding|adj|pendiente (de pago); sobresaliente|Please pay the outstanding amount by Friday.
overdue|adj|vencido, atrasado|This invoice is thirty days overdue.
fiscal|adj|fiscal|Our fiscal year ends on March 31.
audit|n|auditoría|The annual audit will take place in January.
profit|n|ganancia, utilidad|The company reported a record profit this year.
deduct|v|descontar, deducir|Taxes are deducted from your monthly salary.
waive|v|exonerar, no cobrar|We will waive the delivery fee for orders over $100.
installment|n|plazo, cuota|You can pay for the sofa in six monthly installments.
merchandise|n|mercancía|All merchandise is 20 percent off this week.
voucher|n|vale, cupón|Guests receive a voucher for a free breakfast.
in bulk|ph|al por mayor, en grandes cantidades|We save money by buying paper in bulk.
cost-effective|adj|rentable, económico|Online ads are more cost-effective than TV.
exceed|v|exceder, superar|Sales exceeded our expectations.
financial statement|n|estado financiero|The financial statements are published every quarter.
lucrative|adj|lucrativo, rentable|The contract with the airline is very lucrative.
`,
  "recursos-humanos": `
recruit|v|reclutar|We plan to recruit ten engineers this year.
candidate|n|candidato|Three candidates were invited for a second interview.
reference|n|referencia (laboral)|Please provide two professional references.
payroll|n|nómina|Questions about your salary should go to the payroll department.
personnel|n|personal, plantilla|All personnel must wear an ID badge.
probation|n|periodo de prueba|New employees are on probation for three months.
vacancy|n|vacante|We have a vacancy for a sales assistant.
resign|v|renunciar|Mr. Ortiz resigned to start his own business.
performance review|n|evaluación de desempeño|Performance reviews take place every December.
credentials|n|credenciales, títulos|Her credentials include an MBA and ten years of experience.
internship|n|pasantía, prácticas|The internship lasts six months and is paid.
mentor|n|mentor|Each new hire is assigned a mentor.
compensation|n|remuneración|The position offers competitive compensation.
entry-level|adj|de nivel inicial|This is an entry-level position; no experience is required.
flexible|adj|flexible|We offer flexible working hours.
commute|n|trayecto diario al trabajo|My commute takes about forty minutes.
on leave|ph|de licencia, de permiso|Ms. Rivera is on leave until next month.
in charge of|ph|a cargo de|Who is in charge of the new project?
transfer|v|trasladar, transferir|He was transferred to the Madrid office.
seniority|n|antigüedad|Vacation days increase with seniority.
`,
  viajes: `
boarding pass|n|pase de abordar|Please have your boarding pass ready at the gate.
layover|n|escala|We have a three-hour layover in Dallas.
aisle seat|n|asiento de pasillo|I'd prefer an aisle seat, please.
carry-on|n|equipaje de mano|Each passenger may bring one carry-on bag.
customs|n|aduana|You'll have to go through customs after landing.
destination|n|destino|Lisbon is a popular destination for business travelers.
connecting flight|n|vuelo de conexión|I missed my connecting flight in Chicago.
check in|ph|registrarse (hotel, vuelo)|Guests can check in after 3 P.M.
shuttle|n|transporte de enlace|A free shuttle runs between the hotel and the airport.
rental car|n|auto de alquiler|We'll pick up the rental car at the airport.
amenities|n|servicios, comodidades|Hotel amenities include a pool and a gym.
complimentary|adj|gratuito, de cortesía|Complimentary breakfast is served from 6 to 10.
terminal|n|terminal|International flights leave from Terminal B.
sightseeing|n|turismo, visitar lugares|We'll have a free afternoon for sightseeing.
expire|v|vencer, caducar|Your passport expires next month.
overbooked|adj|con sobreventa|The flight was overbooked, so I took a later one.
scenic|adj|panorámico, pintoresco|We took the scenic route along the coast.
en route|ph|en camino|The driver is en route to the hotel.
jet lag|n|desfase horario|I always have jet lag after flying to Asia.
valid|adj|válido, vigente|This ticket is valid for one month.
`,
  "marketing-ventas": `
advertisement|n|anuncio|The advertisement will run in three newspapers.
endorse|v|respaldar, promocionar|A famous athlete endorses our running shoes.
feedback|n|comentarios, opinión|Customer feedback has been very positive.
market share|n|cuota de mercado|We want to increase our market share in Brazil.
consumer|n|consumidor|Consumers are spending more online.
demographic|n|grupo demográfico|Our target demographic is people aged 25 to 40.
promotional|adj|promocional|Promotional materials will be sent to all stores.
retail|n|venta al por menor|She has ten years of experience in retail.
wholesale|n|venta al por mayor|We sell wholesale to restaurants and hotels.
prospective|adj|potencial, futuro|We met with several prospective clients.
persuade|v|convencer, persuadir|The ad aims to persuade young people to try the app.
trend|n|tendencia|Online shopping is a growing trend.
outlet|n|tienda (de descuento); punto de venta|The company has outlets in every major city.
sponsor|v|patrocinar|Our firm sponsors the city marathon.
trade show|n|feria comercial|We'll present the new model at the trade show in May.
exclusive|adj|exclusivo|Members get exclusive access to our sales.
innovative|adj|innovador|The judges praised the innovative design.
free of charge|ph|sin costo, gratis|Installation is free of charge.
publicity|n|publicidad, difusión|The award brought a lot of publicity to the company.
rebate|n|reembolso parcial|Send the form to receive a $50 rebate.
`,
  logistica: `
freight|n|carga, flete|Freight costs have risen this year.
dispatch|v|despachar, enviar|Orders are dispatched within 24 hours.
manufacture|v|fabricar|The parts are manufactured in Mexico.
assembly line|n|línea de ensamblaje|The assembly line was stopped for maintenance.
quality control|n|control de calidad|Every product goes through quality control.
forklift|n|montacargas|Only trained staff may operate the forklift.
pallet|n|tarima, palé|Each pallet holds forty boxes.
container|n|contenedor|The container arrived at the port on Monday.
distribute|v|distribuir|We distribute our products to 300 stores.
backorder|n|pedido pendiente (sin existencias)|The blue model is on backorder until June.
expedite|v|agilizar, acelerar|Can you expedite the shipment? We need it Friday.
fragile|adj|frágil|Handle with care: the contents are fragile.
perishable|adj|perecedero|Perishable goods must be kept refrigerated.
recall|n|retiro (de un producto del mercado)|The company announced a recall of 5,000 heaters.
specifications|n|especificaciones|The parts did not meet our specifications.
output|n|producción|The factory's output increased by 12 percent.
capacity|n|capacidad|The warehouse is operating at full capacity.
logistics|n|logística|She manages logistics for our European operations.
courier|n|mensajería, mensajero|The documents were sent by courier.
in transit|ph|en tránsito, en camino|Your package is currently in transit.
`,
  tecnologia: `
compatible|adj|compatible|The app is compatible with most smartphones.
network|n|red|The network will be down for maintenance tonight.
server|n|servidor|All files are stored on a secure server.
database|n|base de datos|Customer information is kept in a database.
encrypt|v|cifrar, encriptar|All messages are encrypted for security.
interface|n|interfaz|The new interface is much easier to use.
outage|n|corte, interrupción (del servicio)|A power outage shut down the system for an hour.
technician|n|técnico|A technician will come to fix the printer.
glitch|n|falla técnica menor|A glitch in the software caused the delay.
configure|v|configurar|IT will configure your laptop before your first day.
spreadsheet|n|hoja de cálculo|I'll send you the figures in a spreadsheet.
device|n|dispositivo|Please turn off all electronic devices.
wireless|adj|inalámbrico|Wireless Internet is available in the lobby.
storage|n|almacenamiento|The plan includes 1 terabyte of cloud storage.
subscription|n|suscripción|Your subscription will renew automatically.
portal|n|portal (web)|Submit your expenses through the employee portal.
restart|v|reiniciar|Restart your computer to complete the update.
customize|v|personalizar|You can customize the dashboard to show your reports.
intranet|n|intranet (red interna)|The holiday schedule is posted on the intranet.
obsolete|adj|obsoleto|The old system is obsolete and will be replaced.
`,
};

/** Temas nuevos. */
export const extraTopics: { slug: string; title: string; words: string }[] = [
  {
    slug: "eventos",
    title: "Restaurantes y eventos",
    words: `
cater|v|dar servicio de comida (catering)|A local restaurant will cater the event.
banquet|n|banquete|The awards banquet will be held at the Grand Hotel.
venue|n|lugar (del evento), sede|We're still looking for a venue for the conference.
appetizer|n|entrada, aperitivo|We ordered two appetizers to share.
entrée|n|plato principal|All entrées come with a salad.
beverage|n|bebida|Beverages are not included in the price.
gratuity|n|propina|A 15 percent gratuity is added for groups of eight or more.
buffet|n|bufé|A breakfast buffet is served in the main dining room.
host|v|organizar, ser anfitrión|Our company will host the annual meeting this year.
RSVP|v|confirmar asistencia|Please RSVP by June 1.
refreshments|n|refrigerios|Light refreshments will be served after the talk.
dietary restrictions|n|restricciones alimentarias|Let us know about any dietary restrictions.
keynote|n|discurso principal|The CEO will give the keynote speech.
reception|n|recepción, cóctel|A reception will follow the ceremony.
gala|n|gala|Tickets for the charity gala sold out quickly.
admission|n|entrada, admisión|Admission is free for children under 12.
attire|n|vestimenta|Business attire is required for the dinner.
sold out|ph|agotado|The concert is completely sold out.
cuisine|n|cocina (estilo de comida)|The restaurant is known for its Italian cuisine.
takeout|n|comida para llevar|Let's order takeout for the team tonight.
specialty|n|especialidad|Grilled fish is the chef's specialty.
registration|n|inscripción, registro|Registration opens at 8 A.M. in the lobby.
award ceremony|n|ceremonia de premios|The award ceremony starts at 7 P.M.
be seated|ph|tomar asiento|Guests will be seated at 6:30.
ingredient|n|ingrediente|We only use fresh, local ingredients.
`,
  },
  {
    slug: "contratos",
    title: "Contratos y temas legales",
    words: `
contract|n|contrato|Please sign the contract and return a copy.
agreement|n|acuerdo, convenio|Both companies reached an agreement last week.
clause|n|cláusula|The contract includes a clause about late payments.
terms and conditions|n|términos y condiciones|Read the terms and conditions before you sign.
renew|v|renovar|We decided to renew the contract for two more years.
terminate|v|rescindir, dar por terminado|Either party may terminate the agreement with 30 days' notice.
comply with|ph|cumplir con|All products must comply with safety standards.
regulation|n|norma, reglamento|New regulations take effect in January.
policy|n|política, póliza|Our return policy allows refunds within 30 days.
liability|n|responsabilidad (legal)|The company accepts no liability for lost items.
warranty|n|garantía|The laptop comes with a two-year warranty.
negotiate|v|negociar|We negotiated a lower price with the supplier.
binding|adj|vinculante, obligatorio|The agreement is legally binding.
amendment|n|enmienda, modificación|The lawyer suggested an amendment to section 4.
party|n|parte (de un contrato)|Both parties must sign the document.
effective|adj|vigente, en vigor|The new prices are effective from May 1.
breach|n|incumplimiento, violación|Sharing the data would be a breach of contract.
disclose|v|revelar, divulgar|Employees may not disclose client information.
authorize|v|autorizar|Only managers can authorize refunds.
dispute|n|disputa, conflicto|The dispute was settled out of court.
enforce|v|hacer cumplir|Security will enforce the no-parking rule.
in accordance with|ph|de acuerdo con, conforme a|Payments will be made in accordance with the contract.
draft|n|borrador|I'll send you the first draft of the agreement.
signature|n|firma|We still need your signature on page three.
legal department|n|departamento legal|The legal department must review all contracts.
`,
  },
  {
    slug: "vivienda",
    title: "Vivienda e inmuebles",
    words: `
tenant|n|inquilino|The tenant must give two months' notice before moving out.
landlord|n|casero, arrendador|The landlord agreed to repair the heater.
lease|n|contrato de arrendamiento|We signed a three-year lease for the office.
utilities|n|servicios (luz, agua, gas)|Rent includes all utilities except Internet.
property|n|propiedad, inmueble|The property is located near the train station.
real estate|n|bienes raíces|She works for a real estate agency.
furnished|adj|amueblado|We're looking for a furnished apartment.
spacious|adj|amplio, espacioso|The new office is bright and spacious.
renovate|v|renovar, remodelar|The building was renovated last year.
maintenance|n|mantenimiento|Report any problems to the maintenance staff.
mortgage|n|hipoteca|They took out a mortgage to buy the house.
security deposit|n|depósito de garantía|The security deposit is equal to one month's rent.
residential|adj|residencial|The office is in a quiet residential area.
commercial|adj|comercial|The ground floor is used for commercial space.
vacant|adj|desocupado, vacío|The apartment has been vacant for two months.
inspect|v|inspeccionar|An engineer will inspect the building on Friday.
occupy|v|ocupar|Our company occupies the top three floors.
listing|n|anuncio (de una propiedad)|I saw the listing for the apartment online.
move in|ph|mudarse (a un lugar)|You can move in on the first of the month.
appliance|n|electrodoméstico|The kitchen comes with new appliances.
`,
  },
  {
    slug: "salud",
    title: "Salud y seguros",
    words: `
appointment|n|cita|I have a doctor's appointment at ten.
prescription|n|receta médica|You'll need a prescription for this medicine.
pharmacy|n|farmacia|The pharmacy is open until 9 P.M.
clinic|n|clínica|The clinic offers free flu shots for employees.
physician|n|médico|Please consult your physician before starting.
symptom|n|síntoma|Stay home if you have any flu symptoms.
checkup|n|chequeo médico|I go for a checkup once a year.
insurance|n|seguro|Our health insurance covers dental care.
coverage|n|cobertura|Check your coverage before booking the treatment.
premium|n|prima (de seguro)|Insurance premiums will rise next year.
claim|n|reclamación (al seguro)|Submit your claim with the original receipts.
fitness|n|condición física|The company offers a fitness program for staff.
nutrition|n|nutrición|The workshop covers nutrition and sleep.
wellness|n|bienestar|Our wellness program includes yoga classes.
sick leave|n|incapacidad, baja por enfermedad|Employees get ten days of paid sick leave.
allergic|adj|alérgico|Is anyone allergic to nuts?
recover|v|recuperarse|Mr. Hall is recovering from surgery.
emergency|n|emergencia|In case of emergency, call this number.
dental|adj|dental|The plan includes dental and vision care.
first aid|n|primeros auxilios|A first aid kit is kept in the kitchen.
`,
  },
  {
    slug: "atencion-cliente",
    title: "Atención al cliente",
    words: `
inquiry|n|consulta|Thank you for your inquiry about our services.
complaint|n|queja|We received a complaint about the late delivery.
representative|n|representante, agente|A customer service representative will help you.
resolve|v|resolver|The issue was resolved within an hour.
apologize|v|disculparse|We apologize for the delay.
inconvenience|n|molestia, inconveniente|We're sorry for any inconvenience this may cause.
satisfaction|n|satisfacción|Customer satisfaction is our top priority.
return policy|n|política de devoluciones|Our return policy allows returns within 30 days.
exchange|v|cambiar (un producto)|You can exchange the shirt for a different size.
replacement|n|reemplazo|We'll send you a replacement free of charge.
on hold|ph|en espera (al teléfono); en pausa|I was on hold for twenty minutes.
courteous|adj|cortés, amable|The staff were courteous and helpful.
assist|v|ayudar, asistir|How may I assist you today?
escalate|v|escalar (a un nivel superior)|I'll escalate your request to my manager.
toll-free|adj|gratuito (número telefónico)|Call our toll-free number for help.
for your convenience|ph|para su comodidad|For your convenience, we're open on Sundays.
valued customer|n|cliente apreciado|As a valued customer, you get 10 percent off.
look into|ph|investigar, revisar|I'll look into the problem and call you back.
compensate|v|compensar|We'll compensate you for the damaged items.
accommodate|v|dar cabida, atender (una solicitud)|We'll do our best to accommodate your request.
`,
  },
];
