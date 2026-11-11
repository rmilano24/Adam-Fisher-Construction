import {defineField, defineType} from 'sanity'

/**
 * The full-viewport hero at the top of the homepage. The small
 * license/location/founded/phone strip under the headline is NOT modeled
 * here — it reads from the `siteSettings` singleton so that info only has
 * to be entered once and stays consistent with the footer.
 *
 * The background photo and the featured-project callout in the hero photo
 * also aren't modeled here — they read whichever `project` document has
 * `featured` set to true (that project's own hero photo), the same flag
 * that drives the featured callout on /projects, so a project only has to
 * be marked featured — and get a photo — in one place.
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
