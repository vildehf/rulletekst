import Link from 'next/link'
import './ArticleCard.css'
import '../Card/Card.css'

type ArticleCardProps = {
  title: string
  subtitle?: string | null
  slug?: string | null
  image?: {
    url?: string | null
    alt?: string | null
  } | null
}

export default function ArticleCard({ title, subtitle, slug, image }: ArticleCardProps) {
  return (
    <article className="article-card">
      {image?.url && <img src={image.url} alt={image.alt || title} className="article-image" />}

      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}

      {slug && <Link href={`/artikler/${slug}`}>Les hele artikkelen</Link>}
    </article>
  )
}
