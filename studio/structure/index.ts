import type {StructureResolver} from 'sanity/structure'
import {HomeIcon} from '@sanity/icons/Home'
import {BookIcon} from '@sanity/icons/Book'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {SortIcon} from '@sanity/icons/Sort'
import {UsersIcon} from '@sanity/icons/Users'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {CogIcon} from '@sanity/icons/Cog'

const SINGLETON_TYPES = new Set([
  'homePage',
  'expertisePage',
  'projectsPage',
  'approachPage',
  'companyPage',
  'contactPage',
  'siteSettings',
])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Homepage')
        .icon(HomeIcon)
        .child(S.document().schemaType('homePage').documentId('homePage').title('Homepage')),
      S.listItem()
        .title('Expertise Page')
        .icon(BookIcon)
        .child(
          S.document()
            .schemaType('expertisePage')
            .documentId('expertisePage')
            .title('Expertise Page'),
        ),
      S.listItem()
        .title('Projects Page')
        .icon(ThLargeIcon)
        .child(
          S.document()
            .schemaType('projectsPage')
            .documentId('projectsPage')
            .title('Projects Page'),
        ),
      S.listItem()
        .title('Approach Page')
        .icon(SortIcon)
        .child(
          S.document()
            .schemaType('approachPage')
            .documentId('approachPage')
            .title('Approach Page'),
        ),
      S.listItem()
        .title('Company Page')
        .icon(UsersIcon)
        .child(
          S.document()
            .schemaType('companyPage')
            .documentId('companyPage')
            .title('Company Page'),
        ),
      S.listItem()
        .title('Contact Page')
        .icon(EnvelopeIcon)
        .child(
          S.document()
            .schemaType('contactPage')
            .documentId('contactPage')
            .title('Contact Page'),
        ),
      S.listItem()
        .title('Site Settings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings').title('Site Settings'),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !SINGLETON_TYPES.has(listItem.getId() as string),
      ),
    ])
