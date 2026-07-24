import type { Article } from '../data/articles'
import { Link } from 'react-router-dom'

const imageMap: Record<string, string> = {
  'Geopolítica': 'https://images.unsplash.com/photo-1580757468214-c73f7062a5cb?w=600&h=450&fit=crop&auto=format',
  'Política': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=450&fit=crop&auto=format',
  'Ideas': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=450&fit=crop&auto=format',
  'Investigación': 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&h=450&fit=crop&auto=format',
  'Entrevistas': 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=450&fit=crop&auto=format',
  'Dossiers': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=450&fit=crop&auto=format',
}

const fallbackImg = 'https://images.unsplash.com/photo-1580757468214-c73f7062a5cb?w=600&h=450&fit=crop&auto=format'

export function Hero({ article }: { article: Article }) {
  const imgSrc = imageMap[article.category] || fallbackImg

  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1fr_1fr] md:items-center">
        <div>
          <p className="ds-label">{article.category}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-foreground md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted leading-relaxed">{article.excerpt}</p>
          <p className="mt-4 text-sm text-muted">Por {article.author}</p>
          <Link
            to={`/articulo/${article.id}`}
            className="mt-6 inline-flex items-center gap-1 text-accent font-sans text-sm font-medium no-underline hover:underline"
          >
            Leer artículo →
          </Link>
        </div>
        <div className="aspect-[4/3] bg-surface border border-border flex items-center justify-center overflow-hidden">
          <img
            src={imgSrc}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = fallbackImg
            }}
          />
        </div>
      </div>
    </section>
  )
}
