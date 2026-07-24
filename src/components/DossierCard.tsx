import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

const dossierImg = 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=225&fit=crop&auto=format'

export function DossierCard({ dossier }: { dossier: Article }) {
  return (
    <div className="bg-surface p-6 border border-border">
      <p className="ds-label text-accent">DOSSIER</p>
      <h2 className="mt-3 font-display text-2xl text-foreground">{dossier.title}</h2>
      <p className="mt-3 text-sm text-muted leading-relaxed">{dossier.excerpt}</p>
      <Link
        to={`/articulo/${dossier.id}`}
        className="ds-btn-accent mt-6 inline-block text-sm"
      >
        Ver dossier →
      </Link>
      <div className="mt-6 aspect-[16/9] bg-surface border border-border flex items-center justify-center overflow-hidden">
        <img
          src={dossierImg}
          alt="Planeta y espacio"
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = dossierImg
          }}
        />
      </div>
    </div>
  )
}
