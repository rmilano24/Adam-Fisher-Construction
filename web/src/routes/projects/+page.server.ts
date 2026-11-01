import { projectsPageQuery as query, type ProjectsPageQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<ProjectsPageQueryResult>(query);
	return { query, options: { initial } };
};
