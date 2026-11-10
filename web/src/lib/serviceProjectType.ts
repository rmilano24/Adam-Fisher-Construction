import type { ServiceKey } from '$lib/sanity/queries';
import type { ProjectType } from '$lib/components/ContactDrawer.svelte';

// Maps each service to the closest "Let's talk" project-type chip, so
// clicking through to the drawer opens it with that chip preselected.
// General Contracting has no clean match among the chips, so it's left
// unmapped -- the drawer just opens with nothing preselected for it.
export const projectTypeByServiceKey: Partial<Record<ServiceKey, ProjectType>> = {
	'new-construction': 'New home',
	'additions-adus': 'Addition / ADU',
	'renovations-remodels': 'Remodel',
	'windows-siding': 'Windows / Siding',
	'decks-outdoor-living': 'Deck / Outdoor'
};
