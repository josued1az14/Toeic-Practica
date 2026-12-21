# Plantilla · Lote de vocabulario

Archivo `src/data/vocab-bank/lote-N.ts`:

```ts
import type { VocabBatch } from "./index";

export const lote1: VocabBatch = {
  id: "lote-1",
  topics: [
    {
      slug: "logistica", // si el slug ya existe, las palabras se suman a ese tema
      title: "Logística y envíos",
      words: `
freight|n|carga, flete|The freight will arrive at the port on Monday morning.
expedite|v|agilizar|We paid extra to expedite the shipment to our Chicago office.
`,
    },
  ],
};
```

Luego impórtalo en `src/data/vocab-bank/index.ts` y súmalo a `BATCHES`.

## Reglas (las valida check-content)
- Tipos: `n`, `v`, `adj`, `adv`, `ph`.
- Sin palabras repetidas en el banco; evita repetir las que ya existen en la web.
- El ejemplo usa la palabra (o una forma suya), tiene al menos 6 palabras y es de contexto laboral.
- Significado en español corto; si hay dos sentidos frecuentes en el TOEIC, sepáralos con coma.
