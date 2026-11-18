import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import './FilmkvelderPage.css'

export const dynamic = 'force-dynamic'

export default async function FilmkvelderPage() {
  const payload = await getPayload({ config })

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const result = await payload.find({
    collection: 'events',
    where: {
      date: {
        greater_than_equal: today.toISOString(),
      },
    },
    sort: 'date',
    limit: 100,
  })

  return (
    <main>
      <h1>Filmkvelder</h1>
      <p>Se våre kommende filmkvelder!</p>
      {result.docs.length === 0 && (
        <p>Det er ingen kommende filmkvelder akkurat nå. Følg med her for nye arrangementer! 🍿</p>
      )}
      <div className="film-night-list">
        {result.docs.map((event) => (
          <article key={event.id} className="film-night-card">
            {event.image && typeof event.image !== 'number' && event.image.url && (
              <img
                src={event.image.url}
                alt={event.image.alt || event.title}
                className="article-image"
              />
            )}

            <h2>{event.title}</h2>

            <p>Dato: {new Date(event.date).toLocaleDateString('nb-NO')}</p>

            {event.time && <p>Klokkeslett: {event.time}</p>}

            {event.location && <p>Sted: {event.location}</p>}

            <p>{event.description}</p>

            {event.slug && <Link href={`/filmkvelder/${event.slug}`}>Les mer og meld deg på</Link>}
          </article>
        ))}
      </div>
    </main>
  )
}
