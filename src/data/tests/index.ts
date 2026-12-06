import type { Test } from "@/lib/types";
import { listening1 } from "./listening-1";
import { listening2 } from "./listening-2";
import { listening3 } from "./listening-3";
import { listening4 } from "./listening-4";
import { listening5 } from "./listening-5";
import { reading1 } from "./reading-1";
import { reading2 } from "./reading-2";
import { reading3 } from "./reading-3";
import { reading4 } from "./reading-4";
import { reading5 } from "./reading-5";

/**
 * Para agregar un simulacro nuevo: copia reading-5.ts o listening-5.ts (usan los atajos de helpers.ts),
 * cambia los ids y agrégalo aquí. `npm run check:content` valida que todo esté bien.
 */
export const tests: Test[] = [
  listening1, reading1,
  listening2, reading2,
  listening3, reading3,
  listening4, reading4,
  listening5, reading5,
];

export const getTest = (id: string) => tests.find((t) => t.id === id);
