// The six Approach steps, in order. Shared by the homepage teaser and the
// /approach page so a step on one links to the same step on the other via
// /approach#<slug>. Both pages' steps are CMS arrays without stable keys,
// so position is what pairs them up.
export const APPROACH_STEP_SLUGS = [
	'vision',
	'budget',
	'design',
	'permitting',
	'construction',
	'walkthrough'
] as const;

export type ApproachStepSlug = (typeof APPROACH_STEP_SLUGS)[number];

// The first step is just /approach -- the same place the main nav goes.
export function approachStepHref(index: number): string {
	const slug = APPROACH_STEP_SLUGS[index];
	return index > 0 && slug ? `/approach#${slug}` : '/approach';
}
