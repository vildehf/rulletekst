import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import ReviewCard from '@/components/ReviewCard/ReviewCard'

export const dynamic = 'force-dynamic'

export default async function ReviewsPage() {
  const payload = await getPayload({ config })

  const reviews = await payload.find({
    collection: 'reviews',
    sort: '-publishedAt',
    limit: 100,
  })

  return (
    <main>
      <h1>Filmanmeldelser</h1>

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
    </main>
  )
}
