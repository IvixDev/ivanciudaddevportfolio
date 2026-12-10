/**
 * Borrador de textos para la dirección B3 (sables), escrito a partir de lo que Iván contó el 2026-12-10.
 * Vive aquí y no en es.json porque es exploración: si la dirección se elige, pasa a las traducciones ES/EN.
 * Todo lo que no sale de es.json está redactado nuevo y pendiente de revisión.
 */

export const hero = {
  title: "Hola, soy Iván. Construyo software con agentes de IA.",
  role: "AI Software Developer · Ingeniero Telemático",
  lead: "Desarrollo aplicaciones completas de principio a fin, desde los requisitos hasta producción, cada vez más como ingeniero de producto. Llevo más de cuatro años en la tienda online multimarca de MasMovil, hoy Orange, y trabajo con agentes de Claude, Gemini y GPT para construir mejor producto gastando los tokens justos.",
};

/** Lo que hago en la empresa actual, contado por encima (sin detalle de la arquitectura interna). */
export const currentWork = [
  {
    name: "Tienda online multimarca",
    note: "Desarrollo la aplicación que da servicio a las tiendas online de las marcas del grupo.",
  },
  {
    name: "Conectividad",
    note: "Nginx, proxies y redirecciones: que cada petición llegue a la aplicación que toca.",
  },
  {
    name: "Plataforma de marcas",
    note: "Configuración de cada marca y previsualización de componentes antes de publicarlos.",
  },
];

/** El método con agentes, de los requisitos a las tareas pequeñas. */
export const method = [
  { name: "Requisitos de producto", note: "Entiendo qué problema resolvemos y para quién." },
  { name: "Viabilidad y estrategia", note: "Si se puede hacer, cuánto cuesta y cómo abordarlo." },
  { name: "Tecnologías", note: "Elijo el stack que encaja con el producto, no al revés." },
  { name: "Proceso y arquitectura", note: "Diseño cómo se construye y cómo encajan las piezas." },
  { name: "Skills", note: "Uso o genero skills para cada tecnología del proyecto." },
  { name: "Especificaciones", note: "Describo qué hay que construir; los agentes reciben el contexto del proyecto." },
  { name: "Planes", note: "Los modelos que más razonan, Fable u Opus, preparan los planes de lo complejo." },
  { name: "Implementación", note: "Sonnet lleva a cabo los planes." },
  { name: "Tareas pequeñas", note: "Haiku se encarga de lo sencillo, para no gastar de más." },
];

/** Versión corta del método para la home. */
export const methodShort = [
  { name: "Requisitos", note: "Producto, viabilidad y estrategia." },
  { name: "Arquitectura", note: "Tecnologías, proceso y diseño." },
  { name: "Skills", note: "Una por tecnología, propias o existentes." },
  { name: "Planes", note: "Fable u Opus para lo complejo." },
  { name: "Implementación", note: "Sonnet para construir, Haiku para lo pequeño." },
];

export const providers = ["Claude", "Gemini", "GPT"];

/** Cómo ha cambiado su forma de trabajar con IA (hace dos años = 2024). */
export const aiJourney = [
  { name: "2024 · Autocompletado y ChatGPT", note: "IA generativa en el editor y ChatGPT para reunir información." },
  { name: "Plugins de chat", note: "Unos meses después, el chat entra en el editor." },
  { name: "Harnesses agénticos", note: "Claude Code, OMP y OpenCode." },
  { name: "MCP", note: "Uso e integro servidores MCP en mis agentes." },
  { name: "Skills y subagentes", note: "Hoy trabajo sobre todo con skills y despliegue de subagentes." },
  { name: "Orca", note: "Orquesto agentes en paralelo, cada uno en su worktree." },
];

export const aiLinks = {
  omp: "https://omp.sh/",
  orca: "https://orca.dev/",
};

/** La empresa actual en sus tres nombres. */
export const companyPhases = [
  { name: "MasMovil", note: "Nov 2024: me contratan tras dos años como consultor." },
  { name: "MasOrange", note: "Tres meses después, la empresa cambia de nombre." },
  { name: "Orange", note: "Septiembre de 2026: pasa a llamarse Orange." },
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
