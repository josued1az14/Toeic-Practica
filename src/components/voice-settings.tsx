"use client";

import { useEffect, useState } from "react";
import { Check, Play, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  englishVoices,
  getVoicePrefs,
  guessGender,
  isSpeechSupported,
  loadVoices,
  playScript,
  setVoicePrefs,
  voiceQuality,
  type VoicePrefs,
} from "@/lib/speech";
import { cn } from "@/lib/utils";

const SAMPLE = "Good morning. The meeting has been moved to three o'clock in Conference Room B.";

function qualityLabel(v: SpeechSynthesisVoice) {
  const q = voiceQuality(v);
  if (q >= 35) return { text: "Muy natural", variant: "success" as const };
  if (q >= 10) return { text: "Natural", variant: "secondary" as const };
  if (q < 0) return { text: "Robótica", variant: "destructive" as const };
  return { text: "Básica", variant: "outline" as const };
}

/** Nombre corto: "Microsoft Aria Online (Natural) - English (United States)" → "Aria (Natural)". */
function shortName(name: string) {
  return name
    .replace(/^Microsoft\s+/i, "")
    .replace(/\s+Online/i, "")
    .replace(/\s+-\s+English.*$/i, "")
    .replace(/^Google\s+/i, "Google ")
    .trim();
}

const ACCENTS: Record<string, string> = { "en-us": "EE. UU.", "en-gb": "Reino Unido", "en-au": "Australia", "en-ca": "Canadá", "en-in": "India", "en-ie": "Irlanda", "en-za": "Sudáfrica", "en-nz": "Nueva Zelanda" };

export function VoiceSettings() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [prefs, setPrefs] = useState<VoicePrefs>({});
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(isSpeechSupported());
    setPrefs(getVoicePrefs());
    loadVoices().then((v) => setVoices(englishVoices(v)));
    const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
    const update = () => synth && setVoices(englishVoices(synth.getVoices()));
    synth?.addEventListener?.("voiceschanged", update);
    return () => synth?.removeEventListener?.("voiceschanged", update);
  }, []);

  function test(v: SpeechSynthesisVoice) {
    const gender = guessGender(v) === "male" ? "male" : "female";
    const prev = getVoicePrefs();
    // Se prueba exactamente esa voz, sin cambiar la preferencia guardada.
    setVoicePrefs({ ...prev, [gender]: v.voiceURI });
    playScript([{ speaker: "t", text: SAMPLE }], [{ id: "t", label: "Test", accent: "US", gender }], { rate: 0.95 });
    setVoicePrefs(prev);
  }

  function choose(v: SpeechSynthesisVoice, gender: "male" | "female") {
    const next = { ...prefs, [gender]: prefs[gender] === v.voiceURI ? undefined : v.voiceURI };
    setPrefs(next);
    setVoicePrefs(next);
  }

  const best = voices[0];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" /> Cómo conseguir voces más naturales
          </CardTitle>
          <CardDescription>
            La web usa las voces instaladas en tu dispositivo. Descarga una voz de mejor calidad una sola vez y todos los
            audios sonarán mucho más naturales.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed break-words">
          <div>
            <p className="font-semibold">iPhone / iPad</p>
            <p className="text-muted-foreground">
              Apple no deja que las páginas web usen las voces que descargas en Ajustes; solo se pueden usar las que vienen
              instaladas, y eso pasa en cualquier navegador del iPhone. La web elige automáticamente las más claras (Samantha,
              Daniel, Karen, Moira) y deja las más robóticas (Eddy, Flo, Reed…) solo como último recurso. Para escuchar voces
              realmente naturales, usa la web en una computadora con Microsoft Edge o Chrome, o en un celular Android con Chrome.
            </p>
          </div>
          <div>
            <p className="font-semibold">Android</p>
            <p className="text-muted-foreground">
              Ajustes → Accesibilidad → Salida de texto a voz → Motor preferido: <strong>Servicios de voz de Google</strong> →
              ⚙️ → Instalar datos de voz → Inglés (Estados Unidos / Reino Unido). Usa Chrome.
            </p>
          </div>
          <div>
            <p className="font-semibold">Computadora</p>
            <p className="text-muted-foreground">
              El navegador <strong>Microsoft Edge</strong> trae voces "Natural" (Aria, Jenny, Guy…) gratis y son las más
              realistas. En Chrome, las voces de Google también suenan bien.
            </p>
          </div>
        </CardContent>
      </Card>

      {!supported ? (
        <p className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">Este navegador no tiene voces. Prueba con Chrome, Edge o Safari.</p>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-xl font-semibold">Voces en inglés de este dispositivo</h2>
            <span className="text-sm text-muted-foreground">{voices.length} voces</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Toca <strong>Probar</strong> para escucharla y <strong>Mujer</strong> u <strong>Hombre</strong> para usarla en esos
            personajes.
          </p>
          {best && (
            <p className="text-sm text-muted-foreground">
              Si no eliges ninguna, la web usa automáticamente las más naturales (ahora mismo empezaría con{" "}
              <strong>{shortName(best.name)}</strong>).
            </p>
          )}
          {voices.length === 0 && <p className="text-sm text-muted-foreground">Cargando voces…</p>}
          <div className="space-y-2">
            {voices.map((v) => {
              const label = qualityLabel(v);
              const gender = guessGender(v);
              const accent = ACCENTS[v.lang.toLowerCase().replace("_", "-")] ?? v.lang;
              const isFemale = prefs.female === v.voiceURI;
              const isMale = prefs.male === v.voiceURI;
              return (
                <div
                  key={v.voiceURI}
                  className={cn("space-y-3 rounded-xl border bg-card p-3 sm:flex sm:items-center sm:gap-3 sm:space-y-0", (isFemale || isMale) && "border-primary bg-primary/5")}
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium break-words" title={v.name}>
                      {shortName(v.name)}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      <Badge variant={label.variant}>{label.text}</Badge>
                      <Badge variant="outline">{accent}</Badge>
                      {gender !== "unknown" && <Badge variant="outline">{gender === "female" ? "Mujer" : "Hombre"}</Badge>}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 sm:flex sm:shrink-0">
                    <Button size="sm" variant="outline" onClick={() => test(v)} className="w-full sm:w-auto">
                      <Play /> Probar
                    </Button>
                    <Button size="sm" variant={isFemale ? "default" : "secondary"} onClick={() => choose(v, "female")} className="w-full sm:w-auto" aria-pressed={isFemale}>
                      {isFemale && <Check />} Mujer
                    </Button>
                    <Button size="sm" variant={isMale ? "default" : "secondary"} onClick={() => choose(v, "male")} className="w-full sm:w-auto" aria-pressed={isMale}>
                      {isMale && <Check />} Hombre
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
