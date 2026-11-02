import { contactPageQuery as query, type ContactPageQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<ContactPageQueryResult>(query);
	return { query, options: { initial } };
};
