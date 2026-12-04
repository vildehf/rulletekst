import { slugField, type CollectionConfig } from 'payload'

export const Reviews: CollectionConfig = {
  slug: 'reviews',

  labels: {
    singular: 'Filmanmeldelse',
    plural: 'Filmanmeldelser',
  },

  admin: {
    useAsTitle: 'title',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Tittel',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Filmbilde',
      relationTo: 'media',
    },
    slugField(),
    {
      name: 'director',
      type: 'text',
      label: 'Regissør',
      required: true,
    },
    {
      name: 'duration',
      type: 'number',
      label: 'Varighet (minutter)',
      required: true,
      min: 1,
    },
    {
      name: 'ageRating',
      type: 'number',
      label: 'Aldersgrense',
      required: true,
      min: 0,
    },
    {
      name: 'actors',
      type: 'text',
      label: 'Hovedrolleinnehavere',
      required: true,
    },
    {
      name: 'rating',
      type: 'number',
      label: 'Terningkast',
      required: true,
      min: 1,
      max: 6,
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Anmeldelsestekst',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      label: 'Forfatter',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Publiseringsdato',
      required: false,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
  ],
}
