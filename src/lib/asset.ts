/** Antepone la ruta base (GitHub Pages) a archivos de /public, como las imágenes de Part 1. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
