import Image from "next/image"
import { ArrowUpRight, Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { projects } from "@/lib/projects"

export function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Proyectos</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Sitios en producción para negocios reales
          </h2>
        </div>
        <p className="max-w-md text-muted-foreground text-pretty">
          Fábricas, comercios, clubes y plataformas. Cada uno está online: entrá y probalo.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Card key={p.slug} className="group transition-colors hover:border-primary/40">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[16/10] overflow-hidden bg-muted"
              aria-label={`Abrir ${p.name}`}
            >
              <Image
                src={`/projects/${p.slug}.jpg`}
                alt={`Captura de ${p.name}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                priority={i < 3}
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
            </a>
            <CardHeader className="pt-5">
              <p className="font-mono text-xs text-muted-foreground">{p.category}</p>
              <CardTitle>{p.name}</CardTitle>
              <CardDescription>{p.summary}</CardDescription>
            </CardHeader>
            <CardContent className="mt-4 flex-1">
              <ul className="space-y-1.5 text-sm">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-foreground/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="mt-6 border-t border-border pt-4">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                {p.domain}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </CardFooter>
          </Card>
        ))}
        <a
          href="#contacto"
          className="group flex min-h-72 flex-col justify-between rounded-2xl border border-dashed border-border p-8 transition-colors hover:border-primary/60 hover:bg-card/50"
        >
          <span className="font-mono text-xs text-muted-foreground">{String(projects.length + 1).padStart(2, "0")}</span>
          <span>
            <span className="block text-2xl font-semibold tracking-tight">¿El próximo es el tuyo?</span>
            <span className="mt-2 block text-muted-foreground">Contame tu idea y la ponemos online.</span>
            <span className="mt-6 inline-flex items-center gap-1.5 text-primary">
              Empezar un proyecto
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
