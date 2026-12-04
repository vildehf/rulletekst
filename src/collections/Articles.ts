import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const Articles: CollectionConfig = {
  slug: 'articles',

  labels: {
    singular: 'Artikkel',
    plural: 'Artikler',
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
    slugField(),
    {
      name: 'subtitle',
      type: 'text',
      label: 'Undertittel',
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Artikkelbilde',
      relationTo: 'media',
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Artikkelinnhold',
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
      required: true,
    },
  ],
}
