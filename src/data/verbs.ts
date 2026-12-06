/**
 * Verbos frecuentes del TOEIC con todas sus formas.
 * Formato compacto: "base|3ª persona|pasado|participio|-ing|significado|r" (r = regular, i = irregular)
 */
export interface Verb {
  base: string;
  s3: string;
  past: string;
  pp: string;
  ing: string;
  es: string;
  regular: boolean;
}

const RAW = `
be|is|was/were|been|being|ser, estar|i
have|has|had|had|having|tener, haber|i
do|does|did|done|doing|hacer|i
accept|accepts|accepted|accepted|accepting|aceptar|r
achieve|achieves|achieved|achieved|achieving|lograr|r
announce|announces|announced|announced|announcing|anunciar|r
apply|applies|applied|applied|applying|solicitar, aplicar|r
approve|approves|approved|approved|approving|aprobar|r
arrange|arranges|arranged|arranged|arranging|organizar, acordar|r
arrive|arrives|arrived|arrived|arriving|llegar|r
attend|attends|attended|attended|attending|asistir|r
begin|begins|began|begun|beginning|empezar|i
bring|brings|brought|brought|bringing|traer|i
build|builds|built|built|building|construir|i
buy|buys|bought|bought|buying|comprar|i
cancel|cancels|canceled|canceled|canceling|cancelar|r
choose|chooses|chose|chosen|choosing|elegir|i
come|comes|came|come|coming|venir|i
complete|completes|completed|completed|completing|completar|r
confirm|confirms|confirmed|confirmed|confirming|confirmar|r
deliver|delivers|delivered|delivered|delivering|entregar|r
develop|develops|developed|developed|developing|desarrollar|r
drive|drives|drove|driven|driving|manejar|i
expand|expands|expanded|expanded|expanding|expandir|r
find|finds|found|found|finding|encontrar|i
finish|finishes|finished|finished|finishing|terminar|r
forget|forgets|forgot|forgotten|forgetting|olvidar|i
get|gets|got|gotten|getting|obtener, conseguir|i
give|gives|gave|given|giving|dar|i
go|goes|went|gone|going|ir|i
grow|grows|grew|grown|growing|crecer|i
hire|hires|hired|hired|hiring|contratar|r
hold|holds|held|held|holding|sostener, celebrar (un evento)|i
improve|improves|improved|improved|improving|mejorar|r
increase|increases|increased|increased|increasing|aumentar|r
keep|keeps|kept|kept|keeping|mantener, guardar|i
know|knows|knew|known|knowing|saber, conocer|i
launch|launches|launched|launched|launching|lanzar|r
lead|leads|led|led|leading|dirigir|i
leave|leaves|left|left|leaving|salir, dejar|i
lend|lends|lent|lent|lending|prestar|i
make|makes|made|made|making|hacer, fabricar|i
manage|manages|managed|managed|managing|administrar|r
meet|meets|met|met|meeting|reunirse, conocer|i
move|moves|moved|moved|moving|mover, mudarse|r
offer|offers|offered|offered|offering|ofrecer|r
open|opens|opened|opened|opening|abrir|r
order|orders|ordered|ordered|ordering|pedir, ordenar|r
organize|organizes|organized|organized|organizing|organizar|r
pay|pays|paid|paid|paying|pagar|i
plan|plans|planned|planned|planning|planear|r
postpone|postpones|postponed|postponed|postponing|posponer|r
prepare|prepares|prepared|prepared|preparing|preparar|r
provide|provides|provided|provided|providing|proporcionar|r
put|puts|put|put|putting|poner|i
raise|raises|raised|raised|raising|subir, recaudar|r
receive|receives|received|received|receiving|recibir|r
reduce|reduces|reduced|reduced|reducing|reducir|r
require|requires|required|required|requiring|requerir|r
review|reviews|reviewed|reviewed|reviewing|revisar|r
rise|rises|rose|risen|rising|subir, aumentar|i
run|runs|ran|run|running|correr, dirigir (un negocio)|i
say|says|said|said|saying|decir|i
schedule|schedules|scheduled|scheduled|scheduling|programar|r
see|sees|saw|seen|seeing|ver|i
sell|sells|sold|sold|selling|vender|i
send|sends|sent|sent|sending|enviar|i
set|sets|set|set|setting|establecer, fijar|i
ship|ships|shipped|shipped|shipping|enviar (mercancía)|r
speak|speaks|spoke|spoken|speaking|hablar|i
spend|spends|spent|spent|spending|gastar, pasar (tiempo)|i
submit|submits|submitted|submitted|submitting|entregar, enviar|r
take|takes|took|taken|taking|tomar, llevar|i
teach|teaches|taught|taught|teaching|enseñar|i
tell|tells|told|told|telling|decir, contar|i
think|thinks|thought|thought|thinking|pensar|i
train|trains|trained|trained|training|capacitar|r
understand|understands|understood|understood|understanding|entender|i
win|wins|won|won|winning|ganar|i
work|works|worked|worked|working|trabajar|r
write|writes|wrote|written|writing|escribir|i
`;

