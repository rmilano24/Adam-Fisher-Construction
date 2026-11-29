import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'
import {SearchIcon} from '@sanity/icons/Search'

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
  groups: [{name: 'seo', title: 'SEO', icon: SearchIcon}],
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
    defineField({
      name: 'serviceAreas',
      title: 'Service areas',
      description:
        'Towns and neighborhoods Adam works in, most important first. Tells Google where the business serves (structured data) — list each place on its own line.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      group: 'seo',
    }),
    defineField({
      name: 'seo',
      title: 'Site-wide search defaults',
      description: 'Used on any page that doesn’t set its own search title, description or share image.',
      type: 'object',
      group: 'seo',
      options: {collapsible: false},
      fields: [
        defineField({
          name: 'siteName',
          title: 'Site name',
          description: 'Added to the end of page titles, e.g. "Projects | Adam Fisher Construction".',
          type: 'string',
          initialValue: 'Adam Fisher Construction',
        }),
        defineField({
          name: 'description',
          title: 'Default search description',
          type: 'text',
          rows: 3,
          validation: (rule) =>
            rule.max(160).warning('Over 160 characters — Google will likely cut the end off.'),
        }),
        defineField({
          name: 'image',
          title: 'Default share image',
          description:
            'Shown in link previews for pages without their own image. Cropped to 1200×630. Falls back to the homepage’s featured project photo.',
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})],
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
