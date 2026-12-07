import { assignVoices } from "./tts-voices";
import type { AudioLine, Speaker } from "./types";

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

/** Voces de un ejercicio: la mujer y las preguntas ("narrator") y el hombre y las opciones ("alt"), distintas en cada ejercicio. */
export function exerciseSpeakers(exerciseId: string): Speaker[] {
  const accent = (n: number) => (["US", "GB", "US", "CA", "AU"] as const)[n % 5];
  const n = exerciseId.length + exerciseId.charCodeAt(exerciseId.length - 1);
  return assignVoices(
    [
      { id: "narrator", label: "Woman", accent: accent(n), gender: "female" },
      { id: "alt", label: "Man", accent: accent(n + 1), gender: "male" },
    ],
    exerciseId
  );
}
