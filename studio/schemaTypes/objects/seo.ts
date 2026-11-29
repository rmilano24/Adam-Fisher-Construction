import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'

/**
 * Per-page search + social sharing overrides. Every field is optional: the
 * site falls back to the page's own content (headline, intro copy, hero
 * photo), then to the defaults in Site Settings → SEO.
 *
 * Add to a document with `defineField({name: 'seo', type: 'seo', group: 'seo'})`
 * and an `{name: 'seo', title: 'SEO'}` entry in its `groups`.
 */
export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  options: {collapsible: false},
  fields: [
    defineField({
      name: 'title',
      title: 'Search title',
      description:
        'The full title shown in Google results and browser tabs. Lead with what people search for and where — e.g. "Kitchen Remodels in Aptos, CA | Adam Fisher Construction". Aim for 60 characters or fewer.',
      type: 'string',
      validation: (rule) =>
        rule.max(60).warning('Over 60 characters — Google will likely cut the end off.'),
    }),
    defineField({
      name: 'description',
      title: 'Search description',
      description:
        'The snippet under the title in Google results, and the text in link previews. Mention the service, the area (Aptos, Capitola, Santa Cruz…) and a reason to click. Aim for 120–160 characters.',
      type: 'text',
      rows: 3,
      validation: (rule) => [
        rule.max(160).warning('Over 160 characters — Google will likely cut the end off.'),
        rule.min(50).warning('Under 50 characters — there’s room to say more.'),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Share image',
      description:
        'Shown when this page is shared in texts, email and social posts. Cropped to 1200×630 — use the hotspot to keep the subject in frame. Falls back to the page’s main photo.',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe the image.',
        }),
      ],
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      description: 'Keeps this page out of Google and the sitemap. Leave off for normal pages.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
