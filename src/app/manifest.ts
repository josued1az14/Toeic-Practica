import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = process.env.PAGES_BASE_PATH ?? "";

/** UX-03 · Instalable como app en el celular. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TOEIC Prep · Aprende y practica",
    short_name: "TOEIC Prep",
    description: "Estrategias, gramática, vocabulario y simulacros de TOEIC Listening & Reading, en español.",
    lang: "es",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#f5f6f3",
    theme_color: "#1e5b4f",
    icons: [
      { src: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${base}/icons/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
