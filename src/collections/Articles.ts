import type { CollectionConfig } from 'payload'

export const Articles: CollectionConfig = {
  slug: 'articles',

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
      name: 'slug',
      type: 'text',
      label: 'URL-navn (slug) ',
      unique: true,
    },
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
