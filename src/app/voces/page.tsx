import type { Metadata } from "next";

import { VoiceSettings } from "@/components/voice-settings";

export const metadata: Metadata = { title: "Voces · TOEIC Prep" };

export default function VocesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Voces del Listening</h1>
        <p className="text-muted-foreground">
          Prueba las voces de tu dispositivo y elige tus favoritas para mujer y hombre. Se guardan en este navegador y se
          usan en todos los audios.
        </p>
      </div>
      <VoiceSettings />
    </div>
  );
}
