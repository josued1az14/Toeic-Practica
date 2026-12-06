import type { Metadata, Viewport } from "next";
import "./globals.css";

import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "TOEIC Prep · Aprende y practica",
  description: "Estrategias, gramática, vocabulario y simulacros de TOEIC Listening & Reading, con explicaciones en español.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh">
        <SiteHeader />
        <main className="mx-auto max-w-5xl px-4 pt-6 pb-8 sm:pt-10">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-28 text-xs text-muted-foreground lg:pb-8">
          Preguntas originales con el formato del TOEIC®. TOEIC es una marca registrada de ETS; este sitio no está
          afiliado a ETS.
        </footer>
      </body>
    </html>
  );
}
