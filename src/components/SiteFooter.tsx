import { Link } from 'react-router-dom'

export function SiteFooter({ brand }: { brand: string }) {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto w-full px-6 py-10 lg:max-w-[80%]">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <span className="font-display text-xl text-foreground">{brand}</span>
            <p className="mt-1 text-xs text-muted">Revista de política, geopolítica e ideas.</p>
          </div>
          <div className="flex flex-wrap gap-8 text-sm text-muted">
            <div className="space-y-2">
              <p className="font-medium text-foreground">Secciones</p>
              <Link to="/" className="block hover:text-accent no-underline">Inicio</Link>
              <Link to="/autores" className="block hover:text-accent no-underline">Autores</Link>
              <Link to="/entrevistas" className="block hover:text-accent no-underline">Entrevistas</Link>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-foreground">Redes</p>
              <a href="https://x.com" className="block hover:text-accent no-underline">X</a>
              <a href="https://linkedin.com" className="block hover:text-accent no-underline">LinkedIn</a>
              <a href="https://instagram.com" className="block hover:text-accent no-underline">Instagram</a>
              <a href="https://youtube.com" className="block hover:text-accent no-underline">YouTube</a>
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
