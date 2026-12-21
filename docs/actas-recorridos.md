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
| Después de los ajustes | PENDIENTE | PENDIENTE | PENDIENTE |

Ajustes hechos para acercarse a los 43–47 min de tolerancia interna:
- Instrucciones de cada parte más completas y una apertura del Listening (redacción propia).
- Silencios de 2 s entre opciones (Part 1 y 2) y antes y después de cada conversación o charla.
- Conversaciones y charlas alargadas con líneas que no cambian ninguna respuesta (la longitud media era menor que la del examen real).

## Lo que esta acta no cubre

Una persona debe escuchar un recorrido real con audífonos para detectar solapamientos o cortes, y probar en iPhone y Android. Ver el PDF «Lo que no puedo hacer».
