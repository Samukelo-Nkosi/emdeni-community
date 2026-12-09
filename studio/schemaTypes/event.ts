import { CalendarIcon } from '@sanity/icons/Calendar'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'summary', type: 'text', rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: 'startsAt', title: 'Start date and time', type: 'datetime', validation: (rule) => rule.required() }),
    defineField({ name: 'endsAt', title: 'End date and time', type: 'datetime' }),
    defineField({ name: 'venue', title: 'Venue or area', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'participationDetails', title: 'How to participate', type: 'text', rows: 3 }),
    defineField({ name: 'registrationUrl', title: 'Registration link', type: 'url' }),
    defineField({
      name: 'mainImage',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string', validation: (rule) => rule.required() })],
    }),
    defineField({ name: 'body', type: 'array', of: [defineArrayMember({ type: 'block' })] }),
  ],
  preview: { select: { title: 'title', subtitle: 'startsAt', media: 'mainImage' } },
})