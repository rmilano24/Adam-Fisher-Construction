// Read at runtime so the secret token is never required (or inlined) at build time.
import { env } from '$env/dynamic/private';
import { client } from '$lib/sanity/client';

export const serverClient = client.withConfig({
	token: env.SANITY_API_READ_TOKEN || undefined,
	useCdn: false,
	stega: true
});
