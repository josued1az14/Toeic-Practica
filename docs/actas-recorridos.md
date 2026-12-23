# Actas de recorrido completo · Exámenes 1 y 2

Versión probada: rama `main`, 20–21 de diciembre de 2026. Responsable de la prueba: Claude (automatizada).

## Método

- Navegador Chromium sin interfaz (Playwright 1.63), ventana de 1280 × 900.
- Reloj simulado (`page.clock`): permite recorrer 2 horas de examen en segundos sin alterar la lógica de tiempo.
- Voz simulada: cada frase dura 60 ms porque el entorno de prueba no tiene sonido. **La duración real del audio se mide aparte** con los MP3 publicados (ver abajo).
- Recorrido: Simulacros → Examen completo → Simulacro estricto → Comenzar Listening → sin tocar nada → Reading → sin responder → vencimiento del reloj.

## Resultados

| Comprobación | Examen 1 | Examen 2 |
| --- | --- | --- |
| Listening avanza solo por las 100 preguntas | Sí | Sí |
| Clics en «Continuar» necesarios | 0 | 0 |
| Paso automático a Reading (cuenta de 10 s) | Sí | Sí |
| Reloj de Reading al empezar | 74:58 | 74:58 |
| Explicaciones visibles durante Reading | No | No |
| Entrega automática al llegar a 0:00 | Sí | Sí |
| Intentos guardados | 2 (L y R, misma sesión) | 2 (L y R, misma sesión) |
| Omitidas registradas | 100 + 100 | 100 + 100 |
| Sesión pendiente tras entregar | No | No |
| Errores de página | Ninguno | Ninguno |

Pruebas anteriores (misma versión del motor): recarga a mitad de Reading conserva respuestas y reloj, y marca el intento como interrumpido; no hay doble entrega.

## Duración del Listening (AU-01)

Medida en cada despliegue con `scripts/listening-timing.ts`: suma la duración real de cada MP3 (ffprobe) y las pausas del reproductor. Resultado publicado en `/audio/timing.json`.

| Medición | Examen 1 | Examen 2 | Diagnóstico |
| --- | --- | --- | --- |
| 21 dic 2026, antes de los ajustes | 34.4 min | 34.2 min | 8.7 min |
| 21 dic 2026, después de los ajustes | **43.5 min** (Part 1: 3.4 · Part 2: 10.1 · Part 3: 16.7 · Part 4: 13.3) | **43.2 min** (3.4 · 10.2 · 16.7 · 12.8) | 10.9 min |

Los dos exámenes quedan dentro de la tolerancia de 43–47 min, sin audios faltantes y con un silencio máximo de 8 s (el tiempo para responder en Part 3 y 4).

Ajustes hechos para acercarse a los 43–47 min de tolerancia interna:
- Instrucciones de cada parte más completas y una apertura del Listening (redacción propia).
- Silencios de 2 s entre opciones (Part 1 y 2) y antes y después de cada conversación o charla.
- Conversaciones y charlas alargadas con líneas que no cambian ninguna respuesta (la longitud media era menor que la del examen real).

## Lo que esta acta no cubre

Una persona debe escuchar un recorrido real con audífonos para detectar solapamientos o cortes, y probar en iPhone y Android. Ver el PDF «Lo que no puedo hacer».

## Examen 3 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **46.0 min** (Part 1: 3.5 · Part 2: 10.6 · Part 3: 17.8 · Part 4: 14.2), sin audios faltantes.

## Examen 4 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **44.5 min** (Part 1: 3.4 · Part 2: 10.2 · Part 3: 17.3 · Part 4: 13.5), sin audios faltantes. El Examen 3 se volvió a medir tras repartir de nuevo su clave: 46.0 min.

## Examen 5 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **44.0 min** (Part 1: 3.4 · Part 2: 10.2 · Part 3: 17.4 · Part 4: 13.0), sin audios faltantes.

## Examen 6 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **43.6 min** (Part 1: 3.3 · Part 2: 10.4 · Part 3: 17.0 · Part 4: 12.9), sin audios faltantes.

## Examen 7 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **43.9 min** (Part 1: 3.4 · Part 2: 10.6 · Part 3: 16.9 · Part 4: 13.1), sin audios faltantes.

## Examen 8 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **43.5 min** (Part 1: 3.4 · Part 2: 10.3 · Part 3: 16.6 · Part 4: 13.2), sin audios faltantes.

## Examen 9 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **43.8 min** (Part 1: 3.4 · Part 2: 10.2 · Part 3: 16.8 · Part 4: 13.3), sin audios faltantes.

## Examen 10 (21 dic 2026)

