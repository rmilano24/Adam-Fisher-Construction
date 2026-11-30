import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '3w4fnh9m',
    dataset: 'production'
  },
  deployment: {
    /**
     * Off: the Studio is self-hosted on Netlify, so it's built from the
     * versions pinned in package.json (auto-updates load Sanity's code from
     * its CDN at runtime, which is meant for `sanity deploy` hosting).
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: false,
  },
})
