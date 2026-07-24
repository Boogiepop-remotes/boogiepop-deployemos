import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'

const imageMap: Record<string, string> = {
  'Geopolítica': 'https://images.unsplash.com/photo-1580757468214-c73f7062a5cb?w=400&h=225&fit=crop&auto=format',
  'Política': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=225&fit=crop&auto=format',
  'Ideas': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop&auto=format',
  'Investigación': 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=400&h=225&fit=crop&auto=format',
  'Entrevistas': 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=225&fit=crop&auto=format',
  'Dossiers': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop&auto=format',
}

const fallbackImg = 'https://images.unsplash.com/photo-1580757468214-c73f7062a5cb?w=400&h=225&fit=crop&auto=format'

export function ArticleCard({ article }: { article: Article }) {
  const imgSrc = imageMap[article.category] || fallbackImg

  return (
    <article className="flex flex-col border border-border bg-background">
      <div className="aspect-[16/9] bg-surface border-b border-border flex items-center justify-center overflow-hidden">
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
