import type gsap from 'gsap';
import { draw, ghost } from '$lib/components/approach/drawIllustration';
import { drawOnScroll } from '$lib/actions/drawOnScroll';

type Options = {
	/** CSS selector for the hover area, matched from this element outward. Defaults to the element itself. */
	area?: string;
	/** Hover this long (ms) before drafting, so sweeping across a grid doesn't set them all off. */
	intent?: number;
	/** Playback speed relative to the scroll version. */
	speed?: number;
};

/**
 * Re-drafts the line illustration inside this element when its hover area is
 * hovered: it snaps to construction lines and the solids, red annotation and
 * callout draw back in. The drawing starts (and rests) complete, so touch
 * devices and anyone not hovering see the full illustration. A draft in
 * progress always finishes -- leaving and re-entering won't restart it.
 * Reduced motion: does nothing.
 *
 * Devices that can't hover (phones, tablets) get the scroll version instead:
 * the drawing drafts in once as it scrolls into view.
 */
export function drawOnHover(node: HTMLElement, options: Options = {}) {
	if (!window.matchMedia('(hover: hover)').matches) return drawOnScroll(node);

	const svg = node.querySelector('svg');
	if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const area = (options.area ? node.closest<HTMLElement>(options.area) : null) ?? node;
	const intent = options.intent ?? 120;
	const speed = options.speed ?? 1.5;

	let timer: ReturnType<typeof setTimeout> | undefined;
	let timeline: gsap.core.Timeline | undefined;

	function onEnter(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		clearTimeout(timer);
		timer = setTimeout(() => {
			if (timeline?.isActive()) return;
			ghost(svg!);
			timeline = draw(svg!).timeScale(speed);
		}, intent);
	}

	function onLeave() {
		clearTimeout(timer);
	}

	area.addEventListener('pointerenter', onEnter);
	area.addEventListener('pointerleave', onLeave);

	return {
		destroy() {
			clearTimeout(timer);
			timeline?.kill();
			area.removeEventListener('pointerenter', onEnter);
			area.removeEventListener('pointerleave', onLeave);
		}
	};
}
