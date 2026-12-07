import type { AudioLine } from "./types";

/** Convierte "Woman: ... Man: ..." o "A. ... B. ..." en líneas con voces distintas. */
export function exerciseLines(audio: string): AudioLine[] {
  const parts = audio.split(/(?=\b(?:Woman|Man):)|(?=\s[A-D]\.\s)/g).map((s) => s.trim()).filter(Boolean);
  return parts.map((p) => {
    const isWoman = p.startsWith("Woman:");
    const isMan = p.startsWith("Man:");
    const text = p.replace(/^(Woman|Man):\s*/, "");
    // Mujer y preguntas → narradora; hombre y opciones (A. B. C.) → segunda voz
    const speaker = isWoman ? "narrator" : isMan ? "alt" : /^[A-D]\.\s/.test(text) ? "alt" : "narrator";
    return { speaker, text };
  });
}
