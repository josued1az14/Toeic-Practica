import type { NextConfig } from "next";

// Sitio 100% estático: `npm run build` genera la carpeta /out,
// lista para GitHub Pages, Vercel o Netlify. No hay backend.
//
// En GitHub Pages la web vive en /<nombre-del-repo>/, así que el workflow
// define PAGES_BASE_PATH (por ejemplo "/Toeic-Practica"). En local y en
// Vercel/Netlify queda vacío y la web vive en la raíz.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
