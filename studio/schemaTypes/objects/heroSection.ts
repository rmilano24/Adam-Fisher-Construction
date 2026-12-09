import {defineField, defineType} from 'sanity'
import {imageField} from '../shared/imageField'

/**
 * The full-viewport hero at the top of the homepage. The small
 * license/location/founded/phone strip under the headline is NOT modeled
 * here — it reads from the `siteSettings` singleton so that info only has
 * to be entered once and stays consistent with the footer.
 *
 * The hero photo is `photo` below. If it's left empty, the hero falls back
 * to the featured project's own hero photo. The featured-project callout
 * still reads the featured `project` document.
 */
export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero',
  type: 'object',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    {
      ...imageField('photo', 'Photo', {required: false, recommendedWidth: 2400, recommendedHeight: 2000}),
      description:
        'The large photo beside the headline. Recommended 2400×2000px, under 1MB. Leave empty to use the featured project’s photo.',
    },
    defineField({
      name: 'cta',
      title: 'Call to action button',
      type: 'ctaButton',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
