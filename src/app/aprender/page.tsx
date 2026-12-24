import Link from "next/link";
import type { Metadata } from "next";
import { BookA, ChevronRight, Compass, PenLine } from "lucide-react";

import { HashTabs } from "@/components/hash-tabs";
import { SaveAllLessons } from "@/components/learn/save-offline";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { vocabTopics } from "@/data/vocabulary";
import { wordLists } from "@/data/word-lists";
import { grammarLessons, strategyLessons } from "@/data/lessons";
import { exerciseLines, exerciseSpeakers } from "@/lib/exercise-audio";
import { clipKey, voiceFor } from "@/lib/tts-voices";
import type { Speaker } from "@/lib/types";

const allLessons = [...strategyLessons, ...grammarLessons];
const NARRATOR: Speaker = { id: "narrator", label: "Narrator", accent: "US", gender: "female" };

/** Ilustraciones de las lecciones y fotos de sus ejercicios. */
function offlineImages() {
  return [...new Set(allLessons.flatMap((l) => [...l.blocks.flatMap((b) => (b.type === "image" ? [b.src] : [])), ...l.exercises.flatMap((e) => (e.image ? [e.image] : []))]))];
}

/** MP3 de los ejercicios con audio de las lecciones (mismo nombre que genera scripts/generate-audio.py). */
function offlineAudio() {
  const urls = new Set<string>();
  for (const ex of allLessons.flatMap((l) => l.exercises)) {
    if (!ex.audio) continue;
    const speakers = [...exerciseSpeakers(ex.id), NARRATOR];
    for (const line of exerciseLines(ex.audio)) {
      const sp = speakers.find((x) => x.id === line.speaker);
      if (sp) urls.add(`/audio/${clipKey(voiceFor(sp), line.text)}.mp3`);
    }
  }
  return [...urls];
}
import type { Lesson } from "@/lib/types";

export const metadata: Metadata = { title: "Aprender · TOEIC Prep" };

/** Una fila de la lista: título, una línea de descripción y flecha. Sin ilustraciones: esas están dentro de cada lección. */
function Row({ href, title, text, tag }: { href: string; title: string; text: string; tag?: string }) {
  return (
    <Link href={href} className="flex items-center gap-4 p-4 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-accent">
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="line-clamp-2 text-sm text-muted-foreground">
          {tag && <span className="font-medium text-foreground/70">{tag} · </span>}
          {text}
        </span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
    </Link>
  );
}

const partsTag = (l: Lesson) => (l.parts?.length ? `Part ${l.parts.join(" y ")}` : undefined);

export default function AprenderPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Aprender</h1>
        <p className="text-muted-foreground">Cómo funciona cada parte del examen, gramática y vocabulario.</p>
      </div>
      <HashTabs defaultValue="estrategias" values={["estrategias", "gramatica", "vocabulario"]} className="gap-5">
        <TabsList className="grid h-auto w-full max-w-lg grid-cols-3">
          <TabsTrigger value="estrategias" className="px-1 text-xs sm:text-sm">
            <Compass className="size-4" /> Estrategias
          </TabsTrigger>
          <TabsTrigger value="gramatica" className="px-1 text-xs sm:text-sm">
            <PenLine className="size-4" /> Gramática
          </TabsTrigger>
          <TabsTrigger value="vocabulario" className="px-1 text-xs sm:text-sm">
            <BookA className="size-4" /> Vocabulario
          </TabsTrigger>
        </TabsList>
        <TabsContent value="estrategias">
          <nav aria-label="Estrategias" className="divide-y rounded-xl border bg-card">
            {strategyLessons.map((l) => (
              <Row key={l.slug} href={`/aprender/${l.slug}/`} title={l.title} text={l.summary} />
            ))}
            <Row href="/aprender/plan-7-dias/" title="Plan de 7 días antes del examen" text="Qué hacer cada día de la última semana." />
          </nav>
        </TabsContent>
        <TabsContent value="gramatica">
          <nav aria-label="Gramática" className="divide-y rounded-xl border bg-card">
            {grammarLessons.map((l) => (
              <Row key={l.slug} href={`/aprender/${l.slug}/`} title={l.title} text={l.summary} tag={partsTag(l)} />
            ))}
            <Row href="/verbos/" title="Conjugador y familias de palabras" text="Los 12 tiempos de cualquier verbo y familias como decide → decision." />
          </nav>
        </TabsContent>
        <TabsContent value="vocabulario">
          <nav aria-label="Vocabulario" className="divide-y rounded-xl border bg-card">
            <Row href="/aprender/listas/" title="Listas del curso" text={`Las ${wordLists.length} listas de tu profesor, con audio y ejemplos.`} />
            <Row href="/vocabulario/" title="Palabras de negocios por tema" text={`${vocabTopics.length} temas: oficina, finanzas, viajes, contratos y más.`} />
          </nav>
        </TabsContent>
      </HashTabs>
      <SaveAllLessons
        paths={allLessons.map((l) => `/aprender/${l.slug}/`)}
        images={offlineImages()}
        audio={offlineAudio()}
      />
    </div>
  );
}
