import type { NextConfig } from "next";

// Sitio 100% estático: `npm run build` genera la carpeta /out,
// lista para subir a Vercel, Netlify o GitHub Pages. No hay backend.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
