import gsap from 'gsap';

// "Drafting" animation for the line illustrations (Approach stage, and the
// service drawings on the homepage and Expertise page).
//
// Each drawing has three kinds of marks:
//   - construction lines: grey dashed lines -- the plan, always visible
//   - solids: the built shapes (light, undashed strokes) -- traced in
//   - accents: anything red -- the dashed red annotation fades in, the red
//     callout line draws, and its square pops in last
//
// Off-centre drawings sit as a "ghost" (construction lines only); the one at
// the centre of the stage gets drawn in.

// Red accents: #E54646 on the dark Approach stage, #AA0000 on the tan service drawings.
const REDS = new Set(['#e54646', '#aa0000']);

type Parts = { solids: SVGGeometryElement[]; accentLines: SVGGeometryElement[]; accentDashed: SVGElement[]; markers: SVGElement[] };

const cache = new WeakMap<SVGSVGElement, Parts>();

function parts(svg: SVGSVGElement): Parts {
	const cached = cache.get(svg);
	if (cached) return cached;
	const result: Parts = { solids: [], accentLines: [], accentDashed: [], markers: [] };
	svg.querySelectorAll<SVGElement>('path, circle, rect, line, polyline, polygon').forEach((el) => {
		const stroke = (el.getAttribute('stroke') ?? '').toLowerCase();
		const fill = (el.getAttribute('fill') ?? '').toLowerCase();
		const dashed = el.hasAttribute('stroke-dasharray');
		const red = REDS.has(stroke) || REDS.has(fill);
		if (el.tagName === 'rect' && REDS.has(fill)) result.markers.push(el);
		else if (red && dashed) result.accentDashed.push(el);
		else if (red) result.accentLines.push(el as SVGGeometryElement);
		else if (!dashed && stroke && stroke !== 'none') result.solids.push(el as SVGGeometryElement);
		// everything else (grey dashed) is construction: left alone, always visible
	});
	cache.set(svg, result);
	return result;
}

function all(p: Parts) {
	return [...p.solids, ...p.accentLines, ...p.accentDashed, ...p.markers];
}

/** Construction lines only. Instant. */
export function ghost(svg: SVGSVGElement) {
	const p = parts(svg);
	gsap.killTweensOf(all(p));
	gsap.set(all(p), { opacity: 0, clearProps: 'strokeDasharray,strokeDashoffset,scale' });
}

/** Fully drawn, no motion (reduced motion / no JS fallback state). */
export function complete(svg: SVGSVGElement) {
	const p = parts(svg);
	gsap.killTweensOf(all(p));
	gsap.set(all(p), { opacity: 1, clearProps: 'strokeDasharray,strokeDashoffset,scale,fillOpacity' });
}

/** Draw the drawing in from its ghost state. */
export function draw(svg: SVGSVGElement) {
	const p = parts(svg);
	gsap.killTweensOf(all(p));

	const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

	// Solids: trace each stroke, fill settling in behind it.
	p.solids.forEach((el, i) => {
		const length = el.getTotalLength?.() || 1;
		tl.fromTo(
			el,
			{ opacity: 1, strokeDasharray: length, strokeDashoffset: length, fillOpacity: 0 },
			{
				strokeDashoffset: 0,
				fillOpacity: 1,
				duration: 0.7,
				clearProps: 'strokeDasharray,strokeDashoffset,fillOpacity'
			},
			i * 0.07
		);
	});

	const accentsAt = Math.max(0.35, p.solids.length * 0.07 + 0.25);

	// Red annotation: dashed outline fades in, callout line draws from its base.
	tl.fromTo(p.accentDashed, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' }, accentsAt);
	p.accentLines.forEach((el) => {
		const length = el.getTotalLength?.() || 1;
		tl.fromTo(
			el,
			{ opacity: 1, strokeDasharray: length, strokeDashoffset: length },
			{ strokeDashoffset: 0, duration: 0.45, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' },
			accentsAt + 0.1
		);
	});

	// Callout square pops in last.
	tl.fromTo(
		p.markers,
		{ opacity: 0, scale: 0, transformOrigin: '50% 50%' },
		{ opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)', clearProps: 'scale' },
		accentsAt + 0.45
	);

	return tl;
}

/** Fade the built parts back to the ghost as the drawing leaves the centre. */
export function undraw(svg: SVGSVGElement) {
	const p = parts(svg);
	gsap.killTweensOf(all(p));
	return gsap.to(all(p), {
		opacity: 0,
		duration: 0.35,
		ease: 'power1.out',
		onComplete: () => gsap.set(all(p), { clearProps: 'strokeDasharray,strokeDashoffset,scale' })
	});
}
