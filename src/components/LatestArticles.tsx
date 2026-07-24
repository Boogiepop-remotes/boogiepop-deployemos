import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

const imageMap: Record<string, string> = {
  'Geopolítica': '/images/geopolitica.jpg',
  'Política': '/images/politica.jpg',
  'Ideas': '/images/ideas.jpg',
  'Investigación': '/images/investigacion.jpg',
  'Entrevistas': '/images/entrevistas.jpg',
  'Dossiers': '/images/dossiers.jpg',
}

export function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-foreground mb-6">Últimos artículos</h2>
      <div className="space-y-6">
        {articles.map((a) => {
          const imgSrc = imageMap[a.category] || '/images/default.jpg'
          return (
            <article key={a.id} className="flex gap-4 pb-6 border-b border-border last:border-0">
              <div className="w-20 h-20 flex-shrink-0 bg-foreground/5 border border-border flex items-center justify-center overflow-hidden">
                <img
                  src={imgSrc}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-1">
                <p className="ds-label text-[0.6rem]">{a.category}</p>
                <h3 className="mt-1 font-display text-lg text-foreground">
                  <Link to={`/articulo/${a.id}`} className="text-inherit no-underline hover:text-accent">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-muted line-clamp-2">{a.excerpt}</p>
                <p className="mt-1 text-xs text-muted">{a.author} · {a.date} · 8 min lectura</p>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
