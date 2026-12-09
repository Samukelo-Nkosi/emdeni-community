import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroHeading',
      title: 'Hero heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroDescription',
      title: 'Hero description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'heroImage',
      title: 'Community photo',
      description: 'Use a photo approved for publication by the people shown.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'introduction',
      title: 'Community introduction',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'actionLabel',
      title: 'Primary action label',
      type: 'string',
    }),
    defineField({
      name: 'actionUrl',
      title: 'Primary action URL',
      type: 'url',
    }),
  ],
})