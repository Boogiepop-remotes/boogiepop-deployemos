import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col border border-border bg-background">
      <div className="aspect-[16/9] bg-foreground/5 border-b border-border flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-foreground/10 flex items-center justify-center text-muted text-xs">
          {article.category}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="ds-label">{article.category}</p>
        <h2 className="mt-2 font-display text-xl text-foreground leading-tight">
          <Link to={`/articulo/${article.id}`} className="text-inherit no-underline hover:text-accent">
            {article.title}
          </Link>
        </h2>
        <p className="mt-2 text-sm text-muted">{article.excerpt}</p>
        <p className="mt-auto pt-4 text-xs text-muted">Por {article.author}</p>
      </div>
    </article>
  )
}
