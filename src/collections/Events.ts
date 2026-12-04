import { slugField, type CollectionConfig } from 'payload'

export const Events: CollectionConfig = {
  slug: 'events',

  labels: {
    singular: 'Filmkveld',
    plural: 'Filmkvelder',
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
      name: 'description',
      type: 'textarea',
      label: 'Beskrivelse',
      required: true,
    },
    {
      name: 'date',
      type: 'date',
      label: 'Dato',
      required: true,
    },
    {
      name: 'time',
      type: 'text',
      label: 'Klokkeslett',
      admin: {
        placeholder: 'For eksempel 18:00',
      },
    },
    {
      name: 'location',
      type: 'text',
      label: 'Sted',
      admin: {
        placeholder: 'For eksempel Filmklubbens lokaler',
      },
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Bilde',
      relationTo: 'media',
    },
  ],
}
