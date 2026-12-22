import type { Metadata } from "next";
import Link from "next/link";
import { BookA, BookOpen, ClipboardCheck, ClipboardList, Dumbbell, Ear, Layers, RotateCcw, TriangleAlert } from "lucide-react";

import { HashTabs } from "@/components/hash-tabs";
import { HubCard } from "@/components/hub-card";
import { PracticeView } from "@/components/learn/practice-view";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { labLines } from "@/data/listening-lab";
import { reviewTopics } from "@/data/review-topics";
import { wordLists } from "@/data/word-lists";

export const metadata: Metadata = { title: "Practicar · TOEIC Prep" };

export default function PracticaPage() {
  const reviewWords = reviewTopics.reduce((n, t) => n + t.words.length, 0);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Practicar</h1>
        <p className="max-w-2xl text-muted-foreground">
          Aquí <strong>respondes y te corriges</strong>: cada pregunta trae su explicación al instante. Si un tema te cuesta,
          repasa la teoría en{" "}
          <Link href="/aprender/" className="font-medium text-primary underline-offset-4 hover:underline">
            Aprender
          </Link>
          .
        </p>
      </div>
      <HashTabs defaultValue="partes" values={["partes", "vocabulario", "examenes"]} className="gap-5">
        <TabsList className="grid h-auto w-full grid-cols-3">
          <TabsTrigger value="partes" className="px-1 text-xs sm:text-sm">
            <Dumbbell className="size-4" /> Por parte
          </TabsTrigger>
          <TabsTrigger value="vocabulario" className="px-1 text-xs sm:text-sm">
            <BookA className="size-4" /> Vocabulario
          </TabsTrigger>
          <TabsTrigger value="examenes" className="px-1 text-xs sm:text-sm">
            <ClipboardList className="size-4" /> Exámenes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="partes" className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Ejercicios cortos para entrenar una parte específica del examen, por puntaje meta. Son distintos a los de las
            lecciones y a los de los simulacros.
          </p>
          <PracticeView />
          <HubCard
            href="/practica/laboratorio/"
            icon={Ear}
            tone="primary"
            badge="Nuevo"
            title="Laboratorio de listening"
            description="Dictado de frases, números y fechas, y palabras que suenan parecido, con tres velocidades y acentos distintos."
            meta={`6 ejercicios · ${labLines.length} audios · tus fallos pasan a «Mis errores»`}
          />
        </TabsContent>

        <TabsContent value="vocabulario" className="grid gap-3 lg:grid-cols-2">
          <HubCard
            href="/practica/repaso/"
            icon={RotateCcw}
            tone="emerald"
            title="Repaso diario"
            description="Tarjetas con repaso espaciado: la app te pregunta cada palabra justo cuando la ibas a olvidar."
            meta={`${reviewWords} palabras · 10 minutos al día`}
          />
          <HubCard
            href="/practica/listas/"
            icon={BookA}
            tone="violet"
            badge="Nuevo"
            title="Listas del curso"
            description="Significado, completar oraciones, dictado y sinónimos con las listas de tu profesor."
            meta={`${wordLists.length} listas · 4 tipos de práctica`}
          />
          <HubCard
            href="/vocabulario/"
            icon={Layers}
            tone="amber"
            title="Tarjetas por tema"
            description="Voltea tarjetas de vocabulario de negocios por tema (oficina, finanzas, viajes…)."
          />
        </TabsContent>

        <TabsContent value="examenes" className="grid gap-3 lg:grid-cols-2">
          <HubCard
            href="/examen/"
            icon={BookOpen}
            tone="primary"
            title="Simulacros"
            description="Simulacros de 50 preguntas, examen completo de 200 con tiempo real y el Desafío 900."
          />
          <HubCard
            href="/diagnostico/"
            icon={ClipboardCheck}
            tone="amber"
            title="Diagnóstico inicial"
            description="50 preguntas nuevas de las 7 partes. Te dice qué dos partes atacar primero y arma tu plan."
          />
          <HubCard
            href="/errores/"
            icon={TriangleAlert}
            tone="rose"
            title="Mis errores"
            description="Las preguntas que fallaste en los simulacros, con su explicación, para que no se repitan."
          />
        </TabsContent>
      </HashTabs>
    </div>
  );
}
