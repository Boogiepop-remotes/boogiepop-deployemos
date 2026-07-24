import { articles } from '../data/articles'
import { Hero } from '../components/Hero'
import { ArticleCard } from '../components/ArticleCard'
import { ListaArticulos } from '../components/ListaArticulos'
import { DossierCard } from '../components/DossierCard'
import { NewsletterBand } from '../components/NewsletterBand'

export function HomePage() {
  const heroArticle = articles[0]
  const featured = articles.slice(1, 4)
  const latest = articles.slice(4)
  const dossier = articles.find((a) => a.category === 'Dossiers') || articles[5]

  return (
    <>
      <Hero article={heroArticle} />
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-8 md:grid-cols-3">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
          <ListaArticulos articles={latest} />
          <DossierCard dossier={dossier} />
        </div>
      </section>
      <NewsletterBand />
    </>
  )
}
