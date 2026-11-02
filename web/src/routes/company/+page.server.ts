import { companyPageQuery as query, type CompanyPageQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<CompanyPageQueryResult>(query);
	return { query, options: { initial } };
};