export const verbs: Verb[] = RAW.trim()
  .split("\n")
  .map((line) => {
    const [base, s3, past, pp, ing, es, r] = line.split("|");
    return { base, s3, past, pp, ing, es, regular: r === "r" };
  });

export const getVerb = (base: string) => verbs.find((v) => v.base === base);

/** Familias de palabras: sustantivo, verbo, adjetivo y adverbio de la misma raíz. */
export interface WordFamily {
  noun: string;
  verb: string;
  adjective: string;
  adverb: string;
  es: string;
}

const FAMILIES = `
decision|decide|decisive|decisively|decidir
competition|compete|competitive|competitively|competir
production|produce|productive|productively|producir
success|succeed|successful|successfully|tener éxito
efficiency|—|efficient|efficiently|eficiencia
attraction|attract|attractive|attractively|atraer
creation|create|creative|creatively|crear
effectiveness|—|effective|effectively|eficacia
expansion|expand|expansive|expansively|expandir
improvement|improve|improved|—|mejorar
reliability|rely|reliable|reliably|confiar
satisfaction|satisfy|satisfactory|satisfactorily|satisfacer
completion|complete|complete|completely|completar
addition|add|additional|additionally|agregar
operation|operate|operational|operationally|operar
regulation|regulate|regulatory|—|regular (normar)
promotion|promote|promotional|—|promover, ascender
profession|—|professional|professionally|profesión
convenience|—|convenient|conveniently|conveniencia
importance|—|important|importantly|importancia
difference|differ|different|differently|diferir
dependence|depend|dependent|dependently|depender
excellence|excel|excellent|excellently|sobresalir
responsibility|—|responsible|responsibly|responsabilidad
preparation|prepare|preparatory|—|preparar
attention|attend|attentive|attentively|atender
expectation|expect|expected|expectedly|esperar
organization|organize|organized|—|organizar
information|inform|informative|informatively|informar
communication|communicate|communicative|—|comunicar
security|secure|secure|securely|asegurar
qualification|qualify|qualified|—|calificar, cumplir requisitos
consideration|consider|considerable|considerably|considerar
recommendation|recommend|recommended|—|recomendar
payment|pay|payable|—|pagar
delivery|deliver|deliverable|—|entregar
approval|approve|approved|approvingly|aprobar
accuracy|—|accurate|accurately|precisión
frequency|frequent|frequent|frequently|frecuencia
immediacy|—|immediate|immediately|inmediatez
`;

export const wordFamilies: WordFamily[] = FAMILIES.trim()
  .split("\n")
  .map((line) => {
    const [noun, verb, adjective, adverb, es] = line.split("|");
    return { noun, verb, adjective, adverb, es };
  });
