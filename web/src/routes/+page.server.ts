import { homePageQuery as query, type HomePageQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<HomePageQueryResult>(query);
	return { query, options: { initial } };
};
