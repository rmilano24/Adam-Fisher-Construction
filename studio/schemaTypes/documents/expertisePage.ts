import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {BookIcon} from '@sanity/icons/Book'
import {imageField} from '../shared/imageField'

/**
 * Singleton for the "/expertise" route. Enforced as a singleton via
 * Structure, with a fixed document ID of "expertisePage". Mirrors the
 * `homePage` singleton pattern.
 */
export const expertisePage = defineType({
  name: 'expertisePage',
  title: 'Expertise Page',
  type: 'document',
  icon: BookIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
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
      description: 'The intro copy next to the headline.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cta',
      title: 'Sub-nav call to action button',
      description: 'The "Start a project" button at the end of the page sub-nav.',
      type: 'ctaButton',
      validation: (rule) => rule.required(),
    }),
    imageField('photo', 'Full-bleed photo', {
      recommendedWidth: 1920,
      recommendedHeight: 800,
    }),
    defineField({
      name: 'overview',
      title: 'Overview',
      description: 'The card overlaid on the bottom-left of the photo.',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow label',
          type: 'string',
          initialValue: 'OVERVIEW',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'body',
          title: 'Body',
          type: 'text',
          rows: 4,
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'services',
      title: 'Service grid',
      description: 'Shown as a 3-column grid. Also drives the page sub-nav.',
      type: 'array',
      of: [defineArrayMember({type: 'expertiseServiceTile'})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      description:
        'The "Trusted by local homeowners" slider above the footer. Pick from the shared testimonials (the same ones the homepage uses); order here controls the slider order. Leave empty to hide the section.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'testimonial'}]})],
    }),
    defineField({
      name: 'seo',
      title: 'Search & sharing',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Expertise Page'}
    },
  },
})
