import { articles } from '../data/articles'
import { Hero } from '../components/Hero'
import { ArticleCard } from '../components/ArticleCard'
import { ListaArticulos } from '../components/ListaArticulos'
import { DossierCard } from '../components/DossierCard'

export function HomePage() {
  const heroArticle = articles[0]
  const featuredArticles = articles.slice(1, 4)
  const latestArticles = articles.slice(4, 6)
  const dossierArticle = articles[5]

  return (
    <>
      <Hero article={heroArticle} />
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-8 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <ListaArticulos articles={latestArticles} />
          <DossierCard dossier={dossierArticle} />
        </div>
      </section>
    </>
  )
}
