import {defineArrayMember, defineField, defineType} from 'sanity'
import {SERVICE_KEYS} from '../shared/serviceKeys'

/**
 * The "Expertise" section on the homepage: an intro, then one full-screen
 * card per service that stacks up as you scroll (with a tab row to jump
 * between them). The card illustration comes from the service key.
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
      title: 'Service cards',
      description:
        'One full-screen card per service, in this order. Drag to reorder. The illustration is picked automatically from the service type.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'expertiseTab',
          fields: [
            defineField({
              name: 'serviceKey',
              title: 'Service type',
              description: 'Sets the illustration and pre-fills the project type when someone clicks "Let\'s talk about this".',
              type: 'string',
              options: {list: SERVICE_KEYS, layout: 'dropdown'},
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'tabLabel',
              title: 'Title',
              description: 'Shown as the card heading and in the tab row.',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              description: 'One or two sentences under the heading.',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'scopeItems',
              title: 'Scope list',
              description: 'Short bullet lines (about three works best).',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
            }),
            defineField({
              name: 'cta',
              title: 'Button',
              description: 'E.g. "LET\'S TALK ABOUT THIS" set to open the contact form. Leave empty to hide the button.',
              type: 'ctaButton',
            }),
            defineField({
              name: 'expanded',
              title: 'Expanded',
              description: 'No longer used — every card is shown.',
              type: 'boolean',
              hidden: true,
            }),
          ],
          preview: {select: {title: 'tabLabel', subtitle: 'serviceKey'}},
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
