import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',

  fields: [
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        {
          slug: 'text',
          fields: [
            {
              name: 'heading',
              type: 'text',
              required: true,
            },
            {
              name: 'text',
              type: 'textarea',
            },
          ],
        },
        {
          slug: 'film-night',
          fields: [
            {
              name: 'event',
              type: 'relationship',
              relationTo: 'events',
              required: true,
            },
          ],
        },
        {
          slug: 'articles',
          fields: [],
        },
        {
          slug: 'reviews',
          fields: [],
        },
      ],
    },
  ],
}
