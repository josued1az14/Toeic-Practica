import type { Metadata } from "next";

import { VoiceSettings } from "@/components/voice-settings";

export const metadata: Metadata = { title: "Voces · TOEIC Prep" };

export default function VocesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Voces del Listening</h1>
        <p className="text-muted-foreground">
          Los audios usan voces naturales grabadas en MP3. Si prefieres la voz de tu dispositivo, aquí puedes cambiarlo y
          elegir tus favoritas para mujer y hombre.
        </p>
      </div>
      <VoiceSettings />
    </div>
  );
}
