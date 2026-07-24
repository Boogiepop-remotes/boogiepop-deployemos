import { Link, NavLink } from 'react-router-dom'
import { SearchIcon } from './icons/SearchIcon'

const navItems = [
  { label: 'Inicio', path: '/' },
  { label: 'Geopolítica', path: '/categoria/Geopolítica' },
  { label: 'Política', path: '/categoria/Política' },
  { label: 'Ideas', path: '/categoria/Ideas' },
  { label: 'Investigación', path: '/categoria/Investigación' },
  { label: 'Entrevistas', path: '/entrevistas' },
  { label: 'Dossiers', path: '/categoria/Dossiers' },
  { label: 'Autores', path: '/autores' },
  { label: 'La revista', path: '/la-revista' },
]

export function SiteHeader({ brand }: { brand: string }) {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-6 py-5">
        <div className="flex-shrink-0">
          <Link to="/" className="font-display text-2xl tracking-tight text-foreground no-underline">
            {brand}
          </Link>
          <p className="mt-1 text-xs text-muted font-sans">Revista de política, geopolítica e ideas.</p>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `uppercase tracking-[0.15em] no-underline text-sm font-medium whitespace-nowrap ${
                  isActive ? 'text-accent underline underline-offset-4 decoration-2' : 'text-muted hover:text-foreground'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 flex-shrink-0">
          <a
            href="#newsletter"
            className="ds-btn-primary text-xs whitespace-nowrap no-underline cursor-pointer inline-block"
          >
            Newsletter
          </a>
          <SearchIcon />
        </div>
      </div>
    </header>
  )
}
