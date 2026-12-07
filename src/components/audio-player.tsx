"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LoaderCircle, Play, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { isSpeechSupported, NARRATOR, playScript, stopSpeech } from "@/lib/speech";
import type { AudioLine, Speaker } from "@/lib/types";

interface Props {
  lines: AudioLine[];
  speakers?: Speaker[];
  rate?: number;
  /** Máximo de reproducciones (1 en modo examen). undefined = ilimitado */
  maxPlays?: number;
  playsUsed?: number;
  onPlay?: () => void;
  onLine?: (index: number) => void;
  compact?: boolean;
}

export function AudioPlayer({ lines, speakers = [], rate = 0.95, maxPlays, playsUsed = 0, onPlay, onLine, compact }: Props) {
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    setSupported(isSpeechSupported() || typeof window.Audio === "function");
    return () => stopSpeech();
  }, []);

  // Si cambian las líneas (otra pregunta), detenemos lo que suena.
  useEffect(() => {
    stopSpeech();
    setPlaying(false);
  }, [lines]);

  const exhausted = maxPlays !== undefined && playsUsed >= maxPlays;

  // playScript se llama directo en el clic (sin esperas antes): los celulares lo exigen.
  async function handlePlay() {
    if (playing) {
      stopSpeech();
      setPlaying(false);
      return;
    }
    setBlocked(false);
    const done = playScript(lines, [NARRATOR, ...speakers], { rate, onLine, onBlocked: () => setBlocked(true) });
    onPlay?.();
    setPlaying(true);
    await done;
    setPlaying(false);
  }

  if (!supported) {
    return (
      <p className="flex items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
        <VolumeX className="size-4" /> Tu navegador no tiene voz integrada. Prueba con Chrome, Edge o Safari.
      </p>
    );
  }

  const label = playing ? "Detener" : exhausted ? "Audio ya reproducido" : playsUsed > 0 ? "Repetir audio" : "Reproducir audio";
  const Icon = playing ? Square : exhausted ? Volume2 : playsUsed > 0 ? RotateCcw : Play;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        size={compact ? "sm" : "lg"}
        variant={playing ? "secondary" : "default"}
        onClick={handlePlay}
        disabled={exhausted && !playing}
      >
        <Icon /> {label}
      </Button>
      {playing && (
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" /> Escuchando…
        </span>
      )}
      {maxPlays === 1 && !playing && !exhausted && (
        <span className="text-xs text-muted-foreground">Modo examen: se escucha una sola vez.</span>
      )}
      {blocked ? (
        <p className="w-full rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          El navegador no reprodujo la voz. Quita el modo silencio, sube el volumen y vuelve a tocar el botón. Si sigue sin
          sonar, abre la página en Chrome o Safari.
        </p>
      ) : (
        !compact && (
          <p className="w-full text-xs text-muted-foreground">
            ¿No se escucha? Quita el modo silencio y sube el volumen.{" "}
            <Link href="/voces/" className="underline">
              Ajustes de voz
            </Link>
            .
          </p>
        )
      )}
    </div>
  );
}
