import { articles } from '../data/articles'
import { Hero } from '../components/Hero'
import { FeaturedSection } from '../components/FeaturedSection'
import { LatestArticles } from '../components/LatestArticles'
import { DossierCard } from '../components/DossierCard'
import { NewsletterBand } from '../components/NewsletterBand'

export function HomePage() {
  const [lead, ...rest] = articles
  const featured = rest.slice(0, 3)
  const latest = rest.slice(3)
  const dossier = articles.find(a => a.category === 'Dossiers')

  return (
    <>
      <Hero article={lead} />
      <FeaturedSection articles={featured} />
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <LatestArticles articles={rest} />
          {dossier && <DossierCard dossier={dossier} />}
        </div>
      </section>
      <NewsletterBand />
    </>
  )
}
