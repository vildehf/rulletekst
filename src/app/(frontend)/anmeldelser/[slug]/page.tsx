import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import ReviewFacts from '@/components/ReviewFacts/ReviewFacts'
import AuthorInfo from '@/components/AuthorInfo/AuthorInfo'
import { getImage } from '@/utils/getImage'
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

  const image = getImage(review.image)

  return (
    <main>
      <h1>{review.title}</h1>

      {image?.url && (
        <img src={image.url} alt={image.alt || review.title} className="article-image" />
      )}

      <ReviewFacts
        title={review.title}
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
          profileImage={getImage(review.author.profileImage)}
        />
      )}

      <h2>Anmeldelse</h2>
      <RichText data={review.content} />
    </main>
  )
}
