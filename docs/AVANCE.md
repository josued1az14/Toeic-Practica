# Avance del contenido

Generado con `npm run report` el 2026-12-21. No se edita a mano.

| Contenido | Ahora | Meta | Avance |
| --- | ---: | ---: | --- |
| Exámenes independientes de 200 | 10 | 10 | ████████████████████ 100 % |
| Preguntas de examen inéditas | 2000 | 2,000 | ████████████████████ 100 % |
| Palabras de vocabulario (sin repetir) | 3007 | 3,000 | ████████████████████ 100 % |
| Ejercicios (lecciones y práctica) | 1556 | 1,500 | ████████████████████ 100 % |
| Ejercicios con habilidad (para errores) | 1340 | 1,250 | ████████████████████ 100 % |

## Pasos

- ✅ **Paso 1.** Preparar herramientas, plantillas y controles
- ✅ **Paso 2.** Examen 3 (200 preguntas)
- ✅ **Paso 3.** Examen 4 (200 preguntas)
- ✅ **Paso 4.** Examen 5 (200 preguntas)
- ✅ **Paso 5.** Examen 6 (200 preguntas)
- ✅ **Paso 6.** Examen 7 (200 preguntas)
- ✅ **Paso 7.** Examen 8 (200 preguntas)
- ✅ **Paso 8.** Examen 9 (200 preguntas)
- ✅ **Paso 9.** Examen 10 (200 preguntas)
- ✅ **Paso 10.** Vocabulario, lote 1 (~460 palabras)
- ✅ **Paso 11.** Vocabulario, lote 2 (~460 palabras)
- ✅ **Paso 12.** Vocabulario, lote 3 (~460 palabras)
- ✅ **Paso 13.** Vocabulario, lote 4 (~460 palabras)
- ✅ **Paso 14.** Vocabulario, lote 5 (~460 palabras)
- ✅ **Paso 15.** Ejercicios, lote 1 (~250)
- ✅ **Paso 16.** Ejercicios, lote 2 (~250)
- ✅ **Paso 17.** Ejercicios, lote 3 (~250)
- ✅ **Paso 18.** Ejercicios, lote 4 (~250)
- ✅ **Paso 19.** Ejercicios, lote 5 (~250)
- ✅ **Paso 20.** Cierre: revisión general, accesibilidad, actas y PDF final

## Cómo se trabaja cada paso

1. Crear el contenido con la plantilla de `docs/plantillas/`.
2. `npm run check:content`: distribución oficial, claves sin patrón, sin pistas de longitud, citas reales, sin repetidos entre bancos.
3. `npm run audit`: fichas de revisión de los exámenes (`docs/auditoria-examenes.csv`).
4. Publicar; el despliegue genera los audios y mide la duración del Listening (`/audio/timing.json`, meta 43–47 min).
5. Marcar el paso en `docs/pasos.json` y correr `npm run report`.
