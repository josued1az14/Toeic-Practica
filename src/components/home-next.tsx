"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DONE_KEY, MINUTES_KEY, taskKey, useStored } from "@/lib/plan-storage";
import { useSessions } from "@/lib/practice-session";
import { pendingMistakeIds, useProgress } from "@/lib/progress";
import { weekPlan } from "@/lib/study-plan";

/** Lo único que la portada necesita decir: qué hacer ahora. */
export function HomeNext() {
  const state = useProgress();
  const sessions = useSessions();
  const [minutes] = useStored<number>(MINUTES_KEY, 45);
  const [done] = useStored<Record<string, boolean>>(DONE_KEY, {});
  // La pregunta del día no cuenta como haber empezado
  const isNew = state.attempts.length === 0 && Object.keys(state.exercises).length < 5;
  const pending = pendingMistakeIds(state).size;

  if (isNew) {
    return (
      <div className="space-y-4 rounded-xl border bg-card p-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold">¿Primera vez aquí?</h2>
          <p className="text-muted-foreground">
            Empieza con el diagnóstico: 50 preguntas de las 7 partes en unos 35 minutos. Al terminar sabrás qué practicar primero.
          </p>
          <p className="text-sm text-muted-foreground">
            ¿Tienes 15 min? Haz Listening hoy y deja Reading para otro día: tu avance se guarda.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button asChild size="lg">
            <Link href="/diagnostico/">
              Hacer el diagnóstico <ArrowRight />
            </Link>
          </Button>
          <Link href="/aprender/" className="font-semibold text-primary underline underline-offset-4">
            Prefiero empezar por las lecciones
          </Link>
        </div>
      </div>
    );
  }

  const plan = weekPlan(state, minutes)[0];
  const next = plan.tasks.find((t) => !done[taskKey(plan.date, t.title)]);
  const open = Object.values(sessions).find((s) => Object.keys(s.answers).length < s.ids.length);

  return (
    <div className="space-y-4 rounded-xl border bg-card p-5">
      <h2 className="text-xl font-bold">{next ? "Lo que te toca hoy" : "Terminaste lo de hoy"}</h2>
      {next ? (
        <p className="text-muted-foreground">
          <span className="font-semibold text-foreground">{next.title}</span> · {next.minutes} min. {next.detail}
        </p>
      ) : (
        <p className="text-muted-foreground">Buen trabajo. Si quieres seguir, repasa tus errores o haz una sesión corta.</p>
      )}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button asChild size="lg">
          <Link href={next ? next.href : "/practica/"}>
            {next ? "Empezar" : "Practicar"} <ArrowRight />
          </Link>
        </Button>
        <Link href="/mi-preparacion/" className="font-semibold text-primary underline underline-offset-4">
          Ver mi plan
        </Link>
      </div>
      {(open || pending > 0) && (
        <ul className="space-y-1 border-t pt-3 text-sm">
          {open && (
            <li>
              Sesión de Part {open.part} a medias ({Object.keys(open.answers).length}/{open.ids.length}).{" "}
              <Link href={`/practica/?parte=${open.part}`} className="font-semibold text-primary underline underline-offset-4">
                Seguir
              </Link>
            </li>
          )}
          {pending > 0 && (
            <li>
              {pending} {pending === 1 ? "error" : "errores"} por repasar.{" "}
              <Link href="/errores/" className="font-semibold text-primary underline underline-offset-4">
                Repasar
              </Link>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
