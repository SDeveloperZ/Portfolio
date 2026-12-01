import { Code2, Gauge, MessageCircle, Rocket } from "lucide-react"

const stack = [
  "Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui",
  "Supabase", "PostgreSQL", "Node.js", "GSAP", "Three.js", "Vercel", "Git",
]

const services = [
  { icon: Rocket, title: "Sitios y landings", text: "Webs rápidas, claras y pensadas para que el cliente te escriba." },
  { icon: Code2, title: "Catálogos y paneles", text: "Productos, precios y pedidos que podés administrar vos mismo." },
  { icon: MessageCircle, title: "Pedidos por WhatsApp", text: "Formularios que arman el mensaje listo para enviar." },
  { icon: Gauge, title: "SEO y rendimiento", text: "Metadatos, URLs amigables y carga rápida en el celular." },
]

export function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-8 border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Sobre mí</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Hola, soy Sergio. Hago webs que trabajan para tu negocio.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            <p>
              Soy desarrollador web freelance en zona sur del Gran Buenos Aires y firmo mis trabajos como{" "}
              <span className="font-mono text-foreground">SDeveloperz</span>. Trabajo con fábricas, comercios,
              clubes y empresas que necesitan estar online de verdad: que los encuentren, que entiendan qué ofrecen
              y que puedan pedir en dos toques.
            </p>
            <p>
              Me encargo de todo el proceso, desde el diseño hasta el dominio y la publicación, y sigo aprendiendo
              cada día. Uso herramientas de IA como Claude, Cursor y ChatGPT para trabajar más rápido sin perder
              calidad.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span key={s} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-foreground/80">
                {s}
              </span>
            ))}
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:self-center">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-border bg-background/60 p-6">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
