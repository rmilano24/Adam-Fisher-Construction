import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {CaseIcon} from '@sanity/icons/Case'
import {imageField} from '../shared/imageField'
import {PROJECT_CATEGORIES} from '../shared/projectCategories'

/**
 * One completed or in-progress project. Powers both the /projects grid
 * (via each project's `gallery`) and that project's own /projects/[slug]
 * detail page.
 */
export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: CaseIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      description: 'Controls which filter tab this project shows up under on the /projects grid.',
      type: 'string',
      options: {list: PROJECT_CATEGORIES, layout: 'dropdown'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'scopeLabel',
      title: 'Scope',
      description: 'A more specific description than the category (e.g. "Whole-home remodel").',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      description: 'Shown next to a status dot (e.g. "In progress", "Complete").',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      description: 'A one or two sentence project summary, shown on both the grid and the project page.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'size',
      title: 'Size',
      description: 'E.g. "1,800 sq ft".',
      type: 'string',
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      description: 'E.g. "11 months".',
      type: 'string',
    }),
    imageField('heroPhoto', 'Hero photo (shows on homepage hero section)', {
      recommendedWidth: 1920,
      recommendedHeight: 1000,
    }),
    defineField({
      name: 'challenge',
      title: 'The challenge',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'solution',
      title: 'The solution',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'servicesProvided',
      title: 'Services provided',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'gallery',
      title: 'Photo gallery',
      description: 'Shown on this project\'s page, and flattened together with every other project\'s gallery to build the /projects grid.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'galleryPhoto',
          fields: [
            defineField({
              name: 'room',
              title: 'Room / label',
              description: 'Short tag shown with the photo (e.g. "KITCHEN", "EXTERIOR").',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            imageField('photo', 'Photo', {required: false}),
          ],
          preview: {
            select: {title: 'room', media: 'photo'},
          },
        }),
      ],
    }),
    imageField('beforePhoto', 'Before photo', {
      required: false,
      recommendedWidth: 1600,
      recommendedHeight: 1000,
    }),
    imageField('afterPhoto', 'After photo', {
      required: false,
      recommendedWidth: 1600,
      recommendedHeight: 1000,
    }),
    defineField({
      name: 'testimonial',
      title: 'Homeowner testimonial',
      type: 'object',
      fields: [
        defineField({
          name: 'quote',
          title: 'Quote',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'homeownerName',
          title: 'Homeowner name',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'locationLine',
          title: 'Location line',
          description: 'E.g. "Santa Cruz, CA · Whole-home remodel".',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Search & sharing',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'scopeLabel', media: 'heroPhoto'},
  },
})
