"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Play, RotateCcw, Square } from "lucide-react";

import { Button } from "@/components/ui/button";

const MAX_SECONDS = 10;

/** Graba tu voz (máx. 10 s) para compararla con el audio. Nada sale de tu celular. */
export function Recorder({ label = "Grábate diciendo la palabra y tu oración" }: { label?: string }) {
  const [state, setState] = useState<"idle" | "recording" | "ready" | "error">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const [left, setLeft] = useState(MAX_SECONDS);
  const rec = useRef<MediaRecorder | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      rec.current?.stream.getTracks().forEach((t) => t.stop());
    },
    []
  );
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    if (rec.current?.state === "recording") rec.current.stop();
  };

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType || "audio/webm" })));
        setState("ready");
      };
      rec.current = r;
      r.start();
      setState("recording");
      setLeft(MAX_SECONDS);
      timer.current = setInterval(() => {
        setLeft((s) => {
          if (s <= 1) stop();
          return s - 1;
        });
      }, 1000);
    } catch {
      setState("error");
    }
  };

  return (
    <div className="space-y-2 rounded-xl bg-muted/50 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-2">
        {state === "recording" ? (
          <Button size="sm" variant="destructive" onClick={stop}>
            <Square /> Detener ({left}s)
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={start}>
            {state === "ready" ? <RotateCcw /> : <Mic />} {state === "ready" ? "Grabar otra vez" : "Grabar"}
          </Button>
        )}
        {state === "ready" && url && (
          <Button size="sm" variant="secondary" onClick={() => void new Audio(url).play()}>
            <Play /> Escucharme
          </Button>
        )}
        {state === "recording" && <span className="size-2.5 animate-pulse rounded-full bg-destructive" aria-hidden />}
      </div>
      {state === "error" && (
        <p className="text-xs text-destructive">No se pudo usar el micrófono. Revisa que la página tenga permiso para usarlo.</p>
      )}
    </div>
  );
}
