/**
 * Borrador de textos para la dirección B3 (sables), escrito a partir de lo que Iván contó el 2026-12-10
 * y revisado con lo que hoy se entiende por desarrollo con agentes (especificación y plan antes del código,
 * un modelo por tipo de tarea, subagentes). Vive aquí y no en es.json porque es exploración:
 * si la dirección se elige, pasa a las traducciones ES/EN. Todo lo que no sale de es.json está pendiente de revisión.
 *
 * Criterios de la revisión: primera persona, frases cortas, una idea por frase, nada de jerga sin explicar
 * para quien no programa (auditoría H18) y ningún dato que Iván no haya dado.
 */

export const hero = {
  title: "Hola, soy Iván. Construyo software con agentes de IA.",
  lead: "Ingeniero Telemático y AI Software Developer en Orange desde diciembre de 2026. Diseño y construyo aplicaciones completas, de los requisitos de producto a producción, con agentes de IA en el centro del proceso. Llevo más de cuatro años en su tienda online de 11 marcas.",
};

/** Lo que hago en la empresa actual, contado por encima (sin detalle de la arquitectura interna). */
export const currentWork = [
  {
    name: "Tienda online multimarca",
    note: "Desarrollo la aplicación de la que salen las tiendas online de 11 marcas.",
  },
  {
    name: "Conectividad",
    note: "Nginx, proxies y redirecciones para que cada visita llegue a la aplicación que le toca.",
  },
  {
    name: "Plataforma de marcas",
    note: "Una herramienta para configurar cada marca y previsualizar sus componentes antes de publicarlos.",
  },
];

/** El método con agentes, de los requisitos a las tareas pequeñas. */
export const method = [
  { name: "Requisitos de producto", note: "Qué problema resolvemos y para quién." },
  { name: "Viabilidad y estrategia", note: "Si merece la pena, cuánto cuesta y por dónde empezar." },
  { name: "Tecnologías", note: "El stack que encaja con el producto, no al revés." },
  { name: "Proceso y arquitectura", note: "Cómo se construye y cómo encajan las piezas." },
  { name: "Skills", note: "Instrucciones reutilizables para cada tecnología: uso las que existen o escribo las mías." },
  { name: "Especificaciones", note: "Describo qué hay que construir. Los agentes trabajan con el contexto del proyecto." },
  { name: "Planes", note: "Fable u Opus, los modelos que más razonan, convierten lo complejo en un plan." },
  { name: "Implementación", note: "Sonnet ejecuta el plan, repartido entre subagentes cuando se puede." },
  { name: "Tareas pequeñas", note: "Haiku resuelve lo sencillo y rápido, sin gastar tokens de más." },
];

/** Versión corta del método para la home. */
export const methodShort = [
  { name: "Requisitos", note: "Producto, viabilidad y estrategia." },
  { name: "Arquitectura", note: "Tecnologías, proceso y diseño." },
  { name: "Skills", note: "Instrucciones reutilizables por tecnología." },
  { name: "Planes", note: "Fable u Opus para lo complejo." },
  { name: "Implementación", note: "Sonnet construye; Haiku remata lo pequeño." },
];

export const providers = ["Claude", "Gemini", "GPT"];

/** Cómo ha cambiado su forma de trabajar con IA (hace dos años = 2024). */
export const aiJourney = [
  { name: "2024 · Autocompletado y ChatGPT", note: "Sugerencias de código en el editor y ChatGPT para documentarme." },
  { name: "Chat en el editor", note: "Unos meses después, plugins para conversar con el código abierto." },
  { name: "Agentes en la terminal", note: "Claude Code, OMP y OpenCode: agentes que leen el proyecto, editan y ejecutan." },
  { name: "MCP", note: "Conecto mis agentes con herramientas y servicios externos." },
  { name: "Skills y subagentes", note: "Hoy mi forma habitual de trabajar." },
  { name: "Orca", note: "Varios agentes en paralelo, cada uno en su propia copia del repositorio." },
];

export const aiLinks = {
  omp: "https://omp.sh/",
  orca: "https://orca.dev/",
};

/** La empresa actual en sus tres nombres. */
export const companyPhases = [
  { name: "MasMovil", note: "2023 — 2024 · Mi cliente, como consultor externo de Capgemini." },
  { name: "MasOrange", note: "Nov 2024 · Entro en plantilla." },
  { name: "Orange", note: "Sep 2026 · La empresa pasa a llamarse Orange." },
];

/** Frases reales para el d20 de Sobre mí (todas salen de es.json). */
export const d20Facts = [
  "Empecé a programar en el instituto, con un pequeño videojuego de clase.",
  "Mi primera app real fue una calculadora de notas.",
  "Decidí no dedicarme a los videojuegos para que siguieran siendo mi desconexión.",
  "Monto mis ordenadores por piezas, mido tensiones y les hago overclocking.",
  "Me gustan tanto las estructuras que llegué a plantearme estudiar arquitectura.",
  "Mi mesa favorita: juegos de mesa y largas campañas de Dragones y Mazmorras.",
  "Star Wars y El Señor de los Anillos: fan incondicional.",
  "Harry Potter en Navidad es maratón obligatorio.",
];

/** Descripciones de proyecto que no mencionan la empresa actual (el resto sale de es.json). */
export const projectOverrides: Partial<Record<string, { description: string; description_short: string }>> = {
  eshop: {
    description:
      "Laboratorio en Next.js para comparar SSR, ISR, SSG y Cache Components por su impacto en rendimiento, SEO y accesibilidad. Montado como monorepo con Nx, me sirvió para decidir cómo migrar una tienda real a Partial Prerendering.",
    description_short: "SSR, ISR, SSG y Cache Components en Next.js, medidos uno contra otro.",
  },
};
