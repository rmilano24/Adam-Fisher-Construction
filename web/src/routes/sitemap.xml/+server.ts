import { env } from '$env/dynamic/public';
import { groq } from '@sanity/sveltekit';
import { client } from '$lib/sanity/client';
import type { RequestHandler } from './$types';

// Every public page plus each project, with last-modified dates from Sanity.
// Pages or projects with "Hide from search engines" on are left out.
const sitemapQuery = groq`{
  "pages": *[_id in ["homePage", "expertisePage", "projectsPage", "approachPage", "companyPage", "contactPage"]]{_id, _updatedAt, "noIndex": seo.noIndex},
  "projects": *[_type == "project" && defined(slug.current)]{"slug": slug.current, _updatedAt, "noIndex": seo.noIndex}
}`;

const PAGE_PATHS: Record<string, string> = {
	homePage: '/',
	expertisePage: '/expertise',
	projectsPage: '/projects',
	approachPage: '/approach',
	companyPage: '/company',
	contactPage: '/contact'
};

type Entry = { _updatedAt: string; noIndex?: boolean };

export const GET: RequestHandler = async ({ url, setHeaders }) => {
	const siteUrl = (env.PUBLIC_SITE_URL || url.origin).replace(/\/$/, '');
	const data = await client
		.withConfig({ stega: false })
		.fetch<{ pages: (Entry & { _id: string })[]; projects: (Entry & { slug: string })[] }>(sitemapQuery);

	const urls = [
		...data.pages
			.filter((p) => !p.noIndex && PAGE_PATHS[p._id])
			.map((p) => ({ loc: PAGE_PATHS[p._id], lastmod: p._updatedAt })),
		...data.projects
			.filter((p) => !p.noIndex)
			.map((p) => ({ loc: `/projects/${encodeURIComponent(p.slug)}`, lastmod: p._updatedAt }))
	].sort((a, b) => a.loc.localeCompare(b.loc));

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map((u) => `  <url><loc>${siteUrl}${u.loc}</loc><lastmod>${u.lastmod.slice(0, 10)}</lastmod></url>`)
	.join('\n')}
</urlset>
`;

	setHeaders({ 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' });
	return new Response(body);
};
