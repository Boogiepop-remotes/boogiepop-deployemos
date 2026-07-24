import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/articles'

export function ArticlePage() {
  const { id } = useParams()
  const article = articles.find((a) => a.id === id) || articles[0]
  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-accent">
        {article.category}
      </p>
      <h1 className="mt-3 font-display text-4xl text-foreground">{article.title}</h1>
      <p className="mt-2 text-sm text-muted">
        {article.author} · {article.date}
      </p>
      <p className="mt-8 text-lg leading-relaxed text-foreground">{article.excerpt}</p>
      <p className="mt-4 leading-relaxed text-muted">
        Cuerpo de ejemplo. El codegen puede ampliar copy y layout sin romper rutas ni el header.
      </p>
      <Link to="/" className="mt-10 inline-block text-sm text-accent no-underline hover:underline">
        ← Volver
      </Link>
    </article>
  )
}
