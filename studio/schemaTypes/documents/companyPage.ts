import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {UsersIcon} from '@sanity/icons/Users'
import {imageField} from '../shared/imageField'

/**
 * Singleton for the "/company" route. Enforced as a singleton via
 * Structure, with a fixed document ID of "companyPage". Mirrors the
 * `homePage` singleton pattern.
 *
 * The photo + caption in the "About" section reuses the first entry in
 * `leaders` rather than a separate field, since both are the same person
 * (the owner) shown twice on the page — see Leadership below.
 */
export const companyPage = defineType({
  name: 'companyPage',
  title: 'Company Page',
  type: 'document',
  icon: UsersIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow label',
      type: 'string',
      initialValue: 'COMPANY',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'locationLabel',
      title: 'Location label',
      description: 'E.g. "Aptos, CA · Santa Cruz County".',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aboutStatement',
      title: 'About — lead statement',
      description: 'The large opening sentence in the About section.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aboutParagraphs',
      title: 'About — paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 3})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'principles',
      title: "Adam's principles",
      description: 'Shown as a fixed 2x2 grid — exactly 4 required.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'principle',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 2, validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
      validation: (rule) => rule.length(4).error('Add exactly 4 principles — the layout is a fixed 2x2 grid.'),
    }),
    defineField({
      name: 'leaders',
      title: 'Leadership',
      description: 'The first leader listed also appears as the photo and caption in the About section above.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'leader',
          fields: [
            defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'role', title: 'Role', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'showBio',
              title: 'Show bio',
              description:
                'When off, the card shows only the photo, name and role: no bio text, no "Read bio" link, and this person is left out of the bio popup. The bio fields below are kept for later.',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({
              name: 'bio',
              title: 'Bio — intro paragraph',
              description: 'Shown on the Company page and as the lead paragraph in the bio modal.',
              type: 'text',
              rows: 3,
              // Only needed while the bio is showing.
              validation: (rule) =>
                rule.custom((value, context) => {
                  const parent = context.parent as {showBio?: boolean} | undefined
                  return parent?.showBio === false || value ? true : 'Required while "Show bio" is on.'
                }),
            }),
            defineField({
              name: 'bioSecondary',
              title: 'Bio — second paragraph',
              description: 'Optional. Shown only in the "Read bio" modal, below the intro paragraph.',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'basedIn',
              title: 'Based in',
              description: 'Optional. Shown in the bio modal, e.g. "Aptos, CA".',
              type: 'string',
            }),
            defineField({
              name: 'yearsInTrades',
              title: 'Years in the trades',
              description: 'Optional. Shown in the bio modal, e.g. "20+ years".',
              type: 'string',
            }),
            defineField({
              name: 'builds',
              title: 'Builds',
              description: 'Optional. Shown in the bio modal, e.g. "Decks, renovations, additions, ADUs, new construction".',
              type: 'string',
            }),
            imageField('photo', 'Headshot', {required: false, recommendedWidth: 900, recommendedHeight: 1100}),
            {
              ...imageField('bioPhoto', 'Bio photo', {required: false, recommendedWidth: 1080, recommendedHeight: 1400}),
              description:
                'Optional. A casual or candid photo shown in the bio popup (the headshot stays on the card). Falls back to the headshot if empty. Recommended size: 1080×1400px or larger. Keep the file under 1MB.',
            },
          ],
          preview: {
            select: {title: 'name', role: 'role', showBio: 'showBio', media: 'photo'},
            prepare: ({title, role, showBio, media}) => ({
              title,
              subtitle: showBio === false ? `${role} · bio hidden` : role,
              media,
            }),
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'teamHeadline',
      title: 'Team section — headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'teamDescription',
      title: 'Team section — description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'teamPhotos',
      title: 'Team photos',
      description: 'Crew and trade-partner photos shown in the grid below the team section intro.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'teamPhoto',
          fields: [
            imageField('photo', 'Photo', {recommendedWidth: 1200, recommendedHeight: 900}),
            defineField({
              name: 'caption',
              title: 'Caption',
              description: 'E.g. "Jack · Framing" or "ABC Electric · Trade partner".',
              type: 'string',
            }),
          ],
          preview: {select: {title: 'caption', media: 'photo'}},
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'values',
      title: 'Our values',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'companyValue',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 2, validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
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
      return {title: 'Company Page'}
    },
  },
})
