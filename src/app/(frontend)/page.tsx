import { getPayload } from 'payload'
import config from '@payload-config'
import ArticleCard from '@/components/ArticleCard/ArticleCard'
import ReviewCard from '@/components/ReviewCard/ReviewCard'
import FilmBanner from '@/components/FilmBanner/FilmBanner'
import './HomePage.css'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })

  const homePage = await payload.findGlobal({
    slug: 'home-page',
  })

  const articles = await payload.find({
    collection: 'articles',
    sort: '-publishedAt',
    limit: 3,
  })

  const reviews = await payload.find({
    collection: 'reviews',
    sort: '-publishedAt',
    limit: 3,
  })

  return (
    <main>
      <h1 className="home-title">Filmklubben Rulletekst</h1>

      {homePage.layout?.map((block) => {
        // TEKST
        if (block.blockType === 'text') {
          return (
            <section key={block.id}>
              <h2>{block.heading}</h2>
              <p>{block.text}</p>
            </section>
          )
        }

        // FILMKVELD
        if (block.blockType === 'film-night') {
          const event = block.event

          if (!event || typeof event === 'number') {
            return null
          }

          return (
            <FilmBanner
              key={block.id}
              title={event.title}
              description={event.description}
              slug={event.slug}
              image={event.image && typeof event.image !== 'number' ? event.image : null}
            />
          )
        }

        // ARTIKLER
        if (block.blockType === 'articles') {
          return (
            <section key={block.id}>
              <h2>Artikler</h2>

              <div className="content-grid">
                {articles.docs.map((article) => (
                  <ArticleCard
                    key={article.id}
                    title={article.title}
                    subtitle={article.subtitle}
                    slug={article.slug}
                    image={
                      article.image && typeof article.image !== 'number' ? article.image : null
                    }
                  />
                ))}
              </div>
            </section>
          )
        }

        // FILMANMELDELSER
        if (block.blockType === 'reviews') {
          return (
            <section key={block.id}>
              <h2>Filmanmeldelser</h2>

              <div className="content-grid">
                {reviews.docs.map((review) => (
                  <ReviewCard
                    key={review.id}
                    title={review.title}
                    slug={review.slug}
                    rating={review.rating}
                    director={review.director}
                    publishedAt={review.publishedAt}
                    image={review.image && typeof review.image !== 'number' ? review.image : null}
                  />
                ))}
              </div>
            </section>
          )
        }

        return null
      })}
    </main>
  )
}
