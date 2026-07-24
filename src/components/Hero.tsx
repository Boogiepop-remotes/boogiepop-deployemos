import type { Article } from '../data/articles'
import { Link } from 'react-router-dom'

export function Hero({ article }: { article: Article }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-center">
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
        <div className="aspect-[4/3] bg-foreground/10 border border-border flex items-center justify-center overflow-hidden">
          <div className="w-full h-full bg-foreground/10 flex items-center justify-center text-muted text-xs">
            {article.category}
          </div>
        </div>
      </div>
    </section>
  )
}
