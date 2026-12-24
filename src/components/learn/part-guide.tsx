import type { ReactNode } from "react";
import {
  BookOpenCheck,
  CircleDot,
  Ear,
  FileText,
  Camera,
  ListChecks,
  Megaphone,
  MessagesSquare,
  Search,
  TextCursorInput,
  type LucideIcon,
} from "lucide-react";

import { Bubble } from "@/components/bubble";
import { cn } from "@/lib/utils";

interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Una opción de ejemplo: letra, texto, si es la correcta y por qué. */
function Option({ letter, text, ok, why }: { letter: string; text: string; ok?: boolean; why: string }) {
  return (
    <li className="flex items-start gap-3 py-2">
      <Bubble letter={letter} state={ok ? "correct" : "empty"} className="mt-0.5" />
      <span className="min-w-0">
        <span className={cn("block", ok && "font-semibold")}>{text}</span>
        <span className={cn("block text-sm", ok ? "text-success" : "text-muted-foreground")}>{why}</span>
      </span>
    </li>
  );
}

const GUIDES: Record<number, { steps: Step[]; example: ReactNode }> = {
  1: {
    steps: [
      { icon: Camera, title: "Mira la foto", text: "Antes del audio, fíjate en quién aparece, qué hace y qué objetos hay." },
      { icon: Ear, title: "Escucha 4 frases", text: "No están escritas y suenan una sola vez." },
      { icon: CircleDot, title: "Marca la que se ve", text: "Elige solo lo que la foto muestra con exactitud, no lo que imaginas." },
    ],
    example: (
      <>
        <p className="text-sm text-muted-foreground">Foto: una mujer escribe en un teclado; a su lado hay una taza.</p>
        <ul className="divide-y divide-dashed">
          <Option letter="A" text="She's pouring some coffee." why="Hay taza, pero nadie sirve café: trampa de objeto." />
          <Option letter="B" text="She's typing on a keyboard." ok why="Es exactamente lo que hace." />
          <Option letter="C" text="She's closing a window." why="Hay ventana, pero no la está cerrando." />
          <Option letter="D" text="She's hanging a picture." why="El cuadro ya está colgado; nadie lo cuelga." />
        </ul>
      </>
    ),
  },
  2: {
    steps: [
      { icon: Ear, title: "Escucha el inicio", text: "Puede ser una pregunta (Where, When, Who, Why, sí/no), un comentario o una propuesta." },
      { icon: MessagesSquare, title: "Escucha 3 respuestas", text: "Nada está escrito. Ve descartando mientras escuchas." },
      { icon: CircleDot, title: "Elige la lógica", text: "La correcta puede ser indirecta, como \"Let me check\"." },
    ],
    example: (
      <>
        <p className="text-sm text-muted-foreground">Pregunta: Where is the meeting?</p>
        <ul className="divide-y divide-dashed">
          <Option letter="A" text="Yes, it is." why="Una pregunta con Where no se responde con sí o no." />
          <Option letter="B" text="In Conference Room B." ok why="Where pide un lugar." />
          <Option letter="C" text="It was a long meeting." why="Repite la palabra meeting, pero no dice dónde. Repetir no es el problema: lo es no responder." />
        </ul>
      </>
    ),
  },
  3: {
    steps: [
      { icon: ListChecks, title: "Lee las 3 preguntas", text: "Antes del audio lee solo las preguntas, no todas las opciones: así sabes qué buscar." },
      { icon: MessagesSquare, title: "Escucha la idea, no cada palabra", text: "No intentes entenderlo todo: quién habla, dónde están y cuál es el problema o la acción." },
      { icon: CircleDot, title: "Responde y pasa", text: "Marca mientras escuchas y ve a leer el siguiente grupo." },
    ],
    example: (
      <ul className="space-y-2 text-[15px]">
        <li>
          <strong>Al inicio:</strong> de qué hablan, dónde están, quiénes son.
        </li>
        <li>
          <strong>En medio:</strong> el problema, un detalle, una cifra.
        </li>
        <li>
          <strong>Al final:</strong> qué harán después o qué sugiere alguien.
        </li>
        <li className="text-muted-foreground">La respuesta correcta casi nunca repite las palabras del audio: las dice con otras (paráfrasis).</li>
      </ul>
    ),
  },
  4: {
    steps: [
      { icon: ListChecks, title: "Lee las 3 preguntas", text: "Fíjate si piden el propósito, un detalle o lo que pasará después." },
      { icon: Megaphone, title: "Escucha la idea, no cada palabra", text: "Una persona habla: quién es, a quién le habla y qué anuncia o pide." },
      { icon: CircleDot, title: "Responde en orden", text: "Si hay un gráfico, míralo antes: la respuesta suele cruzar audio y gráfico." },
    ],
    example: (
      <ul className="space-y-2 text-[15px]">
        <li>
          <strong>Mensaje de voz:</strong> quién llama, por qué y qué pide.
        </li>
        <li>
          <strong>Anuncio:</strong> qué cambió (puerta, hora, lugar) y qué deben hacer.
        </li>
        <li>
          <strong>Tour o capacitación:</strong> qué harán primero y qué está prohibido.
        </li>
      </ul>
    ),
  },
  5: {
    steps: [
      { icon: TextCursorInput, title: "Lee la oración rápido", text: "Unos 20 segundos. Part 5 y 6 son de gramática: hazlas rápido y guarda tiempo para la Part 7." },
      { icon: Search, title: "Mira qué cambia", text: "¿Las opciones son la misma palabra con otra terminación? Es gramática." },
      { icon: CircleDot, title: "Decide y avanza", text: "Si las opciones son palabras distintas, es vocabulario: lee todo." },
    ],
    example: (
      <>
        <p className="text-[15px]">
          The report was <span className="border-b-2 border-foreground px-6" aria-label="espacio" /> reviewed by the team.
        </p>
        <ul className="divide-y divide-dashed">
          <Option letter="A" text="care" why="Sustantivo o verbo: no cabe aquí." />
          <Option letter="B" text="careful" why="Adjetivo: describe sustantivos, no verbos." />
          <Option letter="C" text="carefully" ok why="Adverbio: modifica al verbo reviewed." />
          <Option letter="D" text="carefulness" why="Sustantivo: no puede ir entre was y reviewed." />
        </ul>
      </>
    ),
  },
  6: {
    steps: [
      { icon: FileText, title: "Lee el texto completo", text: "Correos, avisos y memos con 4 espacios cada uno." },
      { icon: Search, title: "Mira antes y después", text: "El tiempo verbal o el conector depende de las otras oraciones." },
      { icon: CircleDot, title: "Una es una oración", text: "Uno de los 4 espacios pide insertar una oración completa." },
    ],
    example: (
      <ul className="space-y-2 text-[15px]">
        <li>
          <strong>3 espacios</strong> son una palabra o frase: tiempo verbal, conector, tipo de palabra o vocabulario.
        </li>
        <li>
          <strong>1 espacio</strong> es una oración completa: elige la que conecta con la anterior y la siguiente.
        </li>
        <li className="text-muted-foreground">Pistas: this, these, also, however… se refieren a algo que ya se dijo.</li>
      </ul>
    ),
  },
  7: {
    steps: [
      { icon: ListChecks, title: "Lee primero las preguntas", text: "Así sabes qué buscar antes de leer el texto." },
      { icon: Search, title: "Busca palabras clave", text: "Nombres, fechas, cifras: localízalas y lee alrededor." },
      { icon: BookOpenCheck, title: "No te atores", text: "Si una pregunta se complica, márcala, sigue y regresa al final. Confirma siempre en el texto." },
    ],
    example: (
      <ul className="space-y-2 text-[15px]">
        <li>
          <strong>1 texto:</strong> correos, anuncios, chats, formularios (2 a 4 preguntas).
        </li>
        <li>
          <strong>2 o 3 textos:</strong> 5 preguntas; al menos una obliga a cruzar datos entre ellos.
        </li>
        <li>
          <strong>Tipos de pregunta:</strong> idea principal, detalle, NOT (qué no se menciona), inferencia, sinónimo e insertar una oración.
        </li>
      </ul>
    ),
  },
};

/** Cómo funciona cada parte del examen: 3 pasos y un ejemplo resuelto. Sustituye a las ilustraciones decorativas. */
export function PartGuide({ part }: { part: number }) {
  const guide = GUIDES[part];
  if (!guide) return null;
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <ol className="grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
        {guide.steps.map((s, i) => (
          <li key={s.title} className="flex gap-3 p-4 sm:p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-primary/25 text-primary">
              <s.icon className="size-5" strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-muted-foreground">Paso {i + 1}</span>
              <span className="block font-display font-bold tracking-tight">{s.title}</span>
              <span className="mt-1 block text-[15px] leading-relaxed text-muted-foreground">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="space-y-2 border-t bg-muted/40 p-4 sm:p-5">
        <p className="font-display font-bold tracking-tight">{part <= 2 || part === 5 ? "Ejemplo resuelto" : "Qué esperar"}</p>
        {guide.example}
      </div>
    </div>
  );
}
