import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageField} from '../shared/imageField'

/**
 * The "How we build" section on the homepage — a photo card plus a timeline.
 * The timeline columns grow to fill the available width based on how many
 * `steps` are added, capped at 6.
 */
export const approachTeaserSection = defineType({
  name: 'approachTeaserSection',
  title: 'Approach teaser',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow label',
      type: 'string',
      initialValue: 'APPROACH',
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
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    imageField('backgroundImage', 'Background photo', {
      recommendedWidth: 2400,
      recommendedHeight: 1600,
    }),
    defineField({
      name: 'cta',
      title: 'Call to action button',
      type: 'ctaButton',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'steps',
      title: 'Timeline steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'approachStep',
          fields: [
            defineField({
              name: 'label',
              title: 'Timeline label',
              description: 'e.g. "WK 0", "COUNTY", "ON SITE"',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'body',
              title: 'Body',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'highlighted',
              title: 'Highlighted',
              description: 'Shows this step in the signal-red accent color.',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'label'}},
        }),
      ],
      validation: (rule) =>
        rule
          .min(1)
          .max(6)
          .error('Add 1 to 6 steps — the timeline grows to fit however many you add.'),
    }),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
