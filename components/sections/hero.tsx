"use client"

import * as React from "react"
import { ArrowUpRight, MapPin } from "lucide-react"

import MorphGallery, { type MorphItem } from "@/components/ui/morph-gallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects } from "@/lib/projects"

const ITEMS: MorphItem[] = projects.map((p) => ({
  src: `/projects/${p.slug}.jpg`,
  thumb: `/projects/${p.slug}-thumb.jpg`,
  alt: p.name,
}))

export function Hero() {
  const [active, setActive] = React.useState(0)
  const project = projects[active]
  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div className="relative w-full" id="inicio">
      <MorphGallery
        items={ITEMS}
        index={active}
        onIndexChange={setActive}
        autoplay={5500}
        duration={1600}
        height="100svh"
        // En celular las flechas tapan el título; ahí se navega deslizando.
        className="[&>button]:max-sm:hidden"
      />

      {/* Legibilidad del texto sobre cualquier captura. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-r from-black/85 via-black/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-40 bg-gradient-to-b from-black/70 to-transparent"
      />

      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end px-5 pb-12 sm:px-24 sm:pb-36">
        <div className="max-w-2xl">
          <p className="hero-in mb-5 font-mono text-xs uppercase tracking-[0.25em] text-white/70">
            Sergio López · Desarrollador web
          </p>

          <div key={project.slug} className="hero-in">
            <div className="mb-3 flex items-center gap-3 font-mono text-sm text-white/60">
              <span className="text-primary">{pad(active + 1)}</span>
              <span className="h-px w-10 bg-white/30" />
              <span>{pad(projects.length)}</span>
              <span className="ml-2 truncate">{project.category}</span>
            </div>

            <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight text-white text-balance sm:text-7xl">
              {project.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 text-pretty sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {project.location && (
                <Badge variant="glass" className="gap-1">
                  <MapPin className="size-3" aria-hidden="true" />
                  {project.location}
                </Badge>
              )}
              {project.stack.map((s) => (
                <Badge key={s} variant="glass">
                  {s}
                </Badge>
              ))}
            </div>

            <div className="pointer-events-auto mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  Visitar {project.domain}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="glass">
                <a href="#proyectos">Ver todos los proyectos</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
