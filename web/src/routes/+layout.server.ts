import { env } from '$env/dynamic/public';
import { client } from '$lib/sanity/client';
import { siteSeoQuery, type SiteSeo } from '$lib/sanity/queries';
import type { LayoutServerLoad } from './$types';

// Search defaults + business details for <Seo> on every page. Fetched with
// stega off: these strings go into <title>/<meta>, which must never carry
// Visual Editing's invisible markers.
const seoClient = client.withConfig({ stega: false });

export const load: LayoutServerLoad = async (event) => {
	const { previewEnabled } = event.locals.sanity;
	const siteSeo = await seoClient.fetch<SiteSeo | null>(siteSeoQuery).catch(() => null);

	// Canonical links and share URLs use PUBLIC_SITE_URL when set (the real
	// domain, so deploy previews don't compete with it in search), otherwise
	// whatever host served the request.
	const siteUrl = (env.PUBLIC_SITE_URL || event.url.origin).replace(/\/$/, '');

	return { previewEnabled, siteSeo: siteSeo ?? {}, siteUrl };
};
