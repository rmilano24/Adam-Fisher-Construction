<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import ScrollTrigger from 'gsap/ScrollTrigger';
	import ApproachIllustration, { type ApproachStepIcon } from './ApproachIllustration.svelte';
	import ScrollRuler from './ScrollRuler.svelte';
	import { draw, ghost, undraw, complete } from './drawIllustration';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import type { Snippet } from 'svelte';
	import type { ApproachPageStep } from '$lib/sanity/queries';
	import { APPROACH_STEP_SLUGS } from '$lib/approachSteps';
	import { smoothScroll } from '$lib/smoothScroll';
	import { replaceState } from '$app/navigation';

	// `header` (the site Nav) renders inside the pinned block so it stays
	// visible for the whole horizontal scroll instead of scrolling away.
	let { steps, header }: { steps: ApproachPageStep[]; header?: Snippet } = $props();

	// Fixed order matching the ground ruler's 6 labels and the hand-drawn
	// illustration set -- steps are a CMS array, not individually keyed, so
	// position is the only stable way to pair a step with its drawing.
	const icons: ApproachStepIcon[] = [
		'vision',
		'budget',
		'design',
		'permitting',
		'construction',
		'walkthrough'
	];

	// Neighbours of the active drawing: Paper fades them to ~22% and draws
	// them at 560px vs the active one's 700px.
	const NEIGHBOR_OPACITY = 0.22;
	const NEIGHBOR_SCALE = 0.8;

	let pinEl: HTMLElement;
	let wrapperEl: HTMLElement;
	let trackEl: HTMLElement;
	let slotEls: HTMLElement[] = $state([]);
	let activeIndex = $state(0);
	let position = $state(0);
	// URL syncing waits until any deep-link jump has landed, so it can't wipe
	// the incoming #step before we've read and acted on it.
	let urlSyncReady = $state(false);

	function applyProgress(p: number) {
		// Slot spacing comes from the --slot CSS var (a % of the stage width)
		// so the breakpoint-specific spacing lives in one place, the markup.
		const slot = parseFloat(getComputedStyle(wrapperEl).getPropertyValue('--slot')) || 41;
		gsap.set(trackEl, { xPercent: -p * slot });
		slotEls.forEach((el, i) => {
			const d = Math.min(Math.abs(i - p), 1.5);
			const t = Math.min(d, 1);
			el.style.opacity = String(d > 1.4 ? 0 : 1 - t * (1 - NEIGHBOR_OPACITY));
			el.style.transform = `translate(-50%, -50%) scale(${1 - t * (1 - NEIGHBOR_SCALE)})`;
		});
	}

	// Pinned for (steps - 1) viewport-heights of scroll. Scroll progress drives
	// a continuous "position" p from 0 to steps-1: the illustration strip
	// slides by p slots and each drawing's opacity/scale follows its distance
	// from p, while the copy and ghost number crossfade on the rounded step.
	// Drafting animation: the drawing at the centre of the stage is drawn in;
	// the rest sit as ghosts (construction lines only). See drawIllustration.ts.
	let drawnIndex = -1;
	let reduceMotion = false;

	function svgAt(i: number) {
		return slotEls[i]?.querySelector('svg') ?? null;
	}

	function setDrawn(i: number) {
		if (reduceMotion || i === drawnIndex) return;
		const previous = svgAt(drawnIndex);
		if (previous) undraw(previous);
		const next = svgAt(i);
		if (next) draw(next);
		drawnIndex = i;
	}

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		slotEls.forEach((_, i) => {
			const svg = svgAt(i);
			if (svg) (reduceMotion ? complete : ghost)(svg);
		});
		if (steps.length < 2) {
			setDrawn(0);
			return;
		}

		const distance = () => (steps.length - 1) * window.innerHeight;

		// BlueprintFrame's top border ruler sits above the page content (and
		// above the side rails), so it can't live in the same pinned block --
		// it gets its own pin over the same scroll range. pinSpacing is off
		// because the nav + stage pin below already adds the scroll room.
		const blueprintRuler = document.querySelector<HTMLElement>('[data-blueprint-ruler="top"]');
		const rulerTrigger = blueprintRuler
			? ScrollTrigger.create({
					trigger: blueprintRuler,
					start: 'top top',
					end: () => '+=' + distance(),
					pin: true,
					pinSpacing: false,
					invalidateOnRefresh: true
				})
			: undefined;

		const trigger = ScrollTrigger.create({
			// Pin the nav + stage right under that border ruler, from page load.
			// Border + nav + stage are exactly 100svh tall together (the stage is
			// sized to the viewport minus both), so everything stays in place --
			// border and nav at the top, scroll ruler at the bottom -- for the
			// whole horizontal scroll. svh (the height with mobile browser
			// toolbars showing) keeps the scroll ruler above Safari's bottom bar;
			// it doesn't change as the toolbar hides, so the pin never jumps.
			trigger: pinEl,
			start: () => `top ${blueprintRuler?.offsetHeight ?? 0}px`,
			end: () => '+=' + distance(),
			scrub: true,
			pin: true,
			invalidateOnRefresh: true,
			onUpdate: (self) => {
				const p = self.progress * (steps.length - 1);
				applyProgress(p);
				position = p;
				activeIndex = Math.round(p);
				setDrawn(activeIndex);
			},
			onRefresh: (self) => applyProgress(self.progress * (steps.length - 1))
		});

		setDrawn(Math.round(trigger.progress * (steps.length - 1)));

		// Deep link from the homepage ruler (/approach#permitting etc.): land on
		// that step. Deferred a frame so it runs after SvelteKit's own
		// navigation scroll (which finds no element with that id and resets to
		// the top), and after ScrollTrigger has measured the pin.
		const linked = APPROACH_STEP_SLUGS.indexOf(
			window.location.hash.slice(1) as (typeof APPROACH_STEP_SLUGS)[number]
		);
		let frame = 0;
		if (linked > 0 && linked < steps.length) {
			frame = requestAnimationFrame(() => {
				ScrollTrigger.refresh();
				const y = trigger.start + (linked / (steps.length - 1)) * (trigger.end - trigger.start);
				if (smoothScroll.lenis) smoothScroll.lenis.scrollTo(y, { immediate: true, force: true });
				else window.scrollTo(0, y);
				urlSyncReady = true;
			});
		} else {
			urlSyncReady = true;
		}

		// Same-page hash changes (back/forward, or a #step link while already
		// here) don't remount the stage, so follow them directly. Our own URL
		// syncing uses replaceState, which doesn't fire this.
		function onHashChange() {
			const i = APPROACH_STEP_SLUGS.indexOf(
				window.location.hash.slice(1) as (typeof APPROACH_STEP_SLUGS)[number]
			);
			jumpTo(i > 0 && i < steps.length ? i : 0);
		}
		window.addEventListener('hashchange', onHashChange);

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('hashchange', onHashChange);
			trigger.kill();
			rulerTrigger?.kill();
		};
	});

	// Keep the URL on the step you're looking at, so it can be shared and so
	// it matches the homepage links. replaceState: no history entry per step.
	$effect(() => {
		const slug = APPROACH_STEP_SLUGS[activeIndex];
		if (!urlSyncReady || !slug) return;
		const hash = activeIndex === 0 ? '' : `#${slug}`;
		if (window.location.hash === hash) return;
		try {
			replaceState(`${window.location.pathname}${window.location.search}${hash}`, {});
		} catch {
			// Router not ready yet (very early in hydration) -- the next step change retries.
		}
	});

	function jumpTo(i: number) {
		const trigger = ScrollTrigger.getAll().find((t) => t.trigger === pinEl);
		if (!trigger) return;
		const progress = steps.length > 1 ? i / (steps.length - 1) : 0;
		window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: 'smooth' });
	}

	// Server-rendered starting state (step 1 active, step 2 peeking), so the
	// stage looks right before gsap mounts.
	function initialSlotStyle(i: number) {
		const opacity = i === 0 ? 1 : i === 1 ? NEIGHBOR_OPACITY : 0;
		const scale = i === 0 ? 1 : NEIGHBOR_SCALE;
		return `left: calc(var(--center) + ${i} * var(--slot) * 1%); opacity: ${opacity}; transform: translate(-50%, -50%) scale(${scale});`;
	}
