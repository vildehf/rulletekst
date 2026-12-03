import { getPayload } from 'payload'
import config from '@payload-config'
import ReviewCard from '@/components/ReviewCard/ReviewCard'
import Pagination from '@/components/Pagination/Pagination'
import { getImage } from '@/utils/getImage'

export const dynamic = 'force-dynamic'

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page } = await searchParams
  const pageNumber = Number(page)
  const currentPage = Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1

  const payload = await getPayload({ config })

  const reviews = await payload.find({
    collection: 'reviews',
    sort: '-publishedAt',
    limit: 6,
    page: currentPage,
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
            image={getImage(review.image)}
          />
        ))}
      </div>

      <Pagination
        basePath="/anmeldelser"
        currentPage={currentPage}
        totalPages={reviews.totalPages}
        hasPrevPage={reviews.hasPrevPage}
        hasNextPage={reviews.hasNextPage}
      />
    </main>
  )
}
