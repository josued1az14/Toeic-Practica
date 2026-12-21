import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { ListeningLab } from "@/components/learn/listening-lab";

export const metadata: Metadata = { title: "Laboratorio de listening · TOEIC Prep" };

export default function LaboratorioPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-3">
        <Link href="/practica/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Practicar
        </Link>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Laboratorio de listening</h1>
        <p className="text-muted-foreground">
          Entrena lo que más falla en Part 1 a 4: escribir lo que oyes, números y fechas, palabras que suenan parecido,
          palabras que se unen al hablar rápido, shadowing (repetir al mismo tiempo que el audio) y reconocer acentos.
          Cambia la velocidad, repite el audio cuantas veces quieras y al final repite solo lo que fallaste.
        </p>
      </div>
      <ListeningLab />
    </div>
  );
}