Recorrido automático: Listening avanza solo por las 100 preguntas (0 clics), Reading empieza solo con 74:58, sin explicaciones visibles, entrega automática única, 2 intentos guardados con la misma sesión, sin errores de página. Duración medida del Listening: **43.5 min** (Part 1: 3.4 · Part 2: 10.2 · Part 3: 16.8 · Part 4: 13.1), sin audios faltantes.

## Vocabulario (pasos 10–14)

2,627 palabras en 63 temas (2,702 en 64 temas tras el cierre; 3,007 términos distintos contando las listas), cada una con tipo, significado y un ejemplo de al menos seis palabras que usa la palabra; sin repetidas en todo el sitio (check-content). La página de vocabulario ahora usa un selector de tema y un buscador en todos los temas, porque 63 pestañas ya no cabían. Revisado en vista móvil: selector, tarjetas y búsqueda funcionan sin errores.

## Ejercicios (pasos 15–19 y cierre)

1,324 ejercicios nuevos en el banco (cinco lotes de 250 y uno de 74 para habilidades que no tenían práctica), todos con la misma etiqueta de habilidad que usan los exámenes. Total en la web: 1,556 ejercicios (1,441 en Práctica). check-content: sin opciones repetidas, sin respuesta delatada por la longitud, explicaciones sin citar letras y sin frases compartidas con exámenes, simulacros ni lecciones. Cobertura del enlace «ejercicios nuevos» tras un error: Part 2 303/306, Part 3 460/462, Part 4 350/360, Part 5 368/368, Part 6 192/192, Part 7 637/640 preguntas de examen tienen ejercicios de su misma habilidad; Part 1 usa los 16 ejercicios con foto, ahora etiquetados como «fotografía: acción» o «fotografía: estado».

## Cierre (paso 20, 21 dic 2026)

- Exámenes: 10 independientes, 2,000 preguntas; auditoría automática con 0 señales. Listening de 43.2 a 46.0 min en todos, sin audios faltantes.
- Accesibilidad: revisión automática de 15 páginas en tema claro y oscuro a 390 px (imágenes con texto alternativo, controles con nombre, campos con etiqueta, un solo h1 por página). Se corrigió el interruptor de voces naturales, que no tenía nombre accesible. Sin errores de JavaScript.
- Pendiente humano: escuchar los audios, probar en iPhone/Android y con lector de pantalla, segunda revisión independiente de las preguntas y validación del puntaje (ver «Informe final»).

## Cuarta revisión (21 de diciembre de 2026)

- **Mis errores unificado:** junta simulacros, diagnóstico, práctica, lecciones y laboratorio sin duplicados. Filtros por origen y parte; cada error se responde ahí con regla y ejercicio parecido. Recorrido: fallar en Part 5 → aparece en «Mis errores» → se resuelve en la misma página. ✓
- **Sesiones de práctica:** 10/20/30/50, nuevas/falladas/aleatorias. Recorrido: 10 preguntas, responder 4, recargar → 4/10 respondidas. ✓
- **Tiempo del simulacro corto:** «Simulacro 1 · Reading» muestra 38 min antes de empezar. ✓
- **Explicación por opción:** 435 ejercicios de práctica y 300 preguntas de examen de Part 5 (scripts/notes → scripts/build-notes.py). ✓
- **Part 1:** 24 fotos nuevas (Figma) y 24 ejercicios (lote-7); la práctica base usa fotos de 960 × 720. ✓
- **Acentos:** etiquetas con el acento que suena (recordedAccent); 6 frases nuevas de acentos y 22 comentarios de pronunciación. ✓
- **Examen aleatorio:** grupos completos en su posición original; recorrido de inicio en entrenamiento. ✓
- **Diccionario contextual:** 2,811 entradas; no aparece en el simulacro estricto. ✓
- **Lecciones sin conexión:** botón para guardar las 27 lecciones. ✓
- Fuera de alcance (ver docs/respuesta-revision-4.pdf): voces AU/CA verificadas, tutor con IA, traducción, sincronización y validación humana.

## Revisión del Examen 1 por el grupo (23 de diciembre de 2026)

- Corregidas: 22, 49, 53–55, 56–58, 63, 64, 66, 79, 98–100 (Listening) y 141, 154, 171, 173–175, 191/193 (Reading), según el informe del grupo.
- 41 se conserva: «Where most likely are the speakers?» es la forma que usa el TOEIC oficial.
- Part 1 de práctica: frases nuevas para pr1-900-1, pr1-7, b8-p1-01, b8-p1-09 y b8-p1-24; descripciones neutras para lectores de pantalla de las 48 fotos nuevas.
- «Guardar las 27 lecciones» comprueba cada archivo; si falta alguno dice «Descarga incompleta. Faltan X archivos» y ofrece «Reintentar».
