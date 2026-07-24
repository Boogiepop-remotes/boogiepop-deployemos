import { useParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'

export function CategoryPage() {
  const { slug } = useParams()
  const cat = decodeURIComponent(slug || '')
  const list = articles.filter((a) => a.category === cat)
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-3xl text-foreground">{cat || 'Categoría'}</h1>
      {list.length === 0 ? (
        <p className="mt-8 text-muted text-sm">No hay artículos en esta categoría.</p>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {list.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </section>
  )
}
