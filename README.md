# TOEIC Prep

Web para aprender y practicar el **TOEIC Listening & Reading**, con explicaciones en español.

- **Aprender**: 21 lecciones — estrategias para cada parte (1–7), trampas comunes, plan de estudio de 4 semanas, manejo del tiempo y 12 temas de gramática de Part 5/6. Cada lección trae ejemplo resuelto y ejercicios propios.
- **Práctica por parte y puntaje meta** (600 · 785 · 900+, todo nivel TOEIC): 61 ejercicios cortos para entrenar Part 1 a Part 7 por separado, con explicación al instante.
- **Listas del curso** (`src/data/word-lists/`): las 10 listas del profesor (verbos G–O, sustantivos J–O, adjetivos G–I y M–O, sufijos -y, -ness y -ly; 358 palabras) con significado, ejemplo, sinónimo, antónimo, audio, grabadora y "mi oración". Se estudian en `/aprender/listas/` y se practican en `/practica/listas/` (significado, completar, dictado y sinónimos).
- **Secciones separadas**: Aprender (estrategias, gramática, vocabulario) y Practicar (por parte, vocabulario con repaso diario y listas, exámenes y errores).
- **Vocabulario**: 320 palabras en 12 temas con repaso espaciado (cajas de Leitner guardadas en el navegador, `src/lib/srs.ts`) y tarjetas por tema.
- **Simulacros**: 6 de Listening y 6 de Reading (50 preguntas cada uno, 600 en total). El 6 es el **Desafío 900** (nivel alto, con preguntas de gráfico en Part 3 y 4).
- **Examen completo de 200 preguntas** (A y B): Listening 1–100 y Reading 101–200 con 75 minutos reales; al hacer las dos partes se muestra el puntaje total sobre 990 (`src/data/tests/full.ts`).
- Los simulacros: Listening con voces naturales en MP3 (Kokoro, con voces que cambian en cada conversación; generadas en GitHub Actions con `scripts/generate-audio.py`; si falta un MP3 se usa la voz del navegador) y varios acentos y Reading con cronómetro. Modo examen (audio una sola vez) y modo práctica (repetir, comprobar y transcripción).
- **Errores**: repaso de lo que fallaste, agrupado por habilidad.
- **Puntaje**: cómo se califica, niveles MCER y calculadora estimada.
- **Voces**: elige y prueba las voces de tu dispositivo; la web prioriza automáticamente las más naturales ("Natural", "Premium", "Enhanced", Google) y descarta las voces robóticas.
- **Imágenes**: escenas de Part 1 en simulacros y práctica, diagramas en las lecciones e íconos en el vocabulario (todas en SVG, generadas con `scripts/generate-images.py`).

## Tecnologías

Next.js (App Router, exportación estática) · React · TypeScript · Tailwind CSS v4 · shadcn/ui · React Hook Form · Zod · `@hookform/resolvers` (`zodResolver` conecta Zod con los formularios, así validas sin if/else).

**No hay backend ni base de datos.** El progreso se guarda en el navegador (`localStorage`) y el audio usa la voz del navegador (Web Speech API), así que no hace falta ningún MP3.

## Cómo correrlo

```bash
npm install
npm run dev          # http://localhost:3000
npm run check:content  # valida preguntas, respuestas, ejercicios e imágenes
npm run build        # genera /out (sitio estático)
```

## Publicación

- **GitHub Pages (configurado):** el workflow `.github/workflows/deploy.yml` compila y publica la web en cada push a `main`. Solo hay que activarlo una vez en **Settings → Pages → Source: GitHub Actions**. La web queda en `https://<usuario>.github.io/<repo>/`.
- **Netlify:** `netlify.toml` ya trae el comando y la carpeta de salida; basta con enlazar el repositorio.
- **Vercel:** importa el repositorio; detecta Next.js solo.

## Estructura

```
src/
  app/                 páginas (inicio, aprender, vocabulario, examen, errores, puntaje)
  components/
    ui/                componentes shadcn
    exam/              simulacro, preguntas, resultados, formulario de configuración
    learn/             lecciones, ejercicios, tarjetas
  data/
    tests/             simulacros 1–6 (listening-N.ts, reading-N.ts), full.ts (examen completo) + helpers.ts
    lessons/           estrategias y gramática (strategies.ts, grammar.ts, more.ts)
    practice.ts        práctica por parte
    vocabulary.ts
  lib/
    schemas.ts         esquemas Zod (contenido + formularios)
    speech.ts          voces del navegador por acento y género
    progress.ts        progreso en localStorage
    scoring.ts         puntaje estimado y niveles
    exam.ts            numeración, páginas y guiones de audio
scripts/check-content.ts         verificación del contenido
scripts/generate-images.py        genera todas las ilustraciones SVG (Part 1, práctica, lecciones, inicio)
```

## Agregar más contenido

- **Simulacro nuevo**: copia `src/data/tests/reading-5.ts` o `listening-5.ts` (usan los atajos de `helpers.ts`), cambia `id` y los ids de las preguntas, y agrégalo en `src/data/tests/index.ts`. En las explicaciones no menciones letras (A, B, C) para poder reordenar opciones.
- **Ejercicios de práctica**: agrégalos en `src/data/practice.ts` dentro de la parte que corresponda.
- **Lección nueva**: agrega un objeto en `src/data/lessons/strategies.ts` o `grammar.ts`.
- Corre `npm run check:content` para verificar que todo esté bien.

En los textos: `**negrita**`, `{{1}}` marca el espacio de la pregunta 1 en Part 6, `[1]`–`[4]` marcan posiciones para insertar oraciones en Part 7, y las líneas que empiezan con `|` forman tablas.

## Nota

Las preguntas son originales, escritas con el formato y el nivel del examen real. TOEIC® es una marca registrada de ETS; este proyecto no está afiliado a ETS. Para preguntas oficiales, usa el [examen de muestra gratuito de ETS](https://www.ets.org/toeic/test-takers/listening-reading/prepare/sample-test.html).
