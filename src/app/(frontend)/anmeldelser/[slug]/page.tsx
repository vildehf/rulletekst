import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import ReviewFacts from '@/components/ReviewFacts/ReviewFacts'
import AuthorInfo from '@/components/AuthorInfo/AuthorInfo'
import './ReviewPage.css'

export const dynamic = 'force-dynamic'

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'reviews',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
    depth: 2,
  })

  const review = result.docs[0]

  if (!review) {
    notFound()
  }

  return (
    <main>
      <h1>{review.title}</h1>

      {review.image && typeof review.image !== 'number' && review.image.url && (
        <img
          src={review.image.url}
          alt={review.image.alt || review.title}
          className="article-image"
        />
      )}

      <ReviewFacts
        rating={review.rating}
        director={review.director}
        duration={review.duration}
        ageRating={review.ageRating}
        actors={review.actors}
      />

      {review.publishedAt && (
        <p>Publisert: {new Date(review.publishedAt).toLocaleDateString('nb-NO')}</p>
      )}

      {review.author && typeof review.author !== 'number' && (
        <AuthorInfo
          name={review.author.name}
          email={review.author.email}
          profileImage={
            review.author.profileImage && typeof review.author.profileImage !== 'number'
              ? review.author.profileImage
              : null
          }
        />
      )}

      <h2>Anmeldelse</h2>
      <RichText data={review.content} />
    </main>
  )
}
