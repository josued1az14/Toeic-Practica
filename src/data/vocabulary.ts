import type { VocabTopic } from "@/lib/types";
import { mergeBank } from "./vocab-bank";
import { extraTopics, extraWords, parseWords } from "./vocabulary-extra";

const baseTopics: VocabTopic[] = [
  {
    slug: "oficina",
    title: "Oficina y reuniones",
    words: [
      { term: "agenda", pos: "noun", es: "orden del día", example: "The first item on the agenda is the budget." },
      { term: "postpone", pos: "verb", es: "posponer", example: "The meeting was postponed until Friday." },
      { term: "attendee", pos: "noun", es: "asistente (a un evento)", example: "All attendees will receive a name badge." },
      { term: "deadline", pos: "noun", es: "fecha límite", example: "The deadline for the report is June 3." },
      { term: "supervise", pos: "verb", es: "supervisar", example: "She supervises a team of twelve." },
      { term: "colleague", pos: "noun", es: "colega, compañero de trabajo", example: "I'll ask a colleague to cover my shift." },
      { term: "minutes", pos: "noun", es: "acta (de una reunión)", example: "Could you take the minutes today?" },
      { term: "on behalf of", pos: "phrase", es: "en nombre de", example: "I'm writing on behalf of Mr. Tan." },
      { term: "brief", pos: "adjective", es: "breve", example: "Let's have a brief meeting before lunch." },
      { term: "promptly", pos: "adverb", es: "puntualmente, con rapidez", example: "The session will begin promptly at 9." },
    ],
  },
  {
    slug: "finanzas",
    title: "Finanzas y compras",
    words: [
      { term: "invoice", pos: "noun", es: "factura", example: "Please pay the invoice within 30 days." },
      { term: "reimburse", pos: "verb", es: "reembolsar", example: "The company will reimburse travel expenses." },
      { term: "budget", pos: "noun", es: "presupuesto", example: "We are over budget this quarter." },
      { term: "estimate", pos: "noun", es: "presupuesto, cotización", example: "Can you send us an estimate for the repairs?" },
      { term: "revenue", pos: "noun", es: "ingresos", example: "Annual revenue increased by 8 percent." },
      { term: "expense", pos: "noun", es: "gasto", example: "Keep receipts for all business expenses." },
      { term: "affordable", pos: "adjective", es: "accesible, a buen precio", example: "We offer affordable plans for small businesses." },
      { term: "in stock", pos: "phrase", es: "disponible en inventario", example: "That model is not in stock right now." },
      { term: "refund", pos: "noun", es: "reembolso", example: "You can request a full refund within 14 days." },
      { term: "approximately", pos: "adverb", es: "aproximadamente", example: "The repair will cost approximately $300." },
    ],
  },
  {
    slug: "recursos-humanos",
    title: "Recursos humanos y empleo",
    words: [
      { term: "applicant", pos: "noun", es: "solicitante, candidato", example: "Applicants must have two years of experience." },
      { term: "résumé", pos: "noun", es: "currículum", example: "Please attach your résumé to the e-mail." },
      { term: "qualified", pos: "adjective", es: "calificado, apto", example: "She is highly qualified for the role." },
      { term: "promote", pos: "verb", es: "ascender; promocionar", example: "He was promoted to sales director." },
      { term: "benefits", pos: "noun", es: "prestaciones", example: "Benefits include health insurance and paid leave." },
      { term: "retire", pos: "verb", es: "jubilarse", example: "Ms. Ford will retire after 30 years." },
      { term: "orientation", pos: "noun", es: "inducción", example: "New staff must attend an orientation session." },
      { term: "position", pos: "noun", es: "puesto", example: "The position has been filled." },
      { term: "eligible", pos: "adjective", es: "que cumple los requisitos", example: "Full-time employees are eligible for a bonus." },
      { term: "temporarily", pos: "adverb", es: "temporalmente", example: "She is temporarily working from home." },
    ],
  },
  {
    slug: "viajes",
    title: "Viajes y transporte",
    words: [
      { term: "itinerary", pos: "noun", es: "itinerario", example: "Your itinerary is attached to this e-mail." },
      { term: "board", pos: "verb", es: "abordar", example: "Passengers may now board the plane." },
      { term: "delay", pos: "noun", es: "retraso", example: "We apologize for the delay." },
      { term: "accommodation", pos: "noun", es: "alojamiento", example: "Accommodation is included in the conference fee." },
      { term: "fare", pos: "noun", es: "tarifa (de transporte)", example: "Bus fares will increase next month." },
      { term: "reservation", pos: "noun", es: "reservación", example: "I'd like to confirm my reservation." },
      { term: "depart", pos: "verb", es: "salir, partir", example: "The train departs at 6:45." },
      { term: "luggage", pos: "noun", es: "equipaje", example: "Please don't leave your luggage unattended." },
      { term: "round-trip", pos: "adjective", es: "de ida y vuelta", example: "A round-trip ticket costs $120." },
      { term: "conveniently", pos: "adverb", es: "convenientemente", example: "The hotel is conveniently located near the station." },
    ],
  },
  {
    slug: "marketing-ventas",
    title: "Marketing y ventas",
    words: [
      { term: "launch", pos: "verb", es: "lanzar (un producto)", example: "We will launch the new app in May." },
      { term: "campaign", pos: "noun", es: "campaña", example: "The ad campaign increased sales by 12%." },
      { term: "target", pos: "noun", es: "meta; público objetivo", example: "We exceeded our sales target." },
      { term: "promote", pos: "verb", es: "promocionar", example: "They promoted the event on social media." },
      { term: "competitor", pos: "noun", es: "competidor", example: "Our prices are lower than our competitors'." },
      { term: "survey", pos: "noun", es: "encuesta", example: "Please complete our customer survey." },
      { term: "discount", pos: "noun", es: "descuento", example: "Members get a 10% discount." },
      { term: "loyal", pos: "adjective", es: "leal, fiel", example: "We reward loyal customers." },
      { term: "brochure", pos: "noun", es: "folleto", example: "Take a brochure at the front desk." },
      { term: "significantly", pos: "adverb", es: "considerablemente", example: "Sales rose significantly last year." },
    ],
  },
  {
    slug: "logistica",
    title: "Fábrica, envíos y logística",
    words: [
      { term: "shipment", pos: "noun", es: "envío, cargamento", example: "The shipment arrived two days late." },
      { term: "warehouse", pos: "noun", es: "almacén, bodega", example: "Extra stock is kept in the warehouse." },
      { term: "inventory", pos: "noun", es: "inventario", example: "We check inventory every Friday." },
      { term: "supplier", pos: "noun", es: "proveedor", example: "We changed suppliers to cut costs." },
      { term: "deliver", pos: "verb", es: "entregar", example: "Orders are delivered within 48 hours." },
      { term: "out of stock", pos: "phrase", es: "agotado", example: "That item is out of stock." },
      { term: "assemble", pos: "verb", es: "ensamblar, armar", example: "Workers assemble the parts by hand." },
      { term: "defective", pos: "adjective", es: "defectuoso", example: "Return any defective products." },
      { term: "tracking number", pos: "phrase", es: "número de rastreo", example: "Enter your tracking number online." },
      { term: "promptly", pos: "adverb", es: "rápidamente, sin demora", example: "Please reply promptly." },
    ],
  },
  {
    slug: "tecnologia",
    title: "Tecnología y oficina digital",
    words: [
      { term: "install", pos: "verb", es: "instalar", example: "The update will be installed tonight." },
      { term: "password", pos: "noun", es: "contraseña", example: "Change your password every 90 days." },
      { term: "upgrade", pos: "noun", es: "actualización, mejora", example: "The system upgrade took two hours." },
      { term: "troubleshoot", pos: "verb", es: "resolver problemas técnicos", example: "IT will troubleshoot the printer." },
      { term: "attachment", pos: "noun", es: "archivo adjunto", example: "Please open the attachment." },
      { term: "access", pos: "verb", es: "acceder a", example: "You can access the files remotely." },
      { term: "user-friendly", pos: "adjective", es: "fácil de usar", example: "The new software is very user-friendly." },
      { term: "back up", pos: "phrase", es: "hacer copia de seguridad", example: "Back up your files every week." },
      { term: "malfunction", pos: "noun", es: "falla, mal funcionamiento", example: "A malfunction stopped the machine." },
      { term: "automatically", pos: "adverb", es: "automáticamente", example: "The app updates automatically." },
    ],
  },
];

/** Temas originales + palabras extra + temas nuevos. */
export const vocabTopics: VocabTopic[] = mergeBank([
  ...baseTopics.map((t) => ({ ...t, words: [...t.words, ...parseWords(extraWords[t.slug] ?? "")] })),
  ...extraTopics.map((t) => ({ slug: t.slug, title: t.title, words: parseWords(t.words) })),
]);

/** Id estable de cada tarjeta para el repaso espaciado. */
export const cardId = (topic: string, term: string) => `${topic}:${term}`;
