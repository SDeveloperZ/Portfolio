// Captura la portada de cada proyecto en vivo y la guarda en /public/projects.
//
// Corre antes de cada build (npm "prebuild"). Las imágenes se sirven desde el
// mismo dominio del portfolio, así WebGL puede usarlas como textura sin
// problemas de CORS. Si un sitio no responde, se mantiene la imagen que ya está
// en el repo, así el build nunca falla por esto.
//
//   SKIP_CAPTURE=1 npm run build   → no captura, usa lo que hay en el repo
//   node scripts/capture-screenshots.mjs difatec andico   → solo esos slugs
import fs from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const ROOT = path.resolve(import.meta.dirname, "..")
const OUT = path.join(ROOT, "public", "projects")
const WIDTH = 1600
const HEIGHT = 900

if (process.env.SKIP_CAPTURE) {
  console.log("[capture] SKIP_CAPTURE set, keeping committed images")
  process.exit(0)
}

const src = await fs.readFile(path.join(ROOT, "lib", "projects.ts"), "utf8")
const all = src
  .split(/\n  \{\n/)
  .map((block) => ({
    slug: block.match(/slug:\s*"([^"]+)"/)?.[1],
    url: block.match(/url:\s*"([^"]+)"/)?.[1],
    skip: /capture:\s*false/.test(block),
  }))
  .filter((p) => p.slug && p.url)
for (const p of all) if (p.skip) console.log(`[capture] ${p.slug}: capture off, keeping committed image`)
const only = process.argv.slice(2)
const live = all.filter((p) => !p.skip)
const targets = only.length ? live.filter((p) => only.includes(p.slug)) : live

const endpoint = (url) => {
  const q = new URLSearchParams({
    url,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    type: "jpeg",
    "viewport.width": String(WIDTH),
    "viewport.height": String(HEIGHT),
    "viewport.deviceScaleFactor": "1",
    waitForTimeout: "3500",
    adblock: "true",
  })
  return "https://api.microlink.io/?" + q
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function capture({ slug, url }, attempt = 1) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 60_000)
  try {
    const res = await fetch(endpoint(url), { signal: ctrl.signal, redirect: "follow" })
    // The free tier answers 429 when calls come too close together.
    if (res.status === 429 && attempt < 5) {
      clearTimeout(timer)
      await sleep(8000 * attempt)
      return capture({ slug, url }, attempt + 1)
    }
    const type = res.headers.get("content-type") ?? ""
    if (!res.ok || !type.startsWith("image/")) throw new Error(`HTTP ${res.status} ${type}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const meta = await sharp(buf).metadata()
    if (!meta.width || meta.width < 800) throw new Error("image too small")
    // A near-uniform frame is a blank page or an unfinished preloader.
    const { channels } = await sharp(buf).stats()
    if (channels.every((c) => c.stdev < 6)) throw new Error("blank frame")
    await sharp(buf).resize(WIDTH, HEIGHT, { fit: "cover", position: "top" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, `${slug}.jpg`))
    await sharp(buf).resize(160, 100, { fit: "cover", position: "top" }).jpeg({ quality: 78 }).toFile(path.join(OUT, `${slug}-thumb.jpg`))
    console.log(`[capture] ${slug}: ok`)
    return true
  } catch (e) {
    console.warn(`[capture] ${slug}: kept committed image (${e.message})`)
    return false
  } finally {
    clearTimeout(timer)
  }
}

await fs.mkdir(OUT, { recursive: true })
let ok = 0
// One at a time: the free tier rate-limits parallel calls.
for (const target of targets) {
  if (await capture(target)) ok += 1
}
console.log(`[capture] ${ok}/${targets.length} live screenshots`)
