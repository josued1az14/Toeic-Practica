import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookA, CalendarCheck, Compass, Layers, PenLine, SpellCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HashTabs } from "@/components/hash-tabs";
import { HubCard } from "@/components/hub-card";
import { SaveAllLessons } from "@/components/learn/save-offline";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { vocabTopics } from "@/data/vocabulary";
import { wordLists } from "@/data/word-lists";
import { grammarLessons, lessonImage, strategyLessons } from "@/data/lessons";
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
import { asset } from "@/lib/asset";
import type { Lesson } from "@/lib/types";

export const metadata: Metadata = { title: "Aprender · TOEIC Prep" };

function LessonGrid({ lessons }: { lessons: Lesson[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {lessons.map((l) => (
        <Link key={l.slug} href={`/aprender/${l.slug}/`} className="group">
          <Card className="h-full overflow-hidden pt-0 transition-colors group-hover:border-primary/50">
            {lessonImage(l.slug) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(lessonImage(l.slug)!.src)} alt={lessonImage(l.slug)!.alt} className="aspect-[2/1] w-full border-b bg-white object-cover" />
            )}
            <CardHeader className={lessonImage(l.slug) ? "" : "pt-5"}>
              <div className="flex flex-wrap gap-1">
                {l.parts?.map((p) => (
                  <Badge key={p} variant="secondary">
                    Part {p}
                  </Badge>
                ))}
                <Badge variant="outline">{l.exercises.length} ejercicios</Badge>
              </div>
              <CardTitle className="flex items-center justify-between gap-2 pt-1">
                {l.title}
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </CardTitle>
              <CardDescription className="leading-relaxed">{l.summary}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export default function AprenderPage() {
  const listWords = wordLists.reduce((n, l) => n + l.words.length, 0);
  const topicWords = vocabTopics.reduce((n, t) => n + t.words.length, 0);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Aprender</h1>
        <p className="max-w-2xl text-muted-foreground">
          Aquí está la <strong>teoría</strong>: cómo funciona cada parte del examen, la gramática y el vocabulario, con
          explicaciones en español y ejemplos. Cuando quieras ponerte a prueba, ve a{" "}
          <Link href="/practica/" className="font-medium text-primary underline-offset-4 hover:underline">
            Practicar
          </Link>
          .
        </p>
        <SaveAllLessons
          paths={[...strategyLessons, ...grammarLessons].map((l) => `/aprender/${l.slug}/`)}
          images={offlineImages()}
          audio={offlineAudio()}
        />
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
        <TabsContent value="estrategias" className="space-y-4">
          <HubCard
            href="/aprender/plan-7-dias/"
            icon={CalendarCheck}
            title="Plan de 7 días antes del examen"
            description="Qué hacer cada día de la última semana: Listening completo, vocabulario, gramática, Part 7, Reading con cronómetro, examen completo y descanso."
            badge="Nuevo"
          />
          <p className="text-sm text-muted-foreground">Qué evalúa cada parte del examen, cómo resolverla y las trampas más comunes.</p>
          <LessonGrid lessons={strategyLessons} />
        </TabsContent>
        <TabsContent value="gramatica" className="space-y-4">
          <HubCard
            href="/verbos/"
            icon={SpellCheck}
            tone="sky"
            title="Conjugador y familias de palabras"
            description="Los 12 tiempos de cualquier verbo en afirmativo, negativo y pregunta, más familias como decide → decision → decisive."
          />
          <LessonGrid lessons={grammarLessons} />
        </TabsContent>
        <TabsContent value="vocabulario" className="grid gap-3 lg:grid-cols-2">
          <HubCard
            href="/aprender/listas/"
            icon={BookA}
            tone="violet"
            badge="Nuevo"
            title="Listas del curso"
            description="Las listas de tu profesor: verbos, sustantivos, adjetivos y sufijos (-y, -ness, -ly), con significado, ejemplo, sinónimos, audio y grabadora."
            meta={`${wordLists.length} listas · ${listWords} palabras`}
          />
          <HubCard
            href="/vocabulario/"
            icon={Layers}
            tone="amber"
            title="Palabras de negocios por tema"
            description="Oficina, finanzas, viajes, contratos, salud y más: el vocabulario que más sale en el TOEIC, en tarjetas."
            meta={`${vocabTopics.length} temas · ${topicWords} palabras`}
          />
          <HubCard
            href="/verbos/"
            icon={SpellCheck}
            tone="sky"
            title="Verbos irregulares y familias"
            description="Pasado y participio de los verbos más usados, y cómo cambia una palabra de verbo a sustantivo, adjetivo o adverbio."
          />
        </TabsContent>
      </HashTabs>
    </div>
  );
}
