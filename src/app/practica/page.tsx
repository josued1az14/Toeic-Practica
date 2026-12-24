import type { Metadata } from "next";
import Link from "next/link";
import { BookA, ChevronRight, Dumbbell, Ear, Layers, RotateCcw, TriangleAlert } from "lucide-react";

import { HashTabs } from "@/components/hash-tabs";
import { PracticeView } from "@/components/learn/practice-view";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { reviewTopics } from "@/data/review-topics";
import { wordLists } from "@/data/word-lists";

export const metadata: Metadata = { title: "Practicar · TOEIC Prep" };

function MoreLink({ href, icon: Icon, title, text }: { href: string; icon: typeof Ear; title: string; text: string }) {
  return (
    <Link href={href} className="flex items-center gap-4 p-4 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-accent">
      <Icon className="size-5 shrink-0 text-primary" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-muted-foreground">{text}</span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
    </Link>
  );
}

export default function PracticaPage() {
  const reviewWords = reviewTopics.reduce((n, t) => n + t.words.length, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Practicar</h1>
        <p className="text-muted-foreground">Elige una parte y responde. Cada pregunta trae su explicación.</p>
      </div>
      <HashTabs defaultValue="partes" values={["partes", "vocabulario"]} className="gap-5">
        <TabsList className="grid h-auto w-full grid-cols-2">
          <TabsTrigger value="partes">
            <Dumbbell className="size-4" /> Por parte
          </TabsTrigger>
          <TabsTrigger value="vocabulario">
            <BookA className="size-4" /> Vocabulario
          </TabsTrigger>
        </TabsList>

        <TabsContent value="partes" className="space-y-6">
          <PracticeView />
          <nav aria-label="Más práctica" className="divide-y rounded-xl border bg-card">
            <MoreLink href="/practica/laboratorio/" icon={Ear} title="Laboratorio de listening" text="Dictado, números y sonidos parecidos." />
            <MoreLink href="/errores/" icon={TriangleAlert} title="Mis errores" text="Vuelve a lo que fallaste." />
          </nav>
        </TabsContent>

        <TabsContent value="vocabulario">
          <nav aria-label="Vocabulario" className="divide-y rounded-xl border bg-card">
            <MoreLink href="/practica/repaso/" icon={RotateCcw} title="Repaso diario" text={`Las tarjetas que tocan hoy · ${reviewWords} palabras.`} />
            <MoreLink href="/practica/listas/" icon={BookA} title="Listas del curso" text={`${wordLists.length} listas de tu profesor, con 4 tipos de práctica.`} />
            <MoreLink href="/vocabulario/" icon={Layers} title="Tarjetas por tema" text="Vocabulario de negocios: oficina, finanzas, viajes…" />
          </nav>
        </TabsContent>
      </HashTabs>
    </div>
  );
}
