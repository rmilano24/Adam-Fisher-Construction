import { env } from '$env/dynamic/public';
import { serverClient } from '$lib/sanity/client.server';
import { siteSeoQuery, type SiteSeo } from '$lib/sanity/queries';
import type { LayoutServerLoad } from './$types';

// Search defaults + business details for <Seo> and the footer on every page.
// Fetched with stega off: these strings go into <title>/<meta>, which must
// never carry Visual Editing's invisible markers. Uses the uncached API (like
// the page queries) so a Site Settings change shows up on the next load
// instead of lagging behind the rest of the page while the CDN catches up.
const seoClient = serverClient.withConfig({ stega: false });

export const load: LayoutServerLoad = async (event) => {
	const { previewEnabled } = event.locals.sanity;
	const siteSeo = await seoClient.fetch<SiteSeo | null>(siteSeoQuery).catch(() => null);

	// Canonical links and share URLs use PUBLIC_SITE_URL when set (the real
	// domain, so deploy previews don't compete with it in search), otherwise
	// whatever host served the request.
	const siteUrl = (env.PUBLIC_SITE_URL || event.url.origin).replace(/\/$/, '');

	return { previewEnabled, siteSeo: siteSeo ?? {}, siteUrl };
};
