import { approachPageQuery as query, type ApproachPageQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<ApproachPageQueryResult>(query);
	return { query, options: { initial } };
};
