import type { VocabBatch } from "./index";

/** Lote 1 (paso 10): amplía los 12 temas que ya existían. */
export const lote1: VocabBatch = {
  id: "lote-1",
  topics: [
    {
      slug: "oficina",
      title: "Oficina y reuniones",
      words: `
agenda item|n|punto del orden del día|The last agenda item is the holiday schedule.
memorandum|n|memorándum|The director sent a memorandum to all branch managers.
cubicle|n|cubículo|Her cubicle is next to the window on the third floor.
photocopier|n|fotocopiadora|The photocopier on our floor is out of paper again.
filing cabinet|n|archivero|Old contracts are kept in the gray filing cabinet.
clipboard|n|tabla con sujetapapeles|The inspector carried a clipboard with a checklist.
whiteboard|n|pizarrón blanco|Please erase the whiteboard after your meeting.
supply closet|n|armario de suministros|Extra pens are in the supply closet near reception.
break room|n|sala de descanso|The break room has a coffee machine and a microwave.
headquarters|n|sede central|Our headquarters is located in Singapore.
branch office|n|sucursal|The company opened a branch office in Lima last year.
receptionist|n|recepcionista|The receptionist will give you a visitor badge.
correspondence|n|correspondencia|All correspondence with clients must be saved in the system.
paperwork|n|papeleo, trámites|Please finish the paperwork before your first day.
productivity|n|productividad|The new software has improved productivity across the team.
priority|n|prioridad|Answering customer complaints is our top priority.
task|n|tarea|Each task on the list has a clear deadline.
assignment|n|tarea asignada, encargo|My first assignment was to update the client list.
progress report|n|informe de avance|Send me a progress report every Friday afternoon.
outline|v|esbozar, resumir|Ms. Ruiz outlined the main goals of the project.
proofread|v|revisar (un texto) en busca de errores|Please proofread the brochure before it goes to print.
forward|v|reenviar|I'll forward you the message from the client.
circulate|v|hacer circular, distribuir|The manager circulated the new policy to all staff.
convene|v|convocar, reunirse|The committee will convene again next Tuesday.
brainstorm|v|hacer una lluvia de ideas|Let's brainstorm some names for the new product.
prioritize|v|dar prioridad|We need to prioritize the orders from our largest clients.
streamline|v|simplificar, agilizar|The new system will streamline the approval process.
oversee|v|supervisar, dirigir|Ms. Novak will oversee the move to the new office.
attend|v|asistir|All managers must attend the planning session.
chair|v|presidir (una reunión)|Mr. Hale will chair the board meeting this month.
office supplies|n|artículos de oficina|We order office supplies on the first of every month.
off-site|adj|fuera de las instalaciones|The training will be held at an off-site location.
on-site|adj|en las instalaciones|There is an on-site gym for employees.
administrative|adj|administrativo|She provides administrative support to the sales team.
productive|adj|productivo|It was a very productive meeting.
urgent|adj|urgente|Please reply as soon as possible; the matter is urgent.
routine|adj|de rutina, habitual|The technician performed a routine check of the servers.
in person|ph|en persona|I'd prefer to discuss the contract in person.
take notes|ph|tomar notas|Could someone take notes during the call?
call off|ph|cancelar|They called off the meeting because the director was ill.
teleconference|n|teleconferencia|The teleconference with the Paris office starts at nine.
time sheet|n|hoja de horas|Submit your time sheet every Friday before noon.
voice mail|n|buzón de voz|Please leave a message on my voice mail if I don't answer.
`,
    },
    {
      slug: "finanzas",
      title: "Finanzas y compras",
      words: `
accountant|n|contador|Our accountant will prepare the annual tax return.
accounting|n|contabilidad|Send all receipts to the accounting department.
asset|n|activo, bien|The building is the company's most valuable asset.
debt|n|deuda|The company has paid off most of its debt.
loan|n|préstamo|The bakery received a loan to buy new ovens.
interest rate|n|tasa de interés|The bank lowered its interest rate on business loans.
deposit|n|depósito, anticipo|A deposit of 20 percent is required to confirm the order.
expenditure|n|gasto, desembolso|Expenditure on advertising rose sharply last year.
earnings|n|ganancias, ingresos|Quarterly earnings were higher than analysts expected.
shareholder|n|accionista|The shareholders will vote on the merger next week.
stock|n|acciones; existencias|The company's stock rose after the announcement.
investment|n|inversión|The new factory is a long-term investment.
investor|n|inversionista|Several investors are interested in the startup.
tax return|n|declaración de impuestos|Tax returns must be submitted by April 30.
billing|n|facturación|Contact our billing department if you have questions about your invoice.
purchase order|n|orden de compra|Every purchase over $500 needs a signed purchase order.
price range|n|rango de precios|What price range are you considering for the new laptops?
bargain|n|ganga|At that price, the printer is a real bargain.
markup|n|margen de ganancia, recargo|The store adds a 30 percent markup to most products.
surcharge|n|recargo|There is a surcharge for deliveries on Sundays.
fee|n|cuota, tarifa, honorario|The registration fee includes lunch on both days.
allocate|v|asignar (fondos)|The board allocated $50,000 to the training program.
afford|v|poder pagar, permitirse|We can't afford to hire more staff this year.
invest|v|invertir|The company plans to invest in solar panels.
calculate|v|calcular|Please calculate the total cost, including tax.
charge|v|cobrar|The hotel charged us for an extra night by mistake.
owe|v|deber (dinero)|We still owe the supplier for last month's order.
borrow|v|pedir prestado|The firm borrowed money to expand its warehouse.
lend|v|prestar|The bank agreed to lend us the money for the new truck.
finance|v|financiar|The project will be financed by a government grant.
fluctuate|v|fluctuar|Fuel prices fluctuate from month to month.
economical|adj|económico, que ahorra|The new delivery vans are more economical to run.
expensive|adj|caro|Shipping by air is more expensive than by sea.
annual|adj|anual|The annual report will be published in March.
quarterly|adj|trimestral|The quarterly figures show strong growth in Asia.
net|adj|neto|Net profit increased by 6 percent last year.
gross|adj|bruto|Gross sales reached $2 million in December.
nonrefundable|adj|no reembolsable|The deposit for the venue is nonrefundable.
pay off|ph|saldar; dar resultado|Investing in staff training will pay off in the long run.
in the red|ph|con pérdidas, en números rojos|The store was in the red for its first two years.
budget cut|n|recorte de presupuesto|Budget cuts forced us to cancel the team trip.
petty cash|n|caja chica|Small office purchases are paid from petty cash.
cash flow|n|flujo de caja|Better cash flow allowed us to pay suppliers early.
`,
    },
    {
      slug: "recursos-humanos",
      title: "Recursos humanos y empleo",
      words: `
employer|n|empleador|Our employer offers a generous pension plan.
employee|n|empleado|Every employee receives a laptop on the first day.
workforce|n|fuerza laboral, plantilla|Half of our workforce works from home on Fridays.
job opening|n|vacante, puesto disponible|There are three job openings in the design team.
job description|n|descripción del puesto|The job description lists all the main duties.
qualification|n|requisito, título|The main qualification is a degree in engineering.
cover letter|n|carta de presentación|Please send a cover letter along with your résumé.
interview|n|entrevista|The second interview will be with the director.
interviewer|n|entrevistador|The interviewer asked about my experience in sales.
hire|v|contratar|We hired two new accountants last month.
dismiss|v|despedir|He was dismissed for repeatedly missing work.
relocation package|n|paquete de reubicación|The job offer includes a generous relocation package.
evaluate|v|evaluar|Managers evaluate their staff twice a year.
train|v|capacitar|All cashiers are trained to use the new registers.
motivate|v|motivar|A small bonus can motivate staff to work harder.
appoint|v|nombrar, designar|Ms. Chen has been appointed head of marketing.
succeed|v|suceder (en un cargo)|Mr. Ito will succeed Ms. Brown as director.
raise|n|aumento de sueldo|She asked for a raise after her performance review.
salary|n|salario|The salary for this position is negotiable.
wage|n|sueldo (por hora)|The minimum wage will increase next year.
bonus|n|bono|Every employee received a holiday bonus in December.
pension|n|pensión, jubilación|The company contributes to each employee's pension.
paid leave|n|permiso con goce de sueldo|Staff get fifteen days of paid leave each year.
maternity leave|n|licencia de maternidad|She will return from maternity leave in March.
workshop|n|taller|The workshop on leadership is open to all managers.
seminar|n|seminario|The seminar covers new tax regulations.
career|n|carrera profesional|He spent his entire career at the same bank.
expertise|n|experiencia, conocimientos especializados|We need someone with expertise in data analysis.
team player|n|persona que trabaja bien en equipo|We are looking for a team player with good communication skills.
full-time|adj|de tiempo completo|This is a full-time position with benefits.
part-time|adj|de medio tiempo|Many students work part-time in the evenings.
experienced|adj|con experiencia|We need an experienced driver for the night shift.
competent|adj|competente|She is a very competent project manager.
diligent|adj|diligente, aplicado|He is a diligent worker who rarely makes mistakes.
reliable|adj|confiable|We need a reliable person to manage the store.
apply for|ph|solicitar (un puesto)|I'd like to apply for the position of sales assistant.
take over|ph|asumir (un cargo o tarea)|Mr. Gomez will take over the project next week.
step down|ph|renunciar (a un cargo)|The CEO will step down at the end of the year.
lay off|ph|despedir (por recorte)|The factory had to lay off fifty workers.
fill a position|ph|cubrir un puesto|It took three months to fill a position in our legal team.
job fair|n|feria de empleo|We met several strong candidates at the job fair.
onboarding|n|incorporación de nuevos empleados|Our onboarding program for new staff lasts two weeks.
`,
    },
    {
      slug: "viajes",
      title: "Viajes y transporte",
      words: `
passenger|n|pasajero|Passengers must show their passports at the gate.
departure|n|salida|The departure time has been changed to 6:45.
arrival|n|llegada|Our arrival in Tokyo is scheduled for noon.
gate|n|puerta (de embarque)|The flight to Lima will leave from gate 22.
baggage claim|n|recogida de equipaje|Please wait for your suitcases at baggage claim.
overhead compartment|n|compartimento superior|Please place small bags in the overhead compartment.
aisle|n|pasillo|Please keep the aisle clear during the flight.
cabin crew|n|tripulación de cabina|The cabin crew will now serve drinks.
direct flight|n|vuelo directo|There is a direct flight to Seoul every morning.
one-way ticket|n|boleto sencillo|A one-way ticket costs about $200.
platform|n|andén|The train to Boston leaves from platform 4.
timetable|n|horario (de transporte)|Check the timetable for the last bus of the night.
passport|n|pasaporte|Make sure your passport is valid for six months.
visa|n|visa|You will need a business visa to work there.
reservation number|n|número de reserva|Please have your reservation number ready when you call.
check out|ph|registrar la salida (del hotel)|Guests must check out by 11 A.M.
check-in counter|n|mostrador de registro|The check-in counter opens two hours before the flight.
room service|n|servicio a la habitación|Room service is available 24 hours a day.
front desk|n|recepción (de hotel)|Please leave your key at the front desk.
travel agency|n|agencia de viajes|Our travel agency books all business trips.
excursion|n|excursión|The hotel offers a free excursion to the old town.
tourist attraction|n|atracción turística|The castle is the region's main tourist attraction.
route|n|ruta|This route avoids the traffic in the city center.
traffic jam|n|embotellamiento|We were stuck in a traffic jam for an hour.
detour|n|desvío|Drivers must take a detour because of the roadwork.
vehicle|n|vehículo|All vehicles must be parked in the visitor lot.
reroute|v|desviar, cambiar de ruta|The flight was rerouted because of the storm.
cancel|v|cancelar|The airline canceled several flights due to snow.
land|v|aterrizar|The plane landed twenty minutes early.
take off|ph|despegar|The flight will take off as soon as the rain stops.
commuter|n|persona que viaja diariamente al trabajo|The train is crowded with commuters every morning.
domestic|adj|nacional (vuelo)|Domestic flights leave from Terminal 1.
international|adj|internacional|International passengers should arrive three hours early.
punctually|adv|puntualmente|The bus left punctually at eight.
roundtrip fare|n|tarifa de ida y vuelta|The roundtrip fare to Chicago is $320.
travel expenses|n|gastos de viaje|Keep receipts for all your travel expenses.
get on|ph|subir (a un transporte)|Please let passengers off before you get on the train.
get off|ph|bajar (de un transporte)|Get off the bus at the third stop.
pick up|ph|recoger (a alguien o algo)|A driver will pick you up at the airport.
toll|n|peaje|The highway toll is paid electronically at the gate.
travel insurance|n|seguro de viaje|Travel insurance covers lost luggage and flight delays.
`,
    },
    {
      slug: "marketing-ventas",
      title: "Marketing y ventas",
      words: `
advertise|v|anunciar, hacer publicidad|We advertise our products on social media.
brand|n|marca|The brand is popular with young customers.
slogan|n|eslogan|The new slogan is short and easy to remember.
logo|n|logotipo|The logo appears on all our packaging.
target audience|n|público objetivo|Our target audience is people aged 25 to 40.
market research|n|investigación de mercado|Market research shows demand for healthier snacks.
focus group|n|grupo de enfoque|A focus group tested the new flavors.
client|n|cliente|We met the client to discuss the new campaign.
clientele|n|clientela|The restaurant has a loyal clientele.
sales representative|n|representante de ventas|A sales representative will visit your office next week.
quota|n|cuota (de ventas)|Each salesperson has a monthly sales quota.
lead|n|cliente potencial|The trade show gave us more than fifty new leads.
pitch|n|presentación (de venta)|Her pitch to the investors was very convincing.
promotion|n|promoción|The summer promotion ends on August 31.
sample|n|muestra|Free samples will be handed out at the store entrance.
coupon|n|cupón|Use this coupon to get 15 percent off.
retailer|n|minorista|The product is sold by major retailers nationwide.
distributor|n|distribuidor|We are looking for a distributor in South America.
point of sale|n|punto de venta|The product is available at every point of sale in the region.
merchandise display|n|exhibición de mercancía|The merchandise display near the entrance attracts many shoppers.
endorsement|n|respaldo, patrocinio|The athlete's endorsement helped boost sales of the shoes.
testimonial|n|testimonio (de cliente)|The Web site includes testimonials from happy customers.
competitive|adj|competitivo|We offer competitive prices on all models.
persuasive|adj|persuasivo|The ad uses a persuasive message about saving time.
appealing|adj|atractivo|The new packaging is more appealing to children.
best-selling|adj|más vendido|This is our best-selling coffee maker.
boost|v|impulsar, aumentar|The holiday campaign boosted online sales.
attract|v|atraer|The sale attracted hundreds of shoppers.
expand|v|expandir|The company plans to expand into Asia.
reach|v|llegar a, alcanzar|The ad reached over a million viewers.
demonstrate|v|demostrar|The salesperson demonstrated how the machine works.
recommend|v|recomendar|I'd recommend the larger model for your office.
generate|v|generar|The new product generated $1 million in sales.
outsell|v|vender más que|Our new phone could outsell the competition by next year.
discontinue|v|descontinuar|The company will discontinue the older model in May.
word of mouth|ph|de boca en boca|Most of our customers find us by word of mouth.
on sale|ph|en oferta|All winter jackets are on sale this week.
sell out|ph|agotarse|Concert tickets usually sell out in less than two hours.
advertising agency|n|agencia de publicidad|An advertising agency designed our new campaign.
press release|n|comunicado de prensa|We issued a press release about the merger this morning.
`,
    },
    {
      slug: "logistica",
      title: "Logística y envíos",
      words: `
shipping|n|envío|Shipping is free for orders over $50.
carrier|n|transportista, empresa de transporte|We use two carriers for international deliveries.
consignment|n|envío, remesa|The consignment arrived at the port yesterday.
cargo|n|carga|The ship carries cargo between Asia and Europe.
loading dock|n|andén de carga|Trucks unload at the loading dock behind the warehouse.
packing slip|n|lista de empaque|Check the packing slip to make sure nothing is missing.
label|n|etiqueta|Print a shipping label and attach it to the box.
parcel|n|paquete|The parcel was left with your neighbor.
bulk order|n|pedido grande|We offer discounts on bulk orders.
supply chain|n|cadena de suministro|Delays in the supply chain affected our production.
distribution center|n|centro de distribución|Orders are packed at our distribution center in Ohio.
fleet|n|flota|The company has a fleet of forty delivery vans.
route planning|n|planificación de rutas|Good route planning saves fuel and time.
delivery date|n|fecha de entrega|The estimated delivery date is May 12.
proof of delivery|n|comprobante de entrega|The driver will ask for a signature as proof of delivery.
stock level|n|nivel de existencias|We check stock levels every morning.
shortage|n|escasez|A shortage of parts delayed production.
surplus|n|excedente|We have a surplus of winter coats this year.
transport|v|transportar|The furniture will be transported by truck.
ship|v|enviar|Orders placed before noon are shipped the same day.
load|v|cargar|The workers loaded the boxes onto the truck.
unload|v|descargar|It takes an hour to unload a full container.
pack|v|empacar|Please pack the glasses carefully before shipping.
track|v|rastrear|You can track your order on our Web site.
restock|v|reabastecer|We restock the shelves every night.
redirect|v|redirigir (un envío)|The parcel was redirected to our new address.
store|v|almacenar|Chemicals must be stored in a cool, dry place.
sort|v|clasificar|Packages are sorted by destination every morning.
consolidate|v|consolidar, agrupar|We consolidate small orders into one shipment.
damaged|adj|dañado|Two of the boxes arrived damaged.
oversized|adj|de tamaño excesivo|Oversized items are delivered by a special truck.
express|adj|exprés, urgente|Express delivery takes only one day.
overnight|adj|de un día para otro|We sent the documents by overnight delivery.
domestic shipping|n|envío nacional|Domestic shipping takes three to five days.
customs clearance|n|despacho aduanero|Customs clearance can take several days.
by air|ph|por avión|The samples were sent by air.
by sea|ph|por barco|Heavy machinery is usually shipped by sea.
on time|ph|a tiempo|All orders were delivered on time last month.
warehouse manager|n|gerente de almacén|The warehouse manager approved overtime for the weekend.
packaging|n|empaque, embalaje|The new packaging uses much less plastic.
`,
    },
    {
      slug: "tecnologia",
      title: "Tecnología y sistemas",
      words: `
software|n|software, programa|The new accounting software is easy to use.
hardware|n|hardware, equipo físico|We are replacing old hardware in the server room.
application|n|aplicación|Download the application to check your balance.
update|n|actualización|Please install the latest software update.
version|n|versión|The new version of the app includes a dark mode.
browser|n|navegador|The site works best in an up-to-date browser.
download|v|descargar|You can download the user guide from our Web site.
upload|v|subir (archivos)|Please upload your photos by Friday.
log in|ph|iniciar sesión|Log in with your employee number and password.
log out|ph|cerrar sesión|Always log out when you leave your computer.
username|n|nombre de usuario|Your username is your work e-mail address.
account|n|cuenta|Create an account to save your order history.
data|n|datos|The data is stored on secure servers.
backup|n|copia de seguridad|We make a backup of all files every night.
cloud storage|n|almacenamiento en la nube|Our files are kept in cloud storage.
cybersecurity|n|ciberseguridad|All staff must complete cybersecurity training.
firewall|n|cortafuegos|The firewall blocks suspicious traffic from the Internet.
bandwidth|n|ancho de banda|Video calls need a lot of bandwidth.
help desk|n|mesa de ayuda|Call the help desk if your laptop won't start.
technical support|n|soporte técnico|Technical support is available 24 hours a day.
monitor|n|monitor, pantalla|Each desk in our office has two monitors.
keyboard|n|teclado|The keyboard on my laptop is not working.
printer|n|impresora|The printer on the second floor is jammed.
scanner|n|escáner|Use the scanner to send signed contracts.
charger|n|cargador|I left my phone charger in the meeting room.
battery|n|batería|The battery lasts about ten hours.
digital|adj|digital|We're moving all our records to a digital system.
automated|adj|automatizado|The warehouse uses an automated sorting system.
reboot|v|reiniciar|Reboot your computer after installing the update.
crash|v|bloquearse, fallar|The program crashed while I was saving the file.
password reset|n|restablecimiento de contraseña|Request a password reset if you forget your login details.
store data|ph|almacenar datos|We store data in two different locations.
connect|v|conectar|Connect the projector to your laptop with this cable.
navigate|v|navegar, desplazarse (por un sitio)|The new Web site is easier to navigate.
install software|ph|instalar programas|Only IT staff can install software on company laptops.
cutting-edge|adj|de vanguardia|The lab uses cutting-edge equipment for its research.
up to date|ph|actualizado|Keep your antivirus software up to date.
touch screen|n|pantalla táctil|The ticket machine has a large touch screen.
software license|n|licencia de software|Each software license covers up to five users.
`,
    },
    {
      slug: "eventos",
      title: "Eventos y conferencias",
      words: `
conference|n|conferencia, congreso|The conference attracts experts from thirty countries.
convention|n|convención|The annual convention will be held in Las Vegas.
exhibition|n|exposición|The exhibition features new medical equipment.
exhibitor|n|expositor|More than two hundred exhibitors took part in the fair.
booth|n|stand, puesto|Visit our booth to see the latest products.
panel discussion|n|mesa redonda|The panel discussion will focus on remote work.
speaker|n|orador, ponente|The first speaker is a well-known economist.
presentation|n|presentación|Her presentation was the highlight of the day.
cocktail hour|n|hora del cóctel|A cocktail hour will follow the awards ceremony.
participant|n|participante|Each participant will receive a certificate.
organizer|n|organizador|The organizers expect over 3,000 visitors.
program|n|programa|The full program is available online.
name tag|n|gafete con nombre|Please wear your name tag at all times.
registration desk|n|mesa de registro|Pick up your materials at the registration desk.
catering|n|servicio de banquetes|Catering is included in the conference fee.
audiovisual equipment|n|equipo audiovisual|The hotel provides audiovisual equipment for free.
seating chart|n|plano de asientos|The seating chart is posted by the door.
anniversary|n|aniversario|The company is celebrating its 50th anniversary.
fundraiser|n|evento para recaudar fondos|The fundraiser raised $20,000 for the hospital.
charity|n|organización benéfica|All proceeds will go to a local charity.
celebrate|v|celebrar|We celebrated the opening with a small party.
organize|v|organizar|She organized the company picnic this year.
register|v|inscribirse|Register online before May 1 to get a discount.
present|v|presentar|Dr. Lee will present her research on Monday.
welcome|v|dar la bienvenida|The mayor welcomed the visitors to the city.
honor|v|homenajear|The dinner will honor our longest-serving employees.
emcee|n|maestro de ceremonias|The emcee introduced each speaker with a short story.
annual meeting|n|reunión anual|The annual meeting is open to all shareholders.
opening remarks|n|palabras de apertura|The CEO will give the opening remarks.
upcoming|adj|próximo|Please register for the upcoming workshop.
well-attended|adj|muy concurrido|It was a well-attended seminar despite the snow.
sign up|ph|inscribirse|Sign up for the tour at the front desk.
set up|ph|montar, instalar|The staff will set up the stage this afternoon.
take place|ph|tener lugar|The ceremony will take place in the main hall.
guest list|n|lista de invitados|Please send me the final guest list by Friday.
closing ceremony|n|ceremonia de clausura|Awards will be presented at the closing ceremony.
`,
    },
    {
      slug: "contratos",
      title: "Contratos y asuntos legales",
      words: `
terms|n|términos, condiciones|Please read the terms carefully before signing.
provision|n|disposición, cláusula|The contract includes a provision for early termination.
counterparty|n|contraparte|The counterparty asked for more time to review the terms.
signatory|n|firmante|Each signatory will receive a copy of the contract.
obligation|n|obligación|The supplier has an obligation to deliver on time.
penalty|n|penalización, multa|There is a penalty for late payment.
renewal|n|renovación|The contract is due for renewal in June.
expiration date|n|fecha de vencimiento|The expiration date is printed on the card.
negotiation|n|negociación|Negotiations with the union lasted three weeks.
settlement|n|acuerdo, liquidación|The two companies reached a settlement.
lawyer|n|abogado|Our lawyer will review the lease.
attorney|n|abogado, apoderado|Please contact our attorney with any questions.
legal|adj|legal, jurídico|We need legal advice before we sign.
binding agreement|n|acuerdo vinculante|Once signed, this is a binding agreement.
confidentiality agreement|n|acuerdo de confidencialidad|All visitors must sign a confidentiality agreement.
license|n|licencia, permiso|You need a license to sell alcohol.
permit|n|permiso (oficial)|The city issued a building permit last week.
copyright|n|derechos de autor|The photos are protected by copyright.
patent|n|patente|The company holds a patent for the design.
regulation compliance|n|cumplimiento normativo|Regulation compliance is checked every year.
sign|v|firmar|Please sign the contract on the last page.
review|v|revisar|Our team will review the proposal this week.
revise|v|modificar, corregir|We revised the agreement after the meeting.
approve|v|aprobar|The board approved the new contract.
reject|v|rechazar|The client rejected our first offer.
agree to|ph|aceptar, estar de acuerdo con|Both sides agreed to the new terms.
violate|v|infringir, violar|The company violated the safety rules.
extend|v|prorrogar, extender|We would like to extend the contract for one more year.
cancel a contract|ph|rescindir un contrato|You can cancel the contract with thirty days' notice.
null and void|ph|nulo y sin efecto|The old agreement is now null and void.
in writing|ph|por escrito|Please confirm the changes in writing.
under contract|ph|bajo contrato|The builder is under contract to finish by May.
fine print|n|letra pequeña|Always read the fine print before you sign.
mutual|adj|mutuo|The partnership is based on mutual trust.
legally binding|adj|legalmente vinculante|A signed quote is legally binding for both sides.
draft contract|n|borrador de contrato|Our lawyer sent us the draft contract yesterday.
`,
    },
    {
      slug: "vivienda",
      title: "Vivienda y bienes raíces",
      words: `
apartment|n|departamento|The apartment has two bedrooms and a balcony.
unit|n|unidad (de vivienda o local)|There are forty units in the building.
rent|n|renta, alquiler|The rent is due on the first day of each month.
utility bill|n|recibo de servicios|The utility bill includes water and electricity.
neighborhood|n|vecindario, colonia|The neighborhood has good schools and parks.
real estate agent|n|agente inmobiliario|A real estate agent showed us three houses.
open house|n|jornada de puertas abiertas (venta)|There is an open house on Sunday afternoon.
floor plan|n|plano|The floor plan shows a large kitchen.
square meter|n|metro cuadrado|The office is 120 square meters.
studio apartment|n|estudio, monoambiente|She rents a small studio apartment downtown.
building manager|n|administrador del edificio|Report any problems to the building manager.
maintenance request|n|solicitud de mantenimiento|Submit a maintenance request through the online portal.
plumber|n|plomero|The plumber fixed the leak in the kitchen.
electrician|n|electricista|An electrician will check the wiring tomorrow.
repair|n|reparación|The repairs will take about two weeks.
lease agreement|n|contrato de arrendamiento|The lease agreement is for twelve months.
move out|ph|mudarse (de un lugar)|Tenants must give notice before they move out.
relocate|v|reubicarse, mudarse|The family relocated to Denver for work.
furnish|v|amueblar|The company will furnish the apartment for new staff.
appraise|v|valuar, tasar|The house was appraised at $350,000.
sublet|v|subarrendar|Tenants may not sublet their apartments.
leak|n|fuga, gotera|There is a leak in the bathroom ceiling.
heating|n|calefacción|The heating is included in the rent.
air conditioning|n|aire acondicionado|All of the guest rooms have air conditioning.
parking space|n|lugar de estacionamiento|Each unit comes with one parking space.
balcony|n|balcón|The balcony has a view of the river.
newly built|adj|de construcción reciente|The newly built homes sold quickly.
affordable housing|n|vivienda asequible|The city plans to build more affordable housing.
well-maintained|adj|bien conservado|It's an old but well-maintained building near the park.
pet-friendly|adj|que admite mascotas|We are looking for a pet-friendly apartment.
within walking distance|ph|a poca distancia a pie|The station is within walking distance.
up for sale|ph|en venta|The house next door is up for sale.
move-in date|n|fecha de mudanza|The move-in date for the new tenants is June 1.
renovation|n|remodelación|The renovation of the lobby is almost finished.
`,
    },
    {
      slug: "salud",
      title: "Salud y bienestar",
      words: `
patient|n|paciente|The patient is waiting in Room 3.
nurse|n|enfermero|The nurse will take your blood pressure.
medical record|n|expediente médico|Please bring your medical records to the appointment.
medication|n|medicamento|Take this medication twice a day after meals.
dosage|n|dosis|Do not exceed the recommended dosage.
treatment|n|tratamiento|The treatment usually lasts two weeks.
diagnosis|n|diagnóstico|The doctor will explain the diagnosis.
surgery|n|cirugía|She is recovering from knee surgery.
specialist|n|especialista|Your doctor may refer you to a specialist.
health insurance|n|seguro médico|Health insurance is included in your benefits.
vaccination|n|vacunación|Free flu vaccinations are offered in October.
injury|n|lesión|Report any injury to your supervisor immediately.
exercise|n|ejercicio|Regular exercise helps employees feel more relaxed.
diet|n|dieta, alimentación|A balanced diet is important for good health.
stress|n|estrés|Long working hours can cause a lot of stress.
waiting room|n|sala de espera|Please have a seat in the waiting room.
refer|v|remitir, derivar|Dr. Kim referred me to a heart specialist.
prescribe|v|recetar|The doctor prescribed a cream for the rash.
recovery|n|recuperación|Her recovery after the operation was faster than expected.
examine|v|examinar|The doctor examined my throat and both ears.
admit|v|ingresar (en un hospital)|She was admitted to the hospital last night.
cancel an appointment|ph|cancelar una cita|Please call if you need to cancel an appointment.
healthy|adj|saludable|The cafeteria now offers more healthy options.
medical|adj|médico|You need a medical certificate for sick leave.
contagious|adj|contagioso|Stay home if you have a contagious illness.
chronic|adj|crónico|She suffers from chronic back pain.
over-the-counter|adj|de venta libre|You can buy this over-the-counter medicine at any pharmacy.
feel under the weather|ph|sentirse mal|I'm feeling under the weather, so I'll work from home.
get a checkup|ph|hacerse un chequeo|It's a good idea to get a checkup every year.
stay in shape|ph|mantenerse en forma|He walks to work to stay in shape.
pharmacist|n|farmacéutico|Ask the pharmacist about possible side effects.
side effect|n|efecto secundario|Feeling sleepy is a common side effect of this medicine.
`,
    },
    {
      slug: "atencion-cliente",
      title: "Atención al cliente",
      words: `
customer service|n|servicio al cliente|Customer service is open until 8 P.M.
hotline|n|línea directa|Call our hotline for urgent problems.
call center|n|centro de llamadas|Our call center handles over 500 calls a day.
case number|n|número de caso|Please write down your case number.
request|n|solicitud, petición|We received your request for a refund.
issue|n|problema, asunto|We are working to solve the issue as quickly as possible.
satisfaction survey|n|encuesta de satisfacción|Please complete our short satisfaction survey.
loyalty program|n|programa de lealtad|Members of our loyalty program earn points.
membership|n|membresía|Your membership includes free shipping on every order.
apology|n|disculpa|Please accept our apology for the delay.
assistance|n|asistencia, ayuda|If you need assistance, press zero.
patience|n|paciencia|Thank you for your patience while we fix the problem.
accommodate a request|ph|atender una solicitud|We'll do our best to accommodate your request.
assure|v|asegurar, garantizar|I assure you the problem will be fixed today.
respond|v|responder|We respond to all e-mails within 24 hours.
handle|v|manejar, atender|She handles all complaints about late deliveries.
replace|v|reemplazar|We will replace the damaged item for free.
appreciate|v|agradecer, valorar|We really appreciate your business and your feedback.
inform|v|informar|We will inform you when your order ships.
notify|v|notificar|You will be notified by e-mail.
clarify|v|aclarar|Could you clarify what you mean by "late"?
compensate for|ph|compensar por|We will compensate you for the inconvenience.
dissatisfied|adj|insatisfecho|If you are dissatisfied, we'll refund your money.
helpful|adj|servicial, útil|The hotel staff were very helpful during our stay.
prompt|adj|rápido, inmediato|Thank you for your prompt reply.
polite|adj|educado|Always be polite, even with difficult customers.
responsive|adj|que responde con rapidez|Our support team is very responsive.
frequently asked questions|n|preguntas frecuentes|Check the frequently asked questions page first.
hold the line|ph|esperar en la línea|Please hold the line while I check your order.
get back to|ph|volver a comunicarse con|I'll get back to you by the end of the day.
deal with|ph|ocuparse de|The manager will deal with your complaint.
make up for|ph|compensar|We'd like to make up for the delay with a free gift.
look forward to|ph|esperar con interés|We look forward to serving you again.
sorry for the inconvenience|ph|disculpe las molestias|Sorry for the inconvenience caused by the delay.
complaint form|n|formulario de quejas|Fill out the complaint form at the service desk.
`,
    },
  ],
};
