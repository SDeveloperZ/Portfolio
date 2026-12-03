# Portfolio · Sergio López (SDeveloperz)

Portfolio personal con mis proyectos en producción. El hero es una galería WebGL
(`components/ui/morph-gallery.tsx`) que pasa de un proyecto a otro con un fundido
por ruido.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · estructura shadcn/ui
(`components.json`, componentes en `components/ui`, `cn()` en `lib/utils.ts`).

## Proyectos

Se editan en `lib/projects.ts`. Cada proyecto necesita su imagen en
`public/projects/<slug>.jpg` (1600×900) y `public/projects/<slug>-thumb.jpg` (160×100).

## Capturas de los sitios

`npm run capture` (y automáticamente antes de cada `npm run build`) toma una captura
en vivo de cada sitio con Microlink y reemplaza las imágenes de `public/projects`.
Si un sitio no responde se queda la imagen que ya está en el repo, así que el build
nunca falla por esto. Para saltearlo: `SKIP_CAPTURE=1 npm run build`.

Las imágenes se sirven desde el mismo dominio del portfolio: WebGL necesita CORS
para usar una imagen como textura, y así no hay problema.

## Desarrollo

```bash
npm install
npm run dev
```

Desarrollado por [SDeveloperz](https://github.com/SDeveloperZ).
