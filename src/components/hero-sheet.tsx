import { cn } from "@/lib/utils";

/** Encabezado de la portada: una hoja de respuestas que se va llenando. */
const ANSWERS = ["B", "D", "A", "C", "C", "B"];

export function HeroSheet() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#1e5b4f] px-5 py-7 text-white sm:px-8 sm:py-12">
      <div className="max-w-sm space-y-3">
        <h1 className="text-[2.6rem] leading-[1.05] font-extrabold sm:text-[3.4rem]">
          Prepárate <br />
          para el TOEIC
        </h1>
        <p className="text-lg text-white/85">Listening y Reading, con cada respuesta explicada en español.</p>
      </div>
      {/* En el celular van debajo del texto, en dos columnas; en pantallas grandes, a la derecha */}
      <div
        aria-hidden
        className="mt-6 grid grid-cols-2 justify-between gap-x-4 gap-y-2 sm:absolute sm:top-1/2 sm:right-6 sm:mt-0 sm:-translate-y-1/2 sm:rotate-[-8deg] sm:grid-cols-1 sm:gap-2.5"
      >
        {ANSWERS.map((ans, r) => (
          <div key={r} className={cn("flex justify-between sm:gap-2.5", r > 3 && "hidden sm:flex")}>
            {["A", "B", "C", "D"].map((l) => (
              <span
                key={l}
                className={cn(
                  "grid size-8 place-items-center rounded-full border-[1.5px] font-display text-sm font-bold sm:size-9",
                  l === ans && r < 5 ? "hero-mark border-[#f3d250] text-[#22302a]" : "border-white/40 text-white/60"
                )}
                style={l === ans ? { animationDelay: `${200 + r * 160}ms` } : undefined}
              >
                {l}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
