import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Forside',
  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'layout',
      label: 'Forsideinnhold',
      type: 'blocks',
      blocks: [
        {
          slug: 'text',
          labels: {
            singular: 'Tekstblokk',
            plural: 'Tekstblokker',
          },
          fields: [
            {
              name: 'heading',
              type: 'text',
              label: 'Overskrift',
              required: true,
            },
            {
              name: 'text',
              type: 'textarea',
              label: 'Brødtekst',
            },
          ],
        },
        {
          slug: 'film-night',
          labels: {
            singular: 'Filmkveld',
            plural: 'Filmkvelder',
          },
          fields: [
            {
              name: 'event',
              type: 'relationship',
              label: 'Velg filmkveld',
              relationTo: 'events',
              required: true,
            },
          ],
        },
        {
          slug: 'articles',
          labels: {
            singular: 'Artikkelblokk',
            plural: 'Artikkelblokker',
          },
          fields: [],
        },
        {
          slug: 'reviews',
          labels: {
            singular: 'Anmeldelsesblokk',
            plural: 'Anmeldelsesblokker',
          },
          fields: [],
        },
      ],
    },
  ],
}
