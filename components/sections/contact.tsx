import { ArrowUpRight, Mail } from "lucide-react"

import { WHATSAPP_URL, WHATSAPP_DISPLAY, WhatsappIcon } from "@/components/whatsapp"

import { Button } from "@/components/ui/button"

const EMAIL = "sergiolopez403@gmail.com"

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)

const channels = [
  { href: WHATSAPP_URL, label: "WhatsApp", value: WHATSAPP_DISPLAY, icon: WhatsappIcon },
  { href: `mailto:${EMAIL}`, label: "Email", value: EMAIL, icon: Mail },
  { href: "https://www.linkedin.com/in/lopezsd/", label: "LinkedIn", value: "in/lopezsd", icon: LinkedinIcon },
  { href: "https://github.com/SDeveloperZ", label: "GitHub", value: "SDeveloperZ", icon: GithubIcon },
]

export function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-24 sm:px-8 sm:py-32">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Contacto</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              ¿Tenés un proyecto en mente?
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted-foreground text-pretty">
              Contame qué necesitás y te respondo con una propuesta concreta, tiempos y presupuesto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon className="size-4" />
                  Escribime por WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Proyecto web")}`}>
                  Mandame un email
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
          <ul className="grid gap-3">
            {channels.map(({ href, label, value, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-5 transition-colors hover:border-primary/50"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-secondary">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted-foreground">{label}</span>
                    <span className="block truncate font-mono text-sm">{value}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
