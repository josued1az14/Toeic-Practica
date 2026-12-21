import {
  AlarmClock, Armchair, Award, BadgeCheck, BadgePercent, Barcode, BookOpen, Bot, Boxes, Briefcase, Bug, Calculator,
  CalendarCheck, CalendarClock, ClipboardCheck, ClipboardList, Clock, Coins, Compass, DatabaseBackup, Download, Eye,
  Factory, FileText, Handshake, HandCoins, Heart, HeartPulse, Hotel, Hourglass, KeyRound, Languages, LogIn, Luggage,
  Map, MapPin, Medal, Megaphone, NotebookPen, PackageCheck, PackageOpen, PackageX, Paperclip, Percent, PiggyBank, Plane,
  PlaneTakeoff, Receipt, RefreshCw, Repeat, Rocket, Share2, Smile, Swords, Target, Ticket, Timer, TrendingUp, TriangleAlert,
  Truck, Undo2, Unplug, UserPlus, UserRound, Users, Wallet, Warehouse, Wrench, Zap,
  Building2, Headset, House, Laptop, Mic, PenLine, Pill, Scale, ShieldCheck, Sofa, Stethoscope, Utensils, UtensilsCrossed, Wine,
  type LucideIcon,
} from "lucide-react";

/** Un ícono por palabra del vocabulario, para recordar el significado con una imagen. */
const ICONS: Record<string, LucideIcon> = {
  agenda: ClipboardList, postpone: CalendarClock, attendee: Users, deadline: AlarmClock, supervise: Eye,
  colleague: UserRound, minutes: NotebookPen, "on behalf of": Handshake, brief: Timer, promptly: Zap,
  invoice: Receipt, reimburse: HandCoins, budget: PiggyBank, estimate: Calculator, revenue: TrendingUp,
  expense: Wallet, affordable: Coins, "in stock": PackageCheck, refund: Undo2, approximately: Percent,
  applicant: UserPlus, "résumé": FileText, qualified: Award, promote: Medal, benefits: HeartPulse,
  retire: Armchair, orientation: Compass, position: Briefcase, eligible: BadgeCheck, temporarily: Hourglass,
  itinerary: Map, board: Plane, delay: Clock, accommodation: Hotel, fare: Ticket, reservation: CalendarCheck,
  depart: PlaneTakeoff, luggage: Luggage, "round-trip": Repeat, conveniently: MapPin,
  launch: Rocket, campaign: Megaphone, target: Target, competitor: Swords, survey: ClipboardCheck,
  discount: BadgePercent, loyal: Heart, brochure: BookOpen, significantly: TrendingUp,
  shipment: Truck, warehouse: Warehouse, inventory: Boxes, supplier: Factory, deliver: PackageOpen,
  "out of stock": PackageX, assemble: Wrench, defective: TriangleAlert, "tracking number": Barcode,
  install: Download, password: KeyRound, upgrade: RefreshCw, troubleshoot: Bug, attachment: Paperclip,
  access: LogIn, "user-friendly": Smile, "back up": DatabaseBackup, malfunction: Unplug, automatically: Bot,
  // palabras ampliadas
  memo: FileText, "conference call": Headset, reschedule: CalendarClock, handout: Paperclip, workload: Boxes,
  mandatory: TriangleAlert, confidential: KeyRound, receipt: Receipt, profit: TrendingUp, audit: ClipboardCheck,
  installment: CalendarCheck, voucher: Ticket, candidate: UserPlus, payroll: Wallet, internship: Briefcase,
  mentor: Users, "boarding pass": Ticket, layover: Hourglass, customs: ShieldCheck, "rental car": Truck, terminal: PlaneTakeoff,
  advertisement: Megaphone, sponsor: Handshake, "trade show": Building2, consumer: UserRound, trend: TrendingUp,
  freight: Truck, forklift: Wrench, container: Boxes, recall: Undo2, courier: PackageOpen,
  server: DatabaseBackup, database: DatabaseBackup, technician: Wrench, device: Laptop, restart: RefreshCw,
  cater: Utensils, banquet: UtensilsCrossed, beverage: Wine, keynote: Mic, buffet: Utensils,
  contract: PenLine, signature: PenLine, agreement: Handshake, negotiate: Handshake, warranty: ShieldCheck,
  tenant: House, landlord: KeyRound, lease: PenLine, furnished: Sofa, appliance: Zap, "move in": Boxes,
  prescription: Pill, pharmacy: Pill, physician: Stethoscope, checkup: Stethoscope, appointment: CalendarCheck, insurance: ShieldCheck,
  complaint: TriangleAlert, representative: Headset, "on hold": Clock, replacement: RefreshCw, apologize: Heart,
};

/** Si una palabra no tiene ícono propio, se usa el del tema. */
const TOPIC_ICON: Record<string, LucideIcon> = {
  oficina: Briefcase, finanzas: Coins, "recursos-humanos": Users, viajes: Plane, "marketing-ventas": Megaphone,
  logistica: Truck, tecnologia: Laptop, eventos: UtensilsCrossed, contratos: Scale, vivienda: House, salud: Stethoscope,
  "atencion-cliente": Headset,
  // temas del banco ampliado (pasos 10–14)
  manufactura: Factory, restaurantes: Utensils, banca: PiggyBank, medios: Mic, construccion: Wrench, "medio-ambiente": Zap,
  investigacion: ClipboardCheck, capacitacion: BookOpen, comercio: BadgePercent, seguros: ShieldCheck, gestion: Target,
  hoteleria: Hotel, "verbos-clave": PenLine, "adjetivos-clave": PenLine, adverbios: PenLine, "phrasal-verbs": PenLine,
  conectores: Share2, colocaciones: Handshake, "sustantivos-clave": PenLine, correspondencia: Paperclip, telefono: Headset,
  "tiempo-plazos": CalendarClock, "cifras-tendencias": TrendingUp, negociacion: Handshake, liderazgo: Users,
  "seguridad-laboral": TriangleAlert, "agricultura-alimentos": Utensils, "arte-cultura": Ticket, "ocio-bienestar": HeartPulse,
  "transporte-urbano": MapPin, "gobierno-comunidad": Building2, "diseno-producto": Rocket, opiniones: Smile, clima: Compass,
  carrera: Briefcase, presentaciones: Mic, "compras-proveedores": Receipt, "comercio-exterior": Map, "espacios-trabajo": Building2,
  "viajes-negocios": Luggage, "familias-palabras": Languages, "servicios-profesionales": Handshake, "autos-talleres": Wrench,
  turismo: Map, "marketing-digital": Megaphone, hogar: Sofa, "expresiones-trabajo": Briefcase, "reuniones-virtuales": Laptop,
  contabilidad: Calculator, "celebraciones-oficina": Award, "locales-comerciales": Building2, "palabras-avanzadas": Award,
};

/** "promote" aparece en dos temas: en marketing significa promocionar. */
const BY_TOPIC: Record<string, Record<string, LucideIcon>> = {
  "marketing-ventas": { promote: Share2 },
};

export function VocabIcon({ term, topic, className }: { term: string; topic?: string; className?: string }) {
  const Icon = (topic && BY_TOPIC[topic]?.[term]) || ICONS[term] || (topic && TOPIC_ICON[topic]) || Languages;
  return <Icon className={className} aria-hidden />;
}
