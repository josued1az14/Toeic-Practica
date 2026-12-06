import {
  AlarmClock, Armchair, Award, BadgeCheck, BadgePercent, Barcode, BookOpen, Bot, Boxes, Briefcase, Bug, Calculator,
  CalendarCheck, CalendarClock, ClipboardCheck, ClipboardList, Clock, Coins, Compass, DatabaseBackup, Download, Eye,
  Factory, FileText, Handshake, HandCoins, Heart, HeartPulse, Hotel, Hourglass, KeyRound, Languages, LogIn, Luggage,
  Map, MapPin, Medal, Megaphone, NotebookPen, PackageCheck, PackageOpen, PackageX, Paperclip, Percent, PiggyBank, Plane,
  PlaneTakeoff, Receipt, RefreshCw, Repeat, Rocket, Share2, Smile, Swords, Target, Ticket, Timer, TrendingUp, TriangleAlert,
  Truck, Undo2, Unplug, UserPlus, UserRound, Users, Wallet, Warehouse, Wrench, Zap,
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
};

/** "promote" aparece en dos temas: en marketing significa promocionar. */
const BY_TOPIC: Record<string, Record<string, LucideIcon>> = {
  "marketing-ventas": { promote: Share2 },
};

export function VocabIcon({ term, topic, className }: { term: string; topic?: string; className?: string }) {
  const Icon = (topic && BY_TOPIC[topic]?.[term]) || ICONS[term] || Languages;
  return <Icon className={className} aria-hidden />;
}
