import type { Article } from '../data/articles'
import { ArticleCard } from './ArticleCard'

export function FeaturedSection({ articles }: { articles: Article[] }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="font-display text-2xl text-foreground mb-8">En portada</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  )
}
