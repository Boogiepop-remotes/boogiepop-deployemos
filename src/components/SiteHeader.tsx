import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Inicio', path: '/' },
  { label: 'Geopolítica', path: '/categoria/Geopolítica' },
  { label: 'Política', path: '/categoria/Política' },
  { label: 'Ideas', path: '/categoria/Ideas' },
  { label: 'Investigación', path: '/categoria/Investigación' },
  { label: 'Entrevistas', path: '/categoria/Entrevistas' },
  { label: 'Dossiers', path: '/categoria/Dossiers' },
  { label: 'Autores', path: '/categoria/Autores' },
  { label: 'La revista', path: '/categoria/La revista' },
]

export function SiteHeader({ brand }: { brand: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-6 py-5">
        <div className="flex-shrink-0">
          <Link to="/" className="font-display text-2xl tracking-tight text-foreground no-underline">
            {brand}
          </Link>
          <p className="mt-1 text-xs text-muted font-sans">Revista de política, geopolítica e ideas.</p>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex flex-wrap items-center gap-3 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `uppercase tracking-[0.12em] no-underline text-xs font-medium whitespace-nowrap ${
                  isActive ? 'text-accent border-b-2 border-accent' : 'text-muted hover:text-foreground'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button className="ds-btn-primary text-xs whitespace-nowrap hidden md:inline-block">Newsletter</button>
          <svg className="h-4 w-4 text-muted flex-shrink-0 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 pb-5 pt-3 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block uppercase tracking-[0.12em] no-underline text-xs font-medium py-1 ${
                  isActive ? 'text-accent' : 'text-muted hover:text-foreground'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-border">
            <button className="ds-btn-primary text-xs w-full">Newsletter</button>
          </div>
        </div>
      )}
    </header>
  )
}
