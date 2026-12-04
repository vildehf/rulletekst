import './FilmBanner.css'
import Link from 'next/link'

type FilmBannerProps = {
  title: string
  description?: string | null
  slug?: string | null
  image?: {
    url?: string | null
    alt?: string | null
  } | null
}

export default function FilmBanner({ title, description, slug, image }: FilmBannerProps) {
  return (
    <section className="film-banner">
      {image?.url && <img src={image.url} alt={image.alt || title} />}

      <div className="film-banner-content">
        <h2>{title}</h2>
        <p>{description}</p>

        {slug && (
          <Link href={`/filmkvelder/${slug}`} className="film-button">
            Meld deg på filmkvelden
          </Link>
        )}
      </div>
    </section>
  )
}
