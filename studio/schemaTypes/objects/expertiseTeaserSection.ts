import {defineArrayMember, defineField, defineType} from 'sanity'
import {SERVICE_KEYS} from '../shared/serviceKeys'

/**
 * The "Expertise" tab list on the homepage. Only one tab is shown expanded
 * at a time (the `expanded` flag on each item) — the tabs aren't
 * click-to-switch yet on the frontend, so there should only ever be one
 * `expanded: true` item.
 */
export const expertiseTeaserSection = defineType({
  name: 'expertiseTeaserSection',
  title: 'Expertise teaser',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow label',
      type: 'string',
      initialValue: 'EXPERTISE',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'services',
      title: 'Service tabs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'expertiseTab',
          fields: [
            defineField({
              name: 'serviceKey',
              title: 'Icon / service key',
              type: 'string',
              options: {list: SERVICE_KEYS, layout: 'dropdown'},
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'tabLabel',
              title: 'Tab label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              description: 'Only shown when this tab is expanded.',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'scopeItems',
              title: 'Scope list',
              description: 'Only shown when this tab is expanded.',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
            }),
            defineField({
              name: 'cta',
              title: 'Call to action button',
              description: 'Only shown when this tab is expanded.',
              type: 'ctaButton',
            }),
            defineField({
              name: 'expanded',
              title: 'Expanded',
              description: 'Only one tab should be expanded at a time.',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {select: {title: 'tabLabel', subtitle: 'serviceKey'}},
        }),
      ],
      validation: (rule) =>
        rule
          .min(1)
          .custom((services: Array<{expanded?: boolean}> | undefined) => {
            const expandedCount = (services ?? []).filter((service) => service.expanded).length
            if (expandedCount > 1) return 'Only one tab can be expanded at a time.'
            return true
          }),
    }),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
