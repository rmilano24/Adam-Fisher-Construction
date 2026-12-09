import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {imageField} from '../shared/imageField'
import {PROJECT_CATEGORIES, PROJECT_STATUSES} from '../shared/projectCategories'

/**
 * Singleton for the "/projects" route's page-level copy. The featured
 * callout and each project's detail page are driven by `project` documents
 * (see `project.ts`) — but the photo grid below the featured callout is
 * just a general-purpose photo wall, not tied to any specific project, so
 * it's modeled here instead.
 */
export const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects Page',
  type: 'document',
  icon: ThLargeIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow label',
      type: 'string',
      initialValue: 'PROJECTS',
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
      name: 'galleryPhotos',
      title: 'Photo grid',
      description:
        'General portfolio photos, not tied to a specific project. Drag to reorder: photos near the top show first on the site. Click a photo to change its tab (In progress / Completed), or use its menu to remove it.',
      type: 'array',
      // Thumbnail grid instead of a long list: far easier to scan and drag
      // around with hundreds of photos.
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          type: 'object',
          name: 'gridPhoto',
          fields: [
            imageField('photo', 'Photo', {recommendedWidth: 1200, recommendedHeight: 1500}),
            defineField({
              name: 'caption',
              title: 'Caption',
              description: 'Optional label shown under the photo (e.g. "Custom tile work").',
              type: 'string',
            }),
            defineField({
              name: 'room',
              title: 'Room / label',
              description:
                'Optional short tag shown next to the caption and in the lightbox (e.g. "Bath", "Ceiling", "Stair"). Displays in capitals.',
              type: 'string',
              validation: (rule) => rule.max(20).warning('Keep it short — one or two words.'),
            }),
            defineField({
              name: 'category',
              title: 'Category',
              description:
                'Controls which filter tab this photo shows up under. The page currently shows only the "In progress" and "Completed" tabs.',
              type: 'string',
              options: {list: [...PROJECT_STATUSES, ...PROJECT_CATEGORIES], layout: 'dropdown'},
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {title: 'caption', room: 'room', category: 'category', media: 'photo'},
            prepare({title, room, category, media}) {
              return {
                title: title || 'Untitled photo',
                subtitle: [room, category].filter(Boolean).join(' · '),
                media,
              }
            },
          },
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
    prepare() {
      return {title: 'Projects Page'}
    },
  },
})
