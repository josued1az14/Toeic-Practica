import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

// Schibsted Grotesk (grotesca de periódico) para títulos; Source Sans 3 (humanista, muy legible
// en textos largos) para lecturas, preguntas y explicaciones.
const heading = localFont({ src: "./fonts/SchibstedGrotesk.woff", variable: "--font-heading", weight: "400 900", display: "swap" });
const body = localFont({
  src: [
    { path: "./fonts/SourceSans3.woff", style: "normal" },
    { path: "./fonts/SourceSans3-Italic.woff", style: "italic" },
  ],
  variable: "--font-body",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TOEIC Prep · Aprende y practica",
  description: "Estrategias, gramática, vocabulario y simulacros de TOEIC Listening & Reading, con explicaciones en español.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-dvh font-sans">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-10">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
