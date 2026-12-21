# Plantilla · Examen nuevo de 200 preguntas

## Pasos
1. `npm run new-exam -- N` crea `exam{N}-listening.ts` y `exam{N}-reading.ts` vacíos.
2. Escribir el contenido con los ayudantes de `src/data/tests/helpers.ts` (ver ejemplos en `exam1-*.ts`).
3. `python3 scripts/rebalance-key.py <archivo>` reparte la clave A/B/C/D; `python3 scripts/fix-key-cycles.py <archivo>` rompe patrones.
4. Registrar en `src/data/tests/index.ts` con `independent: true`.
5. Generar las 6 fotos de Part 1 (`docs/plantillas/fotos.md`) y añadir sus descripciones neutrales en `src/data/scene-alts.ts`.
6. `npm run check:content` y `npm run audit` sin errores ni señales.
7. Publicar y confirmar en `/audio/timing.json` que el Listening dura 43–47 min.

## Distribución oficial (la valida check-content)
| Parte | Preguntas | Estructura |
| --- | ---: | --- |
| 1 | 6 | 6 fotos, 4 frases cada una |
| 2 | 25 | pregunta o afirmación + 3 respuestas |
| 3 | 39 | 13 conversaciones de 3 preguntas (1–2 con tres hablantes, 2–3 con gráfico, 2–3 de intención) |
| 4 | 30 | 10 charlas de 3 (2–3 con gráfico, 1–2 de intención) |
| 5 | 30 | oraciones incompletas |
| 6 | 16 | 4 textos de 4 (una de inserción de oración en cada texto) |
| 7 | 54 | 10 textos individuales (29 preguntas) + 2 dobles y 3 triples de 5 |

## Reglas de calidad
- **Inédito:** ninguna oración, texto, guion ni imagen repetida de otro banco (el reporte de cruce debe salir vacío).
- **Sin pistas:** la correcta no puede ser claramente la más larga; reparte la clave y evita patrones.
- **Una sola respuesta defendible:** en Part 2 y 5 revisa que ningún distractor sea gramatical o lógicamente válido.
- **Explicaciones** en español, sin citar letras; las citas en inglés entre comillas simples deben existir en el audio o el texto.
- **Duración:** conversaciones de ~100–120 palabras y charlas de ~110–130 para llegar a 43–47 min.
- **Voces:** usa `V.*` variando acento y género; los acentos AU/CA se leen con voces US/GB (la web lo explica).
