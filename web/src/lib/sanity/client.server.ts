import { env } from '$env/dynamic/private';
import { client } from '$lib/sanity/client';

// Read at runtime and optional: the dataset is public, so published content
// loads without a token. A Viewer token is only needed for draft previews.
// An *invalid* token makes every Sanity request 401, so leave it unset
// rather than set it to something stale.
export const serverClient = client.withConfig({
	token: env.SANITY_API_READ_TOKEN || undefined,
	useCdn: false,
	stega: true
});
