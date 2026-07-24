import { useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'

export function CategoryPage() {
  const { slug } = useParams()
  const filtered = articles.filter((a) => a.category === slug)

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-3xl text-foreground">{slug}</h1>
      <p className="mt-2 text-sm text-muted">
        Artículos sobre {slug?.toLowerCase()}.
      </p>
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center py-16 border border-border bg-surface">
          <p className="text-muted text-lg font-display">No hay artículos en esta categoría todavía.</p>
          <p className="mt-2 text-sm text-muted">Volvé pronto para nuevo contenido.</p>
        </div>
      )}
    </section>
  )
}
