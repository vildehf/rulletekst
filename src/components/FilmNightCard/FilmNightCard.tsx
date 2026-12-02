import Link from 'next/link'
import type { Event } from '@/payload-types'
import { getImage } from '@/utils/getImage'

type FilmNightCardProps = {
  event: Event
}

export default function FilmNightCard({ event }: FilmNightCardProps) {
  const image = getImage(event.image)

  return (
    <article className="film-night-card">
      {image?.url && (
        <img src={image.url} alt={image.alt || event.title} className="article-image" />
      )}

      <h2>{event.title}</h2>

      <p>Dato: {new Date(event.date).toLocaleDateString('nb-NO')}</p>

      {event.time && <p>Klokkeslett: {event.time}</p>}

      {event.location && <p>Sted: {event.location}</p>}

      <p>{event.description}</p>

      {event.slug && <Link href={`/filmkvelder/${event.slug}`}>Les mer og meld deg på</Link>}
    </article>
  )
}
