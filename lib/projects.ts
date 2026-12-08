export type Project = {
  slug: string
  name: string
  category: string
  url: string
  /** Shown in the link chip, without protocol. */
  domain: string
  summary: string
  highlights: string[]
  stack: string[]
  location?: string
  /**
   * false: no reemplazar la imagen del repo por una captura en vivo. Para
   * sitios cuya portada se arma con animaciones y una captura la agarra a
   * medio cargar.
   */
  capture?: false
}

/**
 * Proyectos reales publicados. El orden es el del hero.
 * Cada `slug` tiene su imagen en /public/projects/<slug>.jpg y <slug>-thumb.jpg,
 * que `scripts/capture-screenshots.mjs` reemplaza por una captura del sitio en vivo.
 */
export const projects: Project[] = [
  {
    slug: "difatec",
    name: "Difatec Equipamientos",
    category: "Catálogo y gestión comercial",
    url: "https://www.difatecequipamientos.com",
    domain: "difatecequipamientos.com",
    summary:
      "Sitio y catálogo de una fábrica de equipamiento comercial y refrigeración: productos por categoría, fichas técnicas, destacados y pedidos directos por WhatsApp.",
    highlights: ["Catálogo con fichas técnicas", "Panel para administrar productos", "SEO y URLs amigables"],
    stack: ["Next.js", "Supabase", "Tailwind CSS", "GSAP"],
  },
  {
    slug: "andico",
    name: "Andico",
    category: "Helado artesanal · Pedidos online",
    url: "https://andico.vercel.app",
    domain: "andico.vercel.app",
    summary:
      "Landing para una fábrica de helado artesanal: catálogo de promos, armado del pedido y mensaje de WhatsApp listo, con cálculo de envío según la distancia a la fábrica.",
    highlights: ["Pedido armado a WhatsApp", "Envíos por distancia con Georef", "Sin build, carga instantánea"],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    location: "Florencio Varela",
  },
  {
    slug: "globald",
    name: "Global D Car Wash",
    category: "Lavadero y buffet",
    url: "https://globald-nine.vercel.app",
    domain: "globald-nine.vercel.app",
    summary:
      "Sitio para un lavadero de autos con buffet en Cruce Varela: servicios de lavado, interiores, tapizados y encerado, galería del local y contacto directo.",
    highlights: ["Escena 3D con Three.js", "Animaciones con Motion", "Galería del local"],
    stack: ["Next.js", "Three.js", "Motion", "Tailwind CSS"],
    location: "Florencio Varela",
  },
  {
    slug: "terminalquilmes",
    name: "Terminal Quilmes",
    category: "Sitio oficial · Transporte",
    url: "https://terminalquilmes.com",
    // El hero del sitio es un parallax que entra animado: la captura salía
    // con el cielo en negro. Usamos la foto armada con sus mismas capas.
    capture: false,
    domain: "terminalquilmes.com",
    summary:
      "Sitio oficial de la Terminal de Ómnibus de Quilmes: empresas, destinos y pasajes de micro, guía de encomiendas paso a paso y un hero con parallax.",
    highlights: ["Parallax y scroll suave", "Guía de encomiendas", "Dominio propio en producción"],
    stack: ["Next.js", "GSAP", "Framer Motion", "Lenis"],
    location: "Quilmes",
  },
  {
    slug: "sportfitness",
    name: "Sport Fitness FV",
    category: "Gimnasio",
    url: "https://sport-fitness-fv-v2.vercel.app",
    domain: "sport-fitness-fv-v2.vercel.app",
    summary:
      "Sitio del gimnasio de Florencio Varela: musculación, cardio, peso libre, clases y patio al aire libre, con horarios y contacto a un toque.",
    highlights: ["Diseño oscuro de alto impacto", "Clases y espacios", "Mobile first"],
    stack: ["Next.js", "TypeScript", "shadcn/ui", "Tailwind CSS"],
    location: "Florencio Varela",
  },
  {
    slug: "padelfamily",
    name: "Padel Family",
    category: "Club de pádel",
    url: "https://padel-family.vercel.app",
    domain: "padel-family.vercel.app",
    summary:
      "Landing para Family Evolution Padel Club: canchas, escuela, torneos y reservas que arman el mensaje y abren WhatsApp, con mapa y reseñas reales del club.",
    highlights: ["Reservas por WhatsApp", "Logo recreado en SVG", "Análisis de 201 reseñas"],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    location: "Berazategui",
  },
  {
    slug: "logisticaya",
    name: "LogísticaYa",
    category: "Plataforma · Cotización de envíos",
    url: "https://logisticaya.site",
    domain: "logisticaya.site",
    summary:
      "Buscador público de transportes por destino y panel privado para empresas: catálogo de productos, solicitudes de cotización e historial, con datos aislados por empresa.",
    highlights: ["Auth y RLS por empresa", "Panel de gestión", "Cotizaciones con vencimiento"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    slug: "brandycream",
    name: "Brandy Cream",
    category: "Heladería artesanal",
    url: "https://brandy-cream.vercel.app",
    domain: "brandy-cream.vercel.app",
    summary:
      "Web para una heladería artesanal de Ezeiza: sabores, promos, delivery y pedidos por WhatsApp, con una escena animada en canvas de fondo.",
    highlights: ["Escena animada en canvas", "Pedidos por WhatsApp", "Promos y delivery"],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    location: "Ezeiza",
  },
  {
    slug: "elgigante",
    name: "El Gigante de Burzaco",
    category: "Frutería y verdulería",
    url: "https://el-gigante-de-burzaco.vercel.app",
    domain: "el-gigante-de-burzaco.vercel.app",
    summary:
      "Sitio para una frutería y verdulería con autoservicio: variedad, horarios, teléfono y ubicación, con los datos reales de su perfil de Google Maps.",
    highlights: ["Datos del perfil de Google", "Horarios y contacto a mano", "Sitio estático, carga instantánea"],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    location: "Burzaco",
  },
  {
    slug: "pepasyaiza",
    name: "Pepas Yaiza",
    category: "Tienda online · Pedidos por WhatsApp",
    url: "https://pepas-yaiza.vercel.app",
    domain: "pepas-yaiza.vercel.app",
    summary:
      "Tienda para un emprendimiento de pepas y galletitas artesanales: catálogo de 27 productos, carrito con total y pedido armado que se envía por WhatsApp.",
    highlights: ["Carrito con total en pesos", "Buscador y filtros por categoría", "Modo claro y oscuro"],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
  },
  {
    slug: "rivanote",
    name: "RivaNote",
    category: "App · Tablero tipo Trello gratis",
    url: "https://rivanote.vercel.app",
    domain: "rivanote.vercel.app",
    summary:
      "Alternativa gratis a Trello: tableros, listas y tarjetas con arrastrar y soltar, checklist, vencimientos, calendario, automatizaciones e IA para resumir y armar tareas.",
    highlights: ["Vistas tablero, calendario y tabla", "Sincroniza con Supabase", "IA y PWA instalable"],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
  },
  {
    slug: "nexia",
    name: "NexIA",
    category: "CRM de prospección",
    url: "https://nexia-gba.vercel.app",
    domain: "nexia-gba.vercel.app",
    summary:
      "CRM propio para encontrar y contactar negocios del GBA: más de 350 negocios con prioridad según su presencia web, mensajes de WhatsApp por rubro y seguimientos automáticos.",
    highlights: ["Seguimientos automáticos", "Mensajes por rubro a un clic", "Login privado con RLS"],
    stack: ["Next.js", "TypeScript", "Supabase", "Vitest"],
  },
]
