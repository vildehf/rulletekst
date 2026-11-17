import Link from 'next/link'
import './ReviewCard.css'
import '../Card/Card.css'

type ReviewCardProps = {
  title: string
  slug?: string | null
  rating: number
  director?: string | null
  publishedAt?: string | null
  image?: {
    url?: string | null
    alt?: string | null
  } | null
}

export default function ReviewCard({
  title,
  slug,
  rating,
  director,
  publishedAt,
  image,
}: ReviewCardProps) {
  return (
    <article className="review-card">
      {image?.url && <img src={image.url} alt={image.alt || title} className="article-image" />}

      <h3>{title}</h3>

      {publishedAt && <p>Publisert: {new Date(publishedAt).toLocaleDateString('nb-NO')}</p>}

      <p>Terningkast: {rating}/6</p>

      {director && <p>Regissør: {director}</p>}

      {slug && <Link href={`/anmeldelser/${slug}`}>Les anmeldelsen</Link>}
    </article>
  )
}
