import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

const imageMap: Record<string, string> = {
  'Geopolítica': 'https://images.unsplash.com/photo-1589519160732-57fc6ea83bc8?w=120&h=80&fit=crop&auto=format',
  'Política': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&h=80&fit=crop&auto=format',
  'Ideas': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&h=80&fit=crop&auto=format',
  'Investigación': 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=120&h=80&fit=crop&auto=format',
  'Entrevistas': 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=120&h=80&fit=crop&auto=format',
  'Dossiers': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&h=80&fit=crop&auto=format',
}

const fallbackImg = 'https://images.unsplash.com/photo-1589519160732-57fc6ea83bc8?w=120&h=80&fit=crop&auto=format'

export function ListaArticulos({ articles }: { articles: Article[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-foreground mb-6">Últimos artículos</h2>
      <div className="space-y-4">
        {articles.map((article) => {
          const imgSrc = imageMap[article.category] || fallbackImg
          return (
            <article key={article.id} className="flex gap-4 border-b border-border pb-4 last:border-b-0">
              <div className="h-20 w-28 flex-shrink-0 overflow-hidden bg-surface border border-border">
                <img
                  src={imgSrc}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = fallbackImg
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="ds-label text-[0.6rem]">{article.category}</p>
                <h3 className="mt-1 font-display text-lg text-foreground leading-tight">
                  <Link to={`/articulo/${article.id}`} className="text-inherit no-underline hover:text-accent">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-muted line-clamp-2">{article.excerpt}</p>
                <p className="mt-2 text-xs text-muted">
                  {article.author} · {article.date} · 5 min de lectura
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
