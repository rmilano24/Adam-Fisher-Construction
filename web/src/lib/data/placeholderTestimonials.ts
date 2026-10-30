import type { Testimonial } from '$lib/sanity/queries';

/**
 * Static fallback testimonials for pages that aren't wired to Sanity yet
 * (currently just /approach). The homepage pulls the real list from the
 * `homePage` document in Sanity instead — see +page.server.ts.
 *
 * Only the first entry is real content (from the original Paper design);
 * the rest are placeholders in the same voice until real client
 * testimonials come in.
 */
export const placeholderTestimonials: Testimonial[] = [
	{
		_id: 'placeholder-1',
		quote:
			'Adam helped me build 4 homes in Soquel. He was very knowledgeable with all aspects of construction, did a great job helping me with the build-outs, and was there whenever I needed him.',
		clientName: 'Paul Delmonte',
		clientLocation: 'Soquel, CA',
		projectSummary: 'Four new homes',
		rating: 5
	},
	{
		_id: 'placeholder-2',
		quote:
			"Our kitchen remodel was finished on budget and ahead of schedule. Adam's crew treated our house like their own — clean, careful and quick to answer questions.",
		clientName: 'Maria Reyes',
		clientLocation: 'Capitola, CA',
		projectSummary: 'Kitchen remodel',
		rating: 5
	},
	{
		_id: 'placeholder-3',
		quote:
			'We needed an ADU for my parents and had no idea where to start. Adam walked us through permitting, design and build without a single surprise along the way.',
		clientName: 'Tom & Linda Hayes',
		clientLocation: 'Aptos, CA',
		projectSummary: 'ADU addition',
		rating: 5
	},
	{
		_id: 'placeholder-4',
		quote:
			"Careful, honest, and genuinely good at the craft. Our whole-home remodel is exactly what we pictured, and Adam's updates kept us in the loop every week.",
		clientName: 'James Whitfield',
		clientLocation: 'Santa Cruz, CA',
		projectSummary: 'Whole-home remodel',
		rating: 5
	},
	{
		_id: 'placeholder-5',
		quote:
			"From the first walkthrough to the final nail, this was the smoothest build we've been part of. Our new deck and addition get compliments constantly.",
		clientName: 'Carla Nguyen',
		clientLocation: 'Scotts Valley, CA',
		projectSummary: 'Deck + addition',
		rating: 5
	}
];
