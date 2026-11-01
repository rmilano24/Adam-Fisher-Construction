import { expertisePageQuery as query, type ExpertisePageQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<ExpertisePageQueryResult>(query);
	return { query, options: { initial } };
};