</script>

<!-- Block-level wrapper on purpose: BlueprintFrame lays pages out in a flex
     column, and GSAP disables pinSpacing when a pinned element's parent is a
     flex container -- which left zero scroll room for the 6 steps and let the
     Footer slide up after ~half a panel. A plain block parent restores it. -->
<div class="shrink-0">
	<div bind:this={pinEl}>
	{@render header?.()}
	<section
		bind:this={wrapperEl}
		class="relative h-[calc(100svh-104px)] overflow-hidden max-[1056px]:h-[calc(100svh-96px)] max-[515px]:h-[calc(100svh-76px)] bg-[#141413] text-[#E8E8DE] [--center:57%] [--slot:41] [--width:60%] max-[960px]:[--center:60%] max-[960px]:[--slot:46] max-[960px]:[--width:66%] max-[640px]:[--center:50%] max-[640px]:[--slot:78] max-[640px]:[--width:120%]"
	>
		<!-- Illustration strip: slides under the copy, neighbours stay on
		     screen faded. Positioned in the band above the ruler. -->
		<div class="absolute inset-x-0 top-0 bottom-[112px] max-[640px]:top-[36%] max-[640px]:bottom-24">
			<div bind:this={trackEl} class="absolute inset-0 will-change-transform">
				{#each steps as step, i (step._key)}
					<div
						bind:this={slotEls[i]}
						class="pointer-events-none absolute top-[56%] w-[var(--width)] max-[640px]:top-1/2"
						style={initialSlotStyle(i)}
					>
						<ApproachIllustration step={icons[i % icons.length]} class="h-auto w-full" />
					</div>
				{/each}
			</div>
		</div>

		<!-- Ghost number, top-right -->
		{#each steps as step, i (step._key)}
			<div
				aria-hidden="true"
				class="pointer-events-none absolute top-[2%] right-[2%] text-[180px] leading-none font-medium tracking-tightest text-[#262624] transition-opacity duration-500 select-none motion-reduce:transition-none max-[960px]:text-[120px] max-[640px]:text-[80px] {i ===
				activeIndex
					? 'opacity-100'
					: 'opacity-0'}"
			>
				{String(i + 1).padStart(2, '0')}
			</div>
		{/each}

		<!-- Copy, top-left -- every step's copy is stacked in one grid cell and
		     crossfades on the active step. -->
		<div class="absolute top-[5.4%] left-[2.9%] grid w-[360px] max-[960px]:w-[300px] max-[640px]:top-6 max-[640px]:left-5 max-[640px]:w-[calc(100%-40px)]">
			{#each steps as step, i (step._key)}
				<div
					class="col-start-1 row-start-1 flex flex-col gap-4 transition-opacity duration-500 motion-reduce:transition-none {i ===
					activeIndex
						? 'opacity-100'
						: 'pointer-events-none opacity-0'}"
					aria-hidden={i !== activeIndex}
				>
					<div class="flex items-center gap-2.5">
						<span class="size-2 shrink-0 bg-[#E54646]"></span>
						<span class="text-2xs leading-[14px] font-medium tracking-widest text-[#D6D6D1] font-mono uppercase">
							Step {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
						</span>
					</div>
					<h2 use:highlightMarkerReveal={{ active: i === activeIndex }} class="text-8xl leading-[68px] font-semibold tracking-tightest text-[#F5F5EC] max-[960px]:text-6xl max-[960px]:leading-[52px] max-[640px]:text-4xl max-[640px]:leading-9">
						{step.title}
					</h2>
					<div class="text-lg leading-6 font-medium text-[#D6D6D1] max-[640px]:text-base">
						{step.tagline}
					</div>
					<p class="text-sm leading-[21px] text-[#A3A39D] max-[640px]:text-[13px] max-[640px]:leading-5">
						{step.body}
					</p>
				</div>
			{/each}
		</div>

		<!-- Ground ruler (Osmo Scroll Ruler, horizontal) -->
		<div class="absolute inset-x-0 bottom-0 h-[112px] max-[640px]:h-24">
			<ScrollRuler labels={steps.map((step, i) => `${String(i + 1).padStart(2, '0')} ${step.title}`)} {position} onjump={jumpTo} />
		</div>
	</section>
	</div>
</div>
