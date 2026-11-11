import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

/**
 * Reused anywhere the site shows a labeled button/link (hero CTA, section
 * "view more" buttons, etc). Kept as plain label + href rather than a
 * resolved internal reference since the site doesn't have a generic "page"
 * document type yet — revisit once it does.
 *
 * `actionType` lets editors choose between linking to a page and opening the
 * site's contact drawer in place, without needing a schema change later if a
 * given button's behavior changes. Only the frontend usages that explicitly
 * check for `actionType === 'drawer'` actually open the drawer — others
 * ignore the field and keep linking.
 */
export const ctaButton = defineType({
  name: 'ctaButton',
  title: 'Call to action',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'actionType',
      title: 'Action',
      type: 'string',
      options: {
        list: [
          {title: 'Link to a page', value: 'link'},
          {title: 'Open the contact drawer', value: 'drawer'},
        ],
        layout: 'radio',
      },
      initialValue: 'link',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'A relative path (e.g. "/contact") or a full URL.',
      hidden: ({parent}) => parent?.actionType === 'drawer',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {actionType?: string} | undefined
          if (parent?.actionType === 'drawer') return true
          return value ? true : 'Required when the action is "Link to a page".'
        }),
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href', actionType: 'actionType'},
    prepare({title, subtitle, actionType}) {
      return {
        title,
        subtitle: actionType === 'drawer' ? 'Opens the contact drawer' : subtitle,
      }
    },
  },
})
