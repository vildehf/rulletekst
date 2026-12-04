import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',

  labels: {
    singular: 'Medium',
    plural: 'Medier',
  },

  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alternativ bildetekst',
      required: true,
    },
  ],

  upload: true,
}
