import { cn } from "@/lib/utils";

export type BubbleState = "empty" | "selected" | "correct" | "wrong" | "answer";

/**
 * La burbuja de la hoja de respuestas del TOEIC: vacía, rellena "a lápiz" al elegir,
 * y en verde o rojo al corregir.
 */
export function Bubble({ letter, state = "empty", className }: { letter: string; state?: BubbleState; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] font-display text-[13px] leading-none font-bold transition-colors",
        state === "empty" && "border-foreground/40 text-foreground/70",
        state === "selected" && "border-foreground bg-foreground text-background",
        state === "correct" && "border-success bg-success text-white",
        state === "wrong" && "border-destructive bg-destructive text-white",
        state === "answer" && "border-2 border-success text-success",
        className
      )}
    >
      {letter}
    </span>
  );
}

export const LETTERS = ["A", "B", "C", "D", "E"];
