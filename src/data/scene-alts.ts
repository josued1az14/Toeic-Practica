/**
 * Descripciones neutrales de las fotos de Part 1 para lectores de pantalla.
 * Nombran el lugar y lo que se ve, pero no la acción ni el estado que pide la respuesta,
 * para que la descripción no regale la clave. La descripción completa (imageAlt) se usa
 * solo en la revisión, después de contestar.
 */
const SCENES: Record<string, string> = {
  // Examen 1
  "e1-photo-1": "Una oficina con un hombre de pie, una ventana y varias macetas.",
  "e1-photo-2": "Dos mujeres en una mesa de oficina con papeles.",
  "e1-photo-3": "El interior de un almacén con cajas de cartón y una tarima.",
  "e1-photo-4": "Una sala de reuniones con una mujer y una pizarra blanca.",
  "e1-photo-5": "La fachada de un edificio con varias bicicletas y un soporte metálico.",
  "e1-photo-6": "Un pasillo con un hombre, un carrito de carga y cajas.",
  // Examen 2
  "e2-photo-1": "Una oficina con una mujer, una computadora portátil y un teléfono.",
  "e2-photo-2": "Una bodega con estantes, cajas y un hombre.",
  "e2-photo-3": "Un restaurante con una mesa, platos y vasos.",
  "e2-photo-4": "Una calle con tiendas, una banqueta y dos hombres.",
  "e2-photo-5": "Un muelle de madera, agua y un barco.",
  "e2-photo-6": "El pasillo de una tienda con estantes y una mujer.",
  // Examen 3
  "e3-photo-1": "Una oficina con una mujer y una fotocopiadora.",
  "e3-photo-2": "Una sala de juntas con una mesa larga, sillas y una pantalla.",
  "e3-photo-3": "Una casa con un carro estacionado, maletas y dos hombres.",
  "e3-photo-4": "El vestíbulo de un edificio con un hombre, un trapeador y un letrero en el piso.",
  "e3-photo-5": "Una terraza de café con mesas, sillas y sombrillas.",
  "e3-photo-6": "Una recepción con un mostrador, un paquete, un hombre y una mujer.",
  // Examen 4
  "e4-photo-1": "Un jardín con un hombre, una carretilla y plantas.",
  "e4-photo-2": "Una estación con un andén y un tren.",
  "e4-photo-3": "Una tienda de ropa con una mujer, un saco y un espejo.",
  "e4-photo-4": "Una biblioteca con estantes, libros y un carrito.",
  "e4-photo-5": "Un parque con varias personas y una carpa blanca.",
  "e4-photo-6": "Una cocina con una tabla de picar, verduras y un cuchillo.",
  "e5-photo-1": "Un taller con un hombre y una bicicleta.",
  "e5-photo-2": "La sala de espera de un aeropuerto con asientos y un ventanal.",
  "e5-photo-3": "Una sala de juntas con varias personas y hojas de papel.",
  "e5-photo-4": "Una tienda con estantes y toallas.",
  "e5-photo-5": "La entrada de una casa con dos hombres, un sillón y unos escalones.",
  "e5-photo-6": "Una plaza con una fuente y bancas.",
  "e6-photo-1": "Una oficina con una mujer y una fotocopiadora.",
  "e6-photo-2": "Una banqueta con varias bicicletas.",
  "e6-photo-3": "Una bodega con un hombre, cajas y un diablito.",
  "e6-photo-4": "Un escritorio junto a una ventana con una laptop y una taza.",
  "e6-photo-5": "Una calle con dos mujeres y un mapa.",
  "e6-photo-6": "Un muelle con varios botes.",
  "e7-photo-1": "El vestíbulo de un edificio con un hombre, un trapeador y una cubeta.",
  "e7-photo-2": "Un restaurante con mesas y sillas.",
  "e7-photo-3": "Un balcón con una mujer, una regadera y macetas.",
  "e7-photo-4": "Un garaje con dos escaleras de mano.",
  "e7-photo-5": "Una oficina con dos hombres y un escritorio.",
  "e7-photo-6": "Una calle con árboles y autos.",
  "e8-photo-1": "Una habitación con un hombre, un rodillo y una pared.",
  "e8-photo-2": "El vestíbulo de un hotel con un carrito y maletas.",
  "e8-photo-3": "Un supermercado con una mujer, un carrito y estantes.",
  "e8-photo-4": "Una terraza con mesas, sillas y sombrillas.",
  "e8-photo-5": "Una obra con dos personas con casco y un plano.",
  "e8-photo-6": "La orilla de un lago con kayaks y un estante.",
  "e9-photo-1": "Un parque con un hombre, una banca y un periódico.",
  "e9-photo-2": "Una cocina con ollas, sartenes y una barra.",
  "e9-photo-3": "Una banqueta con una mujer, un sobre y un buzón.",
  "e9-photo-4": "Un pasillo con una fila de casilleros.",
  "e9-photo-5": "Una oficina con dos personas y una computadora.",
  "e9-photo-6": "La entrada de un edificio con escalones y columnas.",
  "e10-photo-1": "Una mesa con una mujer, flores y un florero.",
  "e10-photo-2": "Un andén de carga con cajas apiladas.",
  "e10-photo-3": "Una habitación con un hombre, una escalera y una lámpara de techo.",
  "e10-photo-4": "Un estante con revistas.",
  "e10-photo-5": "Una playa con un hombre y una mujer.",
  "e10-photo-6": "Un río con un puente de piedra.",
  // Diagnóstico
  "diag-photo-1": "Una oficina con un hombre, un escritorio y una computadora.",
  "diag-photo-2": "Un salón con sillas y un podio.",
  // Simulacros
  "l2-park": "Un parque con un hombre, una banca, un árbol y un periódico.",
  "l2-meeting": "Una sala de reuniones con tres personas, una mesa y una pantalla.",
  "l2-grocery": "El pasillo de un supermercado con una mujer, estantes y un carrito.",
  "l3-kitchen": "Una cocina con un cocinero, una estufa y una olla.",
  "l3-restaurant": "Un restaurante con mesas, platos, copas y servilletas.",
  "l3-ladder": "Una habitación con un hombre, una escalera y una lámpara de techo.",
  "l4-bus": "Una calle con un autobús y varias personas.",
  "l4-plants": "Una ventana con macetas.",
  "l4-carry": "Un pasillo con un hombre y una caja de cartón.",
  "l5-presentation": "Una sala con una mujer, un pizarrón y un gráfico de barras.",
  "l5-desk": "Un escritorio con una laptop, documentos, lentes y una lámpara.",
  "l5-garden": "Un jardín con un hombre, plantas y una regadera.",
  "ch-chairs": "Un salón con sillas y una pared.",
  "ch-podium": "Un auditorio con un hombre, un podio, un micrófono y sillas.",
  "ch-traffic": "Una intersección con autos y un semáforo.",
  "part1-bicycles": "Un camino junto a una reja con varias bicicletas.",
  "part1-office": "Una oficina con una mujer, un escritorio y una computadora.",
  "part1-warehouse": "Un almacén con estantes altos y cajas.",
  // Práctica por meta
  "pr1-library": "Una habitación con un librero y libros.",
  "pr1-dock": "Agua, un muelle de madera y dos botes.",
  "pr1-phone": "Un hombre junto a una ventana grande.",
  "pr1-construction": "Una obra con un trabajador, una tabla y un andamio.",
  "pr1-parking": "Un estacionamiento con carros.",
  "pr1-menu": "Un restaurante con una mujer sentada y una lámpara.",
  "pr1-handshake": "Una oficina con un hombre y una mujer de pie.",
  "pr1-pouring": "Una barra con una mujer, una jarra y un vaso.",
};

const GENERIC = "Fotografía de Part 1. Escucha las cuatro descripciones y elige la que mejor la describe.";

const nameOf = (image: string) => image.split("/").pop()!.replace(/\.(svg|jpg|png|webp)$/, "");

/** ¿Es una foto de Part 1 (con descripción neutral)? */
export function isScene(image?: string): boolean {
  return !!image && nameOf(image) in SCENES;
}

/** Texto alternativo que no revela la respuesta. */
export function sceneAlt(image?: string): string {
  const scene = image ? SCENES[nameOf(image)] : undefined;
  return scene ? `Fotografía. ${scene}` : GENERIC;
}
