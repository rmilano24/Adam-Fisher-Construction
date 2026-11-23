import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

export interface HighlightMarkerRevealOptions {
	direction?: 'left' | 'right' | 'up' | 'down';
	scrollStart?: string;
	stagger?: number;
	staggerStart?: 'start' | 'end';
	// Manual mode: when set, the reveal ignores scroll position and plays each
	// time this flips to true instead (e.g. headings stacked in the same spot that
	// take turns being shown, like the Approach page's pinned steps).
	active?: boolean;
}

const DIRECTION_MAP = {
	right: { prop: 'scaleX', origin: 'right center' },
	left: { prop: 'scaleX', origin: 'left center' },
	up: { prop: 'scaleY', origin: 'center top' },
	down: { prop: 'scaleY', origin: 'center bottom' }
} as const;

// Scroll-triggered "highlight marker" text reveal: a bar the same color as the
// text covers each line, then wipes away on scroll to uncover it. Bar color
// is read from the element's own computed text color, not a fixed theme, so
// it always matches whatever text-* class the heading already uses.
export function highlightMarkerReveal(node: HTMLElement, options: HighlightMarkerRevealOptions = {}) {
	let split: SplitText | undefined;
	let timeline: gsap.core.Timeline | undefined;
	let trigger: ScrollTrigger | undefined;
	const manual = options.active !== undefined;
	let active = options.active ?? false;

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	// Some headings have a duplicate markup for a different breakpoint (one
	// hidden via display:none at a time). SplitText can't measure lines on a
	// display:none element, so a hidden instance just stays plainly visible
	// instead of attempting to split/animate.
	const shouldAnimate = !prefersReducedMotion && node.offsetParent !== null;

	// Hide synchronously, right away -- waiting until fonts.ready (inside
	// setup) let the text flash fully visible first and then vanish right
	// before the reveal played, which read as a jump/flicker.
	if (shouldAnimate) {
		node.style.visibility = 'hidden';
	}

	function setup() {
		if (!shouldAnimate) return;

		gsap.registerPlugin(ScrollTrigger, SplitText);

		const direction = options.direction ?? 'right';
		const scrollStart = options.scrollStart ?? 'top 90%';
		const staggerOffset = (options.stagger ?? 100) / 1000;
		const staggerStart = options.staggerStart ?? 'start';
		const dirConfig = DIRECTION_MAP[direction];
		const color = getComputedStyle(node).color;

		split = SplitText.create(node, {
			type: 'lines',
			linesClass: 'highlight-marker-line',
			autoSplit: true,
			onSplit(self) {
				timeline?.kill();
				trigger?.kill();
				node.querySelectorAll('.highlight-marker-bar').forEach((bar) => bar.remove());
				node.querySelectorAll('.highlight-marker-break').forEach((br) => br.remove());

				const lines = self.lines;
				const tl = gsap.timeline({ paused: true });

				lines.forEach((line, i) => {
					// No overflow:hidden here. This heading's custom line-height is
					// tighter than this font's actual descender depth, so clipping to
					// the line's own box cut off g/y descenders and s/o overshoot --
					// true whether or not the line had a negative margin. Toggling
					// overflow back to visible after each reveal (a previous attempt
					// at this) avoided the clip but caused a layout recalc right when
					// each bar finished, which read as jumpy letters. Simplest fix:
					// never clip at all, and give the bar some extra vertical reach
					// (generous enough for descenders on most fonts) so it still
					// fully masks the text while covering it.
					gsap.set(line, {
						position: 'relative',
						display: 'inline-block'
					});

					const bar = document.createElement('div');
					bar.className = 'highlight-marker-bar';
					Object.assign(bar.style, {
						position: 'absolute',
						inset: '-0.25em 0px',
						zIndex: '1',
						pointerEvents: 'none',
						backgroundColor: color,
						transformOrigin: dirConfig.origin
					});
					line.appendChild(bar);

					// SplitText's lines default to display:block, which stacks each
					// line on its own row for free. Overriding that to inline-block
					// (above) so the bar shrink-wraps to the text loses that: there's
					// no whitespace between adjacent line divs in the DOM, so two
					// short lines that happen to fit side-by-side at the current
					// width render on the same row with no gap -- "deliveringexcellence.".
					// A hard break after each line guarantees the stack regardless.
					const lineBreak = document.createElement('br');
					lineBreak.className = 'highlight-marker-break';
					lineBreak.setAttribute('aria-hidden', 'true');
					line.after(lineBreak);

					const staggerIndex = staggerStart === 'end' ? lines.length - 1 - i : i;
					tl.to(
						bar,
						{ [dirConfig.prop]: 0, duration: 0.6, ease: 'power3.inOut' },
						staggerIndex * staggerOffset
					);
				});

				gsap.set(node, { autoAlpha: 1 });

				timeline = tl;

				if (manual) {
					if (active) tl.play();
					return;
				}

				trigger = ScrollTrigger.create({
					trigger: node,
					start: scrollStart,
					once: true,
					onEnter: () => tl.play()
				});
			}
		});
	}

	document.fonts.ready.then(setup);

	return {
		update(next: HighlightMarkerRevealOptions = {}) {
			if (!manual) return;
			const wasActive = active;
			active = next.active ?? false;
			// Re-cover and replay on each activation. Deactivating leaves it revealed
			// so it doesn't flash bars over the text while it fades out.
			if (active && !wasActive) timeline?.restart();
		},
		destroy() {
			timeline?.kill();
			trigger?.kill();
			split?.revert();
			node.querySelectorAll('.highlight-marker-bar').forEach((bar) => bar.remove());
		}
	};
}
