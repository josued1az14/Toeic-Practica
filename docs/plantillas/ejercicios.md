# Plantilla · Lote de ejercicios

Archivo `src/data/practice-bank/lote-N.ts`:

```ts
import type { ExerciseBatch } from "./index";

export const ejercicios1: ExerciseBatch = {
  id: "ejercicios-1",
  exercises: {
    5: [
      {
        id: "b1-p5-001",
        prompt: "The proposal must be ------- before Friday.",
        options: ["approve", "approved", "approval", "approving"],
        answer: 1,
        explanation: "Después de must be va el participio: approved.",
        skill: "voz pasiva", // misma etiqueta que en los exámenes
        level: 600,
      },
    ],
  },
};
```

Luego impórtalo en `src/data/practice-bank/index.ts` y súmalo a `BATCHES`.

## Reglas (las valida check-content)
- `skill` obligatorio: así un error en el simulacro lleva a ejercicios nuevos de esa habilidad.
- Sin pistas de longitud, sin opciones repetidas, explicación sin citar letras.
- IDs `bN-pX-NNN`, únicos en toda la web.
