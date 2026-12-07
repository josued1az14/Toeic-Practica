import type { Metadata } from "next";

import { Flashcards } from "@/components/learn/flashcards";
import { VocabReview } from "@/components/learn/vocab-review";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { vocabTopics } from "@/data/vocabulary";

export const metadata: Metadata = { title: "Vocabulario · TOEIC Prep" };

export default function VocabularioPage() {
  const total = vocabTopics.reduce((n, t) => n + t.words.length, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Vocabulario TOEIC</h1>
        <p className="text-muted-foreground">
          {total} palabras de trabajo en {vocabTopics.length} temas, cada una con su tipo de palabra (clave para la Part 5), un
          ejemplo y pronunciación. Usa el <strong>repaso diario</strong> para memorizarlas, o explora por tema.
        </p>
      </div>
      <Tabs defaultValue="repaso" className="gap-5">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="repaso">Repaso diario</TabsTrigger>
          <TabsTrigger value="temas">Por tema</TabsTrigger>
        </TabsList>
        <TabsContent value="repaso">
          <VocabReview topics={vocabTopics} />
        </TabsContent>
        <TabsContent value="temas">
          <Flashcards topics={vocabTopics} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
