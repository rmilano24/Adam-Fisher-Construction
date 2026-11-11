import {defineField, defineType} from 'sanity'
import {DoubleQuoteIcon} from '@sanity/icons/DoubleQuote'

/**
 * A standalone document (not nested in homePage) so testimonials can be
 * reused elsewhere later — e.g. a project detail page or a dedicated
 * testimonials index — without copy-pasting quotes.
 */
export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: DoubleQuoteIcon,
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'clientName',
      title: 'Client name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'clientLocation',
      title: 'Client location',
      description: 'e.g. "Soquel, CA"',
      type: 'string',
    }),
    defineField({
      name: 'projectSummary',
      title: 'Project summary',
      description: 'e.g. "Four new homes"',
      type: 'string',
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      initialValue: 5,
      validation: (rule) => rule.required().min(1).max(5).integer(),
    }),
  ],
  preview: {
    select: {title: 'clientName', subtitle: 'clientLocation'},
  },
})
