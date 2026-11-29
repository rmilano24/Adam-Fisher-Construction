import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { draw, ghost } from '$lib/components/approach/drawIllustration';

type Options = {
	/** ScrollTrigger start position for the wrapper, e.g. "top 75%". */
	start?: string;
	/** Seconds to wait before drawing -- for staggering a row of drawings. */
	delay?: number;
};

/**
 * Drafts in the line illustration inside this element once, the first time it
 * scrolls into view (construction lines show first; solids trace in; the red
 * callout lands last). Unlike the Approach stage, it never un-draws.
 * Reduced motion: leaves the drawing as-is, fully drawn.
 */
export function drawOnScroll(node: HTMLElement, options: Options = {}) {
	const svg = node.querySelector('svg');
	if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	gsap.registerPlugin(ScrollTrigger);
	ghost(svg);

	let timeline: gsap.core.Timeline | undefined;
	const trigger = ScrollTrigger.create({
		trigger: node,
		start: options.start ?? 'top 75%',
		once: true,
		onEnter: () => {
			timeline = draw(svg).delay(options.delay ?? 0);
		}
	});

	return {
		destroy() {
			trigger.kill();
			timeline?.kill();
		}
	};
}
