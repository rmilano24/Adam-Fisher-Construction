import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {SortIcon} from '@sanity/icons/Sort'
import {imageField} from '../shared/imageField'

/**
 * Singleton for the "/approach" route. Enforced as a singleton via
 * Structure, with a fixed document ID of "approachPage". Mirrors the
 * `homePage` singleton pattern.
 *
 * The "SINCE {year}" badge above the statement isn't modeled here — the
 * frontend reads `siteSettings.foundedYear` instead, so that number only
 * has to be entered once.
 */
export const approachPage = defineType({
  name: 'approachPage',
  title: 'Approach Page',
  type: 'document',
  icon: SortIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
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
      description: 'The intro copy next to the headline.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'statement',
      title: 'Statement',
      description: 'The larger paragraph below the header.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    imageField('backgroundImage', 'Pinned photo', {
      recommendedWidth: 1600,
      recommendedHeight: 2000,
    }),
    defineField({
      name: 'steps',
      title: 'Process steps',
      description:
        'Shown as the 6 steps of the dark pinned horizontal-scroll stage on /approach, in this order. Exactly 6 required -- each position is paired with one of 6 fixed hand-drawn illustrations (Vision/Budget/Design/Permitting/Construction/Walkthrough) in ApproachStage.svelte, matched by position rather than by field.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'processStep',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'tagline',
              title: 'Tagline',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'body',
              title: 'Body',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'active',
              title: 'Active',
              description: 'Highlights this step and drives the photo badge. Only one step should be active at a time.',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'tagline'}},
        }),
      ],
      validation: (rule) =>
        rule
          .length(6)
          .error('Add exactly 6 steps -- the dark stage has a fixed set of 6 illustrations.')
          .custom((steps: Array<{active?: boolean}> | undefined) => {
            const activeCount = (steps ?? []).filter((step) => step.active).length
            if (activeCount > 1) return 'Only one step can be active at a time.'
            return true
          }),
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      description: 'Order here controls the slider order on the page.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'testimonial'}]})],
      validation: (rule) => rule.min(1),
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
      return {title: 'Approach Page'}
    },
  },
})
