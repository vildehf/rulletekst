import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import RegistrationForm from '@/components/RegistrationForm/RegistratonForm'

export const dynamic = 'force-dynamic'

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'events',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const event = result.docs[0]

  if (!event) {
    notFound()
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const eventDate = new Date(event.date)
  eventDate.setHours(0, 0, 0, 0)

  const registrationOpen = eventDate >= today

  return (
    <main>
      <h1>{event.title}</h1>

      {event.image && typeof event.image !== 'number' && event.image.url && (
        <img src={event.image.url} alt={event.image.alt || event.title} className="article-image" />
      )}

      <p>{event.description}</p>

      <p>Dato: {new Date(event.date).toLocaleDateString('nb-NO')}</p>

      {event.time && <p>Klokkeslett: {event.time}</p>}

      {event.location && <p>Sted: {event.location}</p>}

      {registrationOpen ? (
        <RegistrationForm eventId={event.id} />
      ) : (
        <p className="registration-closed">Påmeldingen til denne filmkvelden er stengt.</p>
      )}
    </main>
  )
}
