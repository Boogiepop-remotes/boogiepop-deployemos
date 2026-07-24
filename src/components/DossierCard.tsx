import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

export function DossierCard({ dossier }: { dossier: Article }) {
  return (
    <div className="bg-surface p-6 border border-border">
      <p className="ds-label text-accent">DOSSIER</p>
      <h2 className="mt-3 font-display text-2xl text-accent">{dossier.title}</h2>
      <p className="mt-3 text-sm text-muted leading-relaxed">{dossier.excerpt}</p>
      <Link
        to={`/articulo/${dossier.id}`}
        className="ds-btn-accent mt-6 inline-block text-sm"
      >
        Ver dossier →
      </Link>
      <div className="mt-6 aspect-[16/9] bg-foreground/10 border border-border flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-foreground/10 flex items-center justify-center text-muted text-xs">
          Dossier
        </div>
      </div>
    </div>
  )
}
