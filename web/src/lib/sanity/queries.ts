import { groq } from '@sanity/sveltekit';

// Add real queries here once you've defined document types in studio/schemaTypes.
// This one is a connectivity smoke test — it works against any dataset.
export const latestDocumentsQuery = groq`*[!(_id in path("_.**"))] | order(_updatedAt desc)[0...10]{
  _id, _type, _updatedAt
}`;

export interface LatestDocument {
	_id: string;
	_type: string;
	_updatedAt: string;
}
