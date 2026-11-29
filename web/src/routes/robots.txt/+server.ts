import { env } from '$env/dynamic/public';
import type { RequestHandler } from './$types';

// Allow everything and point crawlers at the sitemap. A route rather than a
// static file because the sitemap line needs the site's full URL.
export const GET: RequestHandler = ({ url }) => {
	const siteUrl = (env.PUBLIC_SITE_URL || url.origin).replace(/\/$/, '');
	return new Response(`User-agent: *\nAllow: /\n\n# Plain-language summary for AI assistants: ${siteUrl}/llms.txt\nSitemap: ${siteUrl}/sitemap.xml\n`, {
		headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'public, max-age=3600' }
	});
};
