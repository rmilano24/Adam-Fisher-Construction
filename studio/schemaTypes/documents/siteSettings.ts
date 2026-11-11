import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

/**
 * Singleton for company-wide info reused across the site (the hero's
 * license/based/est/phone strip, the footer contact block, etc). Enforced
 * as a singleton via Structure, with a fixed document ID of "siteSettings".
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'officeLocation',
      title: 'Office location',
      description: 'e.g. "Aptos, California"',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'hours',
      title: 'Hours',
      description: 'e.g. "Mon–Fri · 7am–4pm"',
      type: 'string',
    }),
    defineField({
      name: 'serviceAreaLabel',
      title: 'Service area',
      description: 'e.g. "Serving Aptos, Santa Cruz and surrounding communities"',
      type: 'string',
    }),
    defineField({
      name: 'licenseNumber',
      title: 'License number',
      description: 'e.g. "CA #839308"',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'foundedYear',
      title: 'Founded year',
      type: 'number',
      validation: (rule) => rule.required().min(1900).max(new Date().getFullYear()),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'LinkedIn', value: 'linkedin'},
                  {title: 'YouTube', value: 'youtube'},
                  {title: 'TikTok', value: 'tiktok'},
                  {title: 'Other', value: 'other'},
                ],
                layout: 'dropdown',
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'platform', subtitle: 'url'}},
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Site Settings'}
    },
  },
})
