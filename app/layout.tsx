import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://sdeveloperz-portfolio.vercel.app"),
  title: "Sergio López · SDeveloperz — Desarrollador web",
  description:
    "Portfolio de Sergio López (SDeveloperz): sitios, catálogos y plataformas web para negocios reales, hechos con Next.js, TypeScript y Supabase.",
  openGraph: {
    title: "Sergio López · SDeveloperz",
    description: "Sitios y plataformas web para negocios reales.",
    images: ["/projects/difatec.jpg"],
    locale: "es_AR",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
