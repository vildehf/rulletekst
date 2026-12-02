import { getPayload } from 'payload'
import config from '@payload-config'
import FilmNightCard from '@/components/FilmNightCard/FilmNightCard'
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
          <FilmNightCard key={event.id} event={event} />
        ))}
      </div>
    </main>
  )
}
