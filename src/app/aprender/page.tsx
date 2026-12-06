import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Compass, PenLine } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { grammarLessons, lessonImage, strategyLessons } from "@/data/lessons";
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
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Aprender</h1>
        <p className="max-w-2xl text-muted-foreground">
          Cada lección explica el tema, muestra un ejemplo resuelto paso a paso y termina con ejercicios propios. Estos
          ejercicios <strong>no</strong> salen en los simulacros, así que cuando hagas un examen vas a medir lo que
          aprendiste, no lo que memorizaste.
        </p>
      </div>
      <Tabs defaultValue="estrategias">
        <TabsList className="max-w-md">
          <TabsTrigger value="estrategias">
            <Compass className="size-4" /> Estrategias
          </TabsTrigger>
          <TabsTrigger value="gramatica">
            <PenLine className="size-4" /> Gramática
          </TabsTrigger>
        </TabsList>
        <TabsContent value="estrategias">
          <LessonGrid lessons={strategyLessons} />
        </TabsContent>
        <TabsContent value="gramatica">
          <LessonGrid lessons={grammarLessons} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
