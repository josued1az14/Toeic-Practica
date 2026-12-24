/** Pie de página: solo el aviso legal. La navegación ya está arriba (y abajo en el celular). */
export function SiteFooter() {
  return (
    <footer className="border-t">
      <p className="mx-auto max-w-6xl px-4 pt-6 pb-28 text-xs leading-relaxed text-muted-foreground sm:px-6 lg:pb-8">
        TOEIC Prep · Preguntas originales con el formato del TOEIC® Listening &amp; Reading. TOEIC es una marca registrada de ETS; este
        sitio no está afiliado a ETS.
      </p>
    </footer>
  );
}
