import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {EnvelopeIcon} from '@sanity/icons/Envelope'

/**
 * Singleton for the "/contact" route. Enforced as a singleton via
 * Structure, with a fixed document ID of "contactPage". Mirrors the
 * `homePage` singleton pattern.
 *
 * The office info panel (phone, email, office location, hours, license)
 * isn't modeled here — it reads from `siteSettings`, same as the footer and
 * hero strip, so that info only has to be entered once. The "you'll be
 * talking with" photo and role also aren't modeled here — they read the
 * first entry in `companyPage`'s leaders list, since it's the same person.
 */
export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow label',
      type: 'string',
      initialValue: 'CONTACT',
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
      name: 'projectTypes',
      title: 'Project type options',
      description: 'The quick-select chips in the "Project type" field of the form.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'nextSteps',
      title: 'What happens next',
      description: 'Shown as a numbered list in the sidebar. Numbers are assigned automatically from the order here.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'nextStep',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'body', title: 'Body', type: 'string', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'contactPersonIntro',
      title: 'Contact person intro',
      description: 'E.g. "You\'ll be talking with Adam." Shown above the photo at the bottom of the sidebar.',
      type: 'string',
      validation: (rule) => rule.required(),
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
      return {title: 'Contact Page'}
    },
  },
})
