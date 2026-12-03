import { Button } from "@/components/ui/button"

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#inicio" className="group flex items-center gap-2 text-white" aria-label="SDeveloperz, inicio">
          <span className="grid size-9 place-items-center rounded-xl bg-primary font-mono text-sm font-bold text-primary-foreground">
            SD
          </span>
          <span className="font-mono text-sm tracking-tight">
            SDeveloper<span className="text-primary">z</span>
          </span>
        </a>
        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button asChild size="sm" variant="glass">
          <a href="#contacto">Hablemos</a>
        </Button>
      </nav>
    </header>
  )
}
