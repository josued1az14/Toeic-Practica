"use client";


import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Bubble } from "@/components/bubble";
import { RichText } from "@/components/rich-text";
import { cn } from "@/lib/utils";
import type { Choice, Part, Question } from "@/lib/types";

interface Props {
  question: Question;
  number: number;
  selected?: Choice;
  onSelect?: (c: Choice) => void;
  /** Mostrar respuesta correcta y explicación */
  reveal?: boolean;
  /** Part 1 y 2: el texto de las opciones no está impreso en el examen real */
  hideText?: boolean;
  disabled?: boolean;
  part?: Part;
}

export function QuestionBlock({ question, number, selected, onSelect, reveal, hideText, disabled, part }: Props) {
  const isCorrect = selected === question.answer;
  const instruction = hideText
    ? "Escucha y elige la letra correcta."
    : part === 1
      ? "Elige la frase que mejor describe la foto."
      : "Elige la mejor opción para el espacio.";

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <span className="mt-px min-w-9 font-display text-[17px] font-bold tabular-nums text-primary">{number}</span>
        {question.prompt && !hideText ? (
          <p className="font-medium">
            <RichText text={question.prompt} />
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {instruction}
          </p>
        )}
      </div>

      <RadioGroup
        value={selected ?? ""}
        onValueChange={(v) => onSelect?.(v as Choice)}
        disabled={disabled || reveal}
        className={cn("gap-2", hideText && "grid-cols-4")}
      >
        {question.options.map((o) => {
          const id = `${question.id}-${o.id}`;
          const correct = reveal && o.id === question.answer;
          const wrong = reveal && o.id === selected && !isCorrect;
          return (
            <Label
              key={o.id}
              htmlFor={id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card px-3 py-2.5 text-[15px] font-normal leading-snug transition-colors hover:border-foreground/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                selected === o.id && !reveal && "border-foreground/60",
                correct && "border-success bg-success/8",
                wrong && "border-destructive bg-destructive/8",
                hideText && "justify-center"
              )}
            >
              <RadioGroupItem id={id} value={o.id} className="sr-only" />
              <Bubble
                letter={o.id}
                state={correct ? (selected === o.id ? "correct" : "answer") : wrong ? "wrong" : selected === o.id ? "selected" : "empty"}
              />
              {!hideText && <span className="flex-1">{o.text}</span>}
            </Label>
          );
        })}
      </RadioGroup>

      {reveal && (
        <div
          className={cn(
            "rounded-lg border-l-4 p-3 text-sm",
            isCorrect ? "border-success bg-success/10" : "border-destructive bg-destructive/10"
          )}
        >
          <p className="mb-1 font-semibold">
            {selected ? (isCorrect ? "¡Correcto!" : `Incorrecto. La respuesta es (${question.answer}).`) : `Sin responder. La respuesta es (${question.answer}).`}
          </p>
          <RichText text={question.explanation} />
          <p className="mt-2 text-xs text-muted-foreground">Habilidad: {question.skill}</p>
        </div>
      )}
    </div>
  );
}
