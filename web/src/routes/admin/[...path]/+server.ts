import { dev } from '$app/environment';
import { redirect } from '@sveltejs/kit';
import { PUBLIC_SANITY_STUDIO_URL } from '$env/static/public';
import type { RequestHandler } from './$types';

// /admin (and anything under it, e.g. /admin/structure/project) sends editors
// to Sanity Studio: the local Studio in development, the hosted one in
// production. Works on whatever domain the site is served from.
const HOSTED_STUDIO = 'https://adamfisherconstruction-studio.netlify.app';

function studioBase() {
	if (dev) return PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333';
	// Never send production visitors to a localhost URL copied into the env.
	const configured = PUBLIC_SANITY_STUDIO_URL;
	return configured && !configured.includes('localhost') ? configured : HOSTED_STUDIO;
}

export const GET: RequestHandler = ({ params }) => {
	const base = studioBase().replace(/\/$/, '');
	// 302 (temporary) so browsers don't cache it forever if the Studio moves.
	redirect(302, params.path ? `${base}/${params.path}` : base);
};
