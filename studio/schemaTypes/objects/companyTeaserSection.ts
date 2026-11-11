import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageField} from '../shared/imageField'

/**
 * The "With Adam on every job..." section on the homepage, with a 2x2 grid
 * of highlight points. The grid is a fixed layout in the current design, so
 * `points` is locked to exactly 4 items.
 */
export const companyTeaserSection = defineType({
  name: 'companyTeaserSection',
  title: 'Company teaser',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow label',
      type: 'string',
      initialValue: 'COMPANY',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'statement',
      title: 'Statement',
      description: 'The large pull-quote style headline.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    imageField('portraitImage', 'Portrait photo', {
      recommendedWidth: 940,
      recommendedHeight: 1370,
    }),
    defineField({
      name: 'portraitCaption',
      title: 'Portrait caption',
      description: 'The name + role line under the portrait photo.',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'role',
          title: 'Role',
          description: 'e.g. "OWNER · CA LIC. #839308"',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'points',
      title: 'Highlight points',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'companyPoint',
          fields: [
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
          ],
          preview: {select: {title: 'title', subtitle: 'body'}},
        }),
      ],
      validation: (rule) =>
        rule.length(4).error('The homepage layout is a 2x2 grid — add exactly 4 points.'),
    }),
    defineField({
      name: 'cta',
      title: 'Call to action button',
      type: 'ctaButton',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'statement'},
  },
})
