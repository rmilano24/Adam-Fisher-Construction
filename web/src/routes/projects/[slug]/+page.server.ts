import { error } from '@sveltejs/kit';
import { projectQuery as query, type ProjectQueryResult } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { loadQuery } = locals.sanity;
	const initial = await loadQuery<ProjectQueryResult>(query, { slug: params.slug });

	if (!initial.data?.project) {
		error(404, 'Project not found');
	}

	return { query, params: { slug: params.slug }, options: { initial } };
};
