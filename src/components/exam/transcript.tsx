import { NARRATOR_ID } from "@/lib/exam";
import { recordedAccent } from "@/lib/tts-voices";
import type { AudioLine, Speaker } from "@/lib/types";

export function Transcript({ lines, speakers = [] }: { lines: AudioLine[]; speakers?: Speaker[] }) {
  const label = (id: string) => (id === NARRATOR_ID ? "Narrator" : speakers.find((s) => s.id === id)?.label ?? id);
  const accent = (id: string) => {
    const a = speakers.find((s) => s.id === id)?.accent;
    return a ? recordedAccent(a) : undefined;
  };
  return (
    <details className="rounded-lg bg-muted/60 p-3 text-sm" open>
      <summary className="cursor-pointer font-medium">Transcripción</summary>
      <div className="mt-2 space-y-1.5">
        {lines.map((l, i) => (
          <p key={i}>
            <span className="font-semibold">
              {label(l.speaker)}
              {accent(l.speaker) && <span className="ml-1 text-xs font-normal text-muted-foreground">({accent(l.speaker)})</span>}:
            </span>{" "}
            {l.text}
          </p>
        ))}
      </div>
    </details>
  );
}
