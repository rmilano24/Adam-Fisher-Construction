import {defineArrayMember, defineField, defineType} from 'sanity'
import {SERVICE_KEYS} from '../shared/serviceKeys'

/**
 * One card in the 2x3 service grid on the full /expertise page. Rendered by
 * `ServiceTile.svelte`, which pairs it with the hand-drawn icon matched by
 * `serviceKey` (see `ServiceIcon.svelte`).
 */
export const expertiseServiceTile = defineType({
  name: 'expertiseServiceTile',
  title: 'Service',
  type: 'object',
  fields: [
    defineField({
      name: 'serviceKey',
      title: 'Icon / service key',
      type: 'string',
      options: {list: SERVICE_KEYS, layout: 'dropdown'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category label',
      description: 'Short eyebrow label shown in the tile header and the page sub-nav (e.g. "GROUND UP").',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'navLabel',
      title: 'Sub-nav label',
      description: 'Shorter label for the page sub-nav tab. Falls back to the title if left blank.',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bullets',
      title: 'Scope list',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'category'},
  },
})
