export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} Sergio López. Todos los derechos reservados.</p>
        <p>
          Diseñado y desarrollado por{" "}
          <a href="https://github.com/SDeveloperZ" target="_blank" rel="noopener noreferrer" className="font-mono text-foreground hover:text-primary">
            SDeveloper<span className="text-primary">z</span>
          </a>
        </p>
      </div>
    </footer>
  )
}
