"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CircleCheck, Eye, PartyPopper, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AudioPlayer } from "@/components/audio-player";
import { PassageView } from "@/components/passage-view";
import { QuestionBlock } from "@/components/exam/question-block";
import { Transcript } from "@/components/exam/transcript";
import { DictionaryZone } from "@/components/dictionary-zone";
import { ExerciseItem } from "@/components/learn/exercise-list";
import { allTests, getTest } from "@/data/tests";
import { ORIGIN_LABEL, reviewIndex, similarExercise, type IndexedItem, type Origin } from "@/data/review-index";
import { findQuestion, PART_NAMES } from "@/lib/exam";
import { progress, useProgress, type Mistake } from "@/lib/progress";
import { lessonFor } from "@/lib/skill-links";
import { playScript, stopSpeech } from "@/lib/speech";
import { recordedAccent } from "@/lib/tts-voices";
import { asset } from "@/lib/asset";
import type { Choice, Part } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Un error, venga de donde venga. El id es único: una pregunta aparece una sola vez. */
type Entry =
  | { id: string; origin: Origin; part?: Part; skill?: string; source: "exam"; mistake: Mistake }
  | { id: string; origin: Origin; part?: Part; skill?: string; source: "item"; item: IndexedItem };

const PAGE = 15;

function useEntries(): Entry[] {
  const { mistakes, exercises } = useProgress();
  return useMemo(() => {
    const out = new Map<string, Entry>();
    for (const m of mistakes)
      if (!out.has(m.questionId))
        out.set(m.questionId, { id: m.questionId, origin: m.testId.startsWith("diag") ? "diagnostico" : "simulacro", part: m.part, skill: m.skill, source: "exam", mistake: m });
    for (const [id, ok] of Object.entries(exercises)) {
      if (ok !== false || out.has(id)) continue;
      const item = reviewIndex.get(id);
      if (!item) continue;
      const part = item.kind === "exercise" ? item.part : undefined;
      const skill = item.kind === "exercise" ? item.ex.skill : item.kind === "lab-choice" ? item.drill : item.kind === "lab-dictation" ? "dictado" : "acentos";
      out.set(id, { id, origin: item.origin, part, skill, source: "item", item });
    }
    return [...out.values()];
  }, [mistakes, exercises]);
}

/** Regla y ejercicio parecido, debajo de cualquier error ya respondido. */
function RuleAndSimilar({ id, skill, part }: { id: string; skill?: string; part?: Part }) {
  const [open, setOpen] = useState(false);
  // Se elige una vez por tarjeta: si lo resuelves, no cambia por otro debajo de ti.
  const [similar] = useState(() => similarExercise(skill, part, id, progress.get().exercises));
  const rule = part ? lessonFor(skill ?? "", part) : null;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {rule && (
          <Button asChild size="sm" variant="outline">
            <Link href={rule.href}>
              <BookOpen /> Regla: {rule.title}
            </Link>
          </Button>
        )}
        {similar && !open && (
          <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
            <ArrowRight /> Probar uno parecido
          </Button>
        )}
      </div>
      {similar && open && (
        <div className="rounded-xl border border-dashed p-1">
          <p className="px-3 pt-2 text-xs font-semibold text-muted-foreground">Ejercicio parecido · Part {similar.part}</p>
          <div className="p-3"><ExerciseItem bare ex={similar.ex} index={0} /></div>
        </div>
      )}
    </div>
  );
}

function ExamMistake({ mistake }: { mistake: Mistake }) {
  const found = useMemo(() => findQuestion(allTests, mistake.questionId), [mistake.questionId]);
  const [chosen, setChosen] = useState<Choice | undefined>();
  if (!found) return <p className="text-sm text-muted-foreground">Esta pregunta ya no está en el banco.</p>;
  const { page, question, number } = found;
  const done = chosen !== undefined;
  const right = chosen === question.answer;
  const isListeningShort = page.set.part === 1 || page.set.part === 2;

  return (
    <div className="space-y-4">
      {page.audio && (
        <div className="space-y-2">
          <AudioPlayer lines={page.audio} speakers={page.speakers} compact />
          {done && <Transcript lines={page.audio} speakers={page.speakers} />}
        </div>
      )}
      {page.set.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(page.set.image)} alt={page.set.imageAlt ?? ""} className="w-full max-w-md rounded-lg border" />
      )}
      {page.set.passages?.map((p, i) => <PassageView key={i} passage={p} blankNumbers={page.set.part === 6 ? page.numbers : undefined} />)}

      <QuestionBlock
        part={page.set.part}
        question={question}
        number={number}
        selected={chosen}
        onSelect={setChosen}
        reveal={done}
        hideText={isListeningShort && !done}
      />

      {done && <RuleAndSimilar id={question.id} skill={question.skill} part={page.set.part} />}
      {done && right && (
        <Button size="sm" onClick={() => progress.resolveMistake(question.id)}>
          <CircleCheck /> Ya la domino, quitar de la lista
        </Button>
      )}
      {done && !right && (
        <Button size="sm" variant="outline" onClick={() => setChosen(undefined)}>
          Intentar de nuevo
        </Button>
      )}
    </div>
  );
}

