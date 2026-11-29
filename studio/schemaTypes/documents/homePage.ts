import {defineArrayMember, defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'
import {HomeIcon} from '@sanity/icons/Home'

/**
 * Singleton for the "/" route. Enforced as a singleton via Structure, with
 * a fixed document ID of "homePage".
 */
export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'heroSection',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featuredProject',
      title: 'Featured project',
      description:
        "Used for the hero photo + callout on the homepage, and the featured callout at the top of the /projects grid. Picking a project here is the only place you need to set it — there's no separate flag to maintain on the project itself.",
      type: 'reference',
      to: [{type: 'project'}],
    }),
    defineField({
      name: 'companySection',
      title: 'Company teaser',
      type: 'companyTeaserSection',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'approachSection',
      title: 'Approach teaser',
      type: 'approachTeaserSection',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'expertiseSection',
      title: 'Expertise teaser',
      type: 'expertiseTeaserSection',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      description: 'Order here controls the slider order on the site.',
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
      return {title: 'Homepage'}
    },
  },
})
