import { ValidationError, CollectionConfig } from 'payload'

export const Registrations: CollectionConfig = {
  slug: 'registrations',

  labels: {
    singular: 'Påmelding',
    plural: 'Påmeldinger',
  },

  admin: {
    useAsTitle: 'name',
  },

  access: {
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  hooks: {
    beforeChange: [
      async ({ data, req, originalDoc, operation }) => {
        const email = data.email?.trim().toLowerCase()
        const event = data.event

        if (!email || !event) return data

        // Sjekk at filmkvelden ikke er over
        if (operation === 'create') {
          const eventId = typeof event === 'object' ? event.id : event

          const filmNight = await req.payload.findByID({
            collection: 'events',
            id: eventId,
            req,
          })

          const today = new Date()
          today.setHours(0, 0, 0, 0)

          const eventDate = new Date(filmNight.date)
          eventDate.setHours(0, 0, 0, 0)

          if (eventDate < today) {
            throw new ValidationError({
              errors: [
                {
                  path: 'event',
                  message: 'Påmeldingen til denne filmkvelden er stengt.',
                },
              ],
            })
          }
        }

        const registrations = await req.payload.find({
          collection: 'registrations',
          pagination: false,
          depth: 0,
          req,
        })

        const duplicate = registrations.docs.some(
          (registration) =>
            registration.email?.toLowerCase() === email &&
            registration.event === event &&
            registration.id !== originalDoc?.id,
        )

        if (duplicate) {
          throw new ValidationError({
            errors: [
              {
                path: 'email',
                message: 'Denne e-postadressen er allerede påmeldt filmkvelden.',
              },
            ],
          })
        }

        return { ...data, email }
      },
    ],
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Fornavn og etternavn',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      label: 'E-postadresse',
      required: true,
    },
    {
      name: 'age',
      type: 'number',
      label: 'Alder',
      required: true,
      min: 0,
    },
    {
      name: 'event',
      type: 'relationship',
      label: 'Filmkveld',
      relationTo: 'events',
      required: true,
    },
  ],
}