function playLab(speaker: Parameters<typeof playScript>[1][number], text: string) {
  stopSpeech();
  void playScript([{ speaker: speaker.id, text }], [speaker], { rate: 0.95 });
}

function LabMistake({ item }: { item: IndexedItem }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => () => stopSpeech(), []);

  if (item.kind === "lab-choice") {
    const it = item.item;
    return (
      <div className="space-y-3">
        <Button size="sm" onClick={() => playLab(it.speaker, it.text)}>
          <Volume2 /> Escuchar · voz de {recordedAccent(it.speaker.accent)}
        </Button>
        <p className="font-semibold">{it.question}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {it.options.map((o, k) => (
            <button
              key={o}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(k);
                progress.markResult(it.id, k === it.answer);
              }}
              className={cn(
                "rounded-lg border px-4 py-2.5 text-left font-semibold",
                picked !== null && k === it.answer && "border-success bg-success/10",
                picked === k && k !== it.answer && "border-destructive bg-destructive/10"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        {picked !== null && (
          <div className="space-y-1 rounded-lg bg-muted/60 p-3 text-sm">
            <p>{it.explanation}</p>
            <p className="text-muted-foreground">
              Transcripción: <em>{it.text}</em>
            </p>
          </div>
        )}
      </div>
    );
  }

  if (item.kind === "lab-dictation") {
    const it = item.item;
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => playLab(it.speaker, it.text)}>
            <Volume2 /> Escuchar · voz de {recordedAccent(it.speaker.accent)}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setShown(true)}>
            <Eye /> Ver la frase
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">Escríbela en papel y luego compárala. Tema: {it.hint}.</p>
        {shown && (
          <div className="space-y-2 rounded-lg bg-muted/60 p-3 text-sm">
            <p className="text-base">{it.text}</p>
            {it.tip && (
              <p>
                <strong>Pronunciación:</strong> {it.tip}
              </p>
            )}
            <Button size="sm" onClick={() => progress.markResult(it.id, true)}>
              <CircleCheck /> Ya la entiendo, quitar de la lista
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (item.kind === "lab-accent") {
    const it = item.item;
    return (
      <div className="space-y-3">
        <p className="rounded-lg border p-3">{it.text}</p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => playLab(it.us, it.text)}>
            <Volume2 /> Voz de EE. UU.
          </Button>
          <Button size="sm" variant="outline" onClick={() => playLab(it.gb, it.text)}>
            <Volume2 /> Voz de Reino Unido
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{it.hint}</p>
        <Button size="sm" onClick={() => progress.markResult(it.id, true)}>
          <CircleCheck /> Ya noto la diferencia, quitar de la lista
        </Button>
      </div>
    );
  }
  return null;
}

function where(entry: Entry): { href: string; label: string } | null {
  if (entry.source === "exam") return null;
  const it = entry.item;
  if (it.kind === "exercise" && it.origin === "practica") return { href: `/practica/?parte=${it.part}&ej=${encodeURIComponent(it.ex.id)}`, label: "Abrir en Práctica" };
  if (it.kind === "exercise" && it.origin === "leccion") return { href: `/aprender/${it.lesson.slug}/`, label: `Abrir la lección «${it.lesson.title}»` };
  return { href: "/practica/laboratorio/", label: "Abrir el laboratorio" };
}

function EntryCard({ entry, resolved }: { entry: Entry; resolved: boolean }) {
  const link = where(entry);
  const testTitle = entry.source === "exam" ? getTest(entry.mistake.testId)?.title : undefined;
  let body: ReactNode;
  if (entry.source === "exam") body = <ExamMistake mistake={entry.mistake} />;
  else if (entry.item.kind === "exercise")
    body = <ExerciseItem bare ex={entry.item.ex} index={0} after={<RuleAndSimilar id={entry.id} skill={entry.skill} part={entry.part} />} />;
  else body = <LabMistake item={entry.item} />;

  return (
    <Card className={cn(resolved && "border-success/50")}>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="secondary">{testTitle ?? ORIGIN_LABEL[entry.origin]}</Badge>
          {entry.part && (
            <Badge variant="outline">
              Part {entry.part} · {PART_NAMES[entry.part]}
            </Badge>
          )}
          {entry.skill && <Badge variant="outline">{entry.skill}</Badge>}
          {resolved && (
            <Badge className="bg-success text-white">
              <CircleCheck /> Resuelto
            </Badge>
          )}
          {link && (
            <Link href={link.href} className="ml-auto font-medium text-primary underline-offset-4 hover:underline">
              {link.label}
            </Link>
          )}
        </div>
        {body}
      </CardContent>
    </Card>
  );
}

export function MistakesView() {
  const current = useEntries();
  // Lo que resuelves sigue a la vista hasta que salgas, para que leas la explicación.
  const [kept, setKept] = useState<Entry[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- acumulamos lo visto en esta visita
    setKept((prev) => {
      const ids = new Set(prev.map((e) => e.id));
      const added = current.filter((e) => !ids.has(e.id));
      return added.length ? [...prev, ...added] : prev;
    });
  }, [current]);
  const open = new Set(current.map((e) => e.id));
  const [origin, setOrigin] = useState<Origin | "all">("all");
  const [part, setPart] = useState<Part | "all">("all");
  const [limit, setLimit] = useState(PAGE);

  if (kept.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <PartyPopper className="size-10 text-primary" />
          <p className="font-semibold">No tienes errores pendientes.</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Lo que falles en simulacros, el diagnóstico, la práctica por parte, las lecciones o el laboratorio aparecerá aquí, una
            sola vez cada pregunta.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild>
              <Link href="/practica/">Practicar</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/examen/">Hacer un simulacro</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const origins = (Object.keys(ORIGIN_LABEL) as Origin[]).filter((o) => current.some((e) => e.origin === o));
  const byOrigin = kept.filter((e) => origin === "all" || e.origin === origin);
  const parts = [...new Set(byOrigin.map((e) => e.part).filter((p): p is Part => !!p))].sort();
  const visible = byOrigin.filter((e) => part === "all" || e.part === part);

  const bySkill = Object.entries(
    current.reduce<Record<string, number>>((acc, e) => (e.skill ? { ...acc, [e.skill]: (acc[e.skill] ?? 0) + 1 } : acc), {})
  ).sort((a, b) => b[1] - a[1]);

  const chip = (active: boolean) => (active ? "default" : "outline") as "default" | "outline";

  // Sin temas todavía: al menos decir dónde está lo pendiente
  const pendingParts = [...new Set(current.map((e) => e.part).filter((p): p is Part => !!p))].sort();
  const pendingWhere = pendingParts.length ? pendingParts.map((p) => `Part ${p}`).join(", ").replace(/, ([^,]*)$/, " y $1") : "";

  // Filtro activo ya al día, pero quedan errores en otro lado
  const filtered = origin !== "all" || part !== "all";
  const openHere = visible.filter((e) => open.has(e.id)).length;
  const openElsewhere = current.length - openHere;
  const filterName = part !== "all" ? `Part ${part}` : origin !== "all" ? ORIGIN_LABEL[origin as Origin] : "";

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card p-4 text-sm">
        {current.length === 0 ? (
          <p className="font-semibold">Resolviste todo lo pendiente.</p>
        ) : bySkill.length > 0 ? (
          <>
            <p className="mb-1 font-semibold">{current.length} por repasar. Lo que más fallas:</p>
            <div className="flex flex-wrap gap-2">
              {bySkill.slice(0, 6).map(([skill, n]) => (
                <Badge key={skill} variant="destructive">
                  {skill} · {n}
                </Badge>
              ))}
            </div>
          </>
        ) : (
          <p className="font-semibold">
            {current.length === 1 ? "Tienes 1 pendiente" : `Tienes ${current.length} pendientes`}
            {pendingWhere ? ` en ${pendingWhere}` : ""}.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold">Origen</p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant={chip(origin === "all")} onClick={() => (setOrigin("all"), setPart("all"), setLimit(PAGE))}>
            Todos ({current.length})
          </Button>
          {origins.map((o) => (
            <Button key={o} size="sm" variant={chip(origin === o)} onClick={() => (setOrigin(o), setPart("all"), setLimit(PAGE))}>
              {ORIGIN_LABEL[o]} ({current.filter((e) => e.origin === o).length})
            </Button>
          ))}
        </div>
      </div>

      {parts.length > 1 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">Parte</p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant={chip(part === "all")} onClick={() => (setPart("all"), setLimit(PAGE))}>
              Todas
            </Button>
            {parts.map((p) => (
              <Button key={p} size="sm" variant={chip(part === p)} onClick={() => (setPart(p), setLimit(PAGE))}>
                Part {p}
              </Button>
            ))}
          </div>
        </div>
      )}

      {filtered && openHere === 0 && openElsewhere > 0 && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-success/40 bg-success/10 p-3 text-sm">
          <p>
            <strong>{filterName} al día.</strong> {openElsewhere === 1 ? "Queda 1 error" : `Quedan ${openElsewhere} errores`} en otra
            {part !== "all" ? " parte" : " sección"}.
          </p>
          <Button size="sm" variant="outline" onClick={() => (setOrigin("all"), setPart("all"), setLimit(PAGE))}>
            Ver todos
          </Button>
        </div>
      )}

      <DictionaryZone>
        <div className="space-y-4">
          {visible.slice(0, limit).map((e) => (
            <EntryCard key={e.id} entry={e} resolved={!open.has(e.id)} />
          ))}
        </div>
      </DictionaryZone>
      {visible.length > limit && (
        <Button variant="outline" className="w-full" onClick={() => setLimit((n) => n + PAGE)}>
          Mostrar {Math.min(PAGE, visible.length - limit)} más (quedan {visible.length - limit})
        </Button>
      )}
    </div>
  );
}
