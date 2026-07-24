export function SiteFooter({ brand }: { brand: string }) {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <span className="font-display text-xl text-foreground">{brand}</span>
            <p className="mt-1 text-xs text-muted">Revista de política, geopolítica e ideas.</p>
          </div>
          <div className="flex flex-wrap gap-8 text-sm text-muted">
            <div className="space-y-2">
              <p className="font-medium text-foreground">Secciones</p>
              <p>La revista</p>
              <p>Contacto</p>
              <p>Staff</p>
              <p>Archivo</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-foreground">Redes</p>
              <a href="#" className="block text-muted hover:text-accent transition-colors no-underline">X</a>
              <a href="#" className="block text-muted hover:text-accent transition-colors no-underline">LinkedIn</a>
              <a href="#" className="block text-muted hover:text-accent transition-colors no-underline">Instagram</a>
              <a href="#" className="block text-muted hover:text-accent transition-colors no-underline">YouTube</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-xs text-muted text-center">
          © 2026 {brand}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
