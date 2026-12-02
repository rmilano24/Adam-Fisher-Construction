<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import { fly } from 'svelte/transition';

	// Horizontal adaptation of Osmo's "Scroll Ruler": ticks hang from a top
	// rule, the tick at the current position (and its neighbours) grows in a
	// wave that gets bigger with scroll speed and near the cursor, and each
	// part's label sits at its major tick. Instead of
	// reading page scroll it's driven by `position` -- the pinned stage's
	// continuous step position (0 .. labels.length - 1).
	let {
		labels,
		position,
		onjump
	}: { labels: string[]; position: number; onjump: (index: number) => void } = $props();

	const TICK_COUNT = 97;
	const WAVE_SIZE = 0.6; // extra length of the tick at your position (60%)
	const WAVE_WIDTH = 0.02; // share of the rail the wave spreads over
	const SPEED_BOOST = 1; // how much fast scrolling grows the wave
	const CURSOR_SIZE = 1.2; // extra length under the cursor, 0 switches it off
	const CURSOR_WIDTH = 0.035; // share of the rail the cursor wave spreads over

	// Rail inset matching the Paper stage: the first part's major tick sits
	// ~5% in, the rest are spaced evenly. The span is the design's 86.2% unless
	// the last step's label (it starts just right of its tick) would run past the
	// end of the track -- e.g. "06 WALKTHROUGH" on a phone -- in which case the
	// spacing tightens until it fits with a little room to spare (measured, since
	// step names come from Sanity).
	const RAIL_START = 0.052;
	const DESIGN_SPAN = 0.862;
	const LABEL_OFFSET = 8.5; // label's left edge sits this far right of its tick
	const END_ROOM = 16; // breathing room after the last label
	let railSpan = $state(DESIGN_SPAN);
	let labelEls: HTMLElement[] = $state([]);

	const partCount = $derived(labels.length);
	// Each part's major tick, then its position taken from that tick -- so the
	// playhead, the tall tick and the label all share one exact spot (the
	// spread positions don't fall on tick slots, which left the playhead
	// stopping a few px off the line).
	const partTicks = $derived(
		labels.map((_, i) =>
			Math.floor((RAIL_START + (partCount > 1 ? (i / (partCount - 1)) * railSpan : 0)) * (TICK_COUNT - 1))
		)
	);
	const partPositions = $derived(partTicks.map((tick) => tick / (TICK_COUNT - 1)));
	const tickPositions = Array.from({ length: TICK_COUNT }, (_, i) => i / (TICK_COUNT - 1));

	function sizeOf(i: number) {
		if (partTicks.includes(i)) return 'major';
		return i % 5 === 0 ? 'mid' : 'minor';
	}

	// Playhead: between parts, glide linearly from one part's tick to the next.
	const marker = $derived.by(() => {
		if (partCount < 2) return partPositions[0] ?? 0;
		const clamped = Math.min(Math.max(position, 0), partCount - 1);
		const i = Math.min(Math.floor(clamped), partCount - 2);
		const t = clamped - i;
		return partPositions[i] + (partPositions[i + 1] - partPositions[i]) * t;
	});
	const currentTick = $derived(Math.round(marker * (TICK_COUNT - 1)));
	const activePart = $derived(Math.round(position));

	let railEl: HTMLElement;
	let reduceMotion = $state(false);
	let navEl: HTMLElement;
	let trackEl: HTMLElement;

	// One continuous ruler at every size (Paper "Approach"): steps sit a fixed
	// 240px apart (170px on phones), so the track is ~1392px wide (~986px). Where
	// that's wider than the screen it slides every frame to keep the playhead
	// centred -- clamped so the ruler never leaves a gap -- and upcoming steps scroll
	// in from the right. Every step's short label is always shown under its tick;
	// the current step's is swapped for one red label riding the playhead.
	let tickEls: HTMLElement[] = $state([]);

	function gaussian(distance: number, width: number) {
		return Math.exp(-(distance * distance) / (2 * width * width));
	}

	// Fit the last label inside the track (see railSpan).
	function fitLastLabel() {
		const last = labelEls[labelEls.length - 1];
		if (!trackEl || !last) return;
		const trackW = trackEl.offsetWidth;
		if (!trackW) return;
		const room = (trackW - LABEL_OFFSET - last.offsetWidth - END_ROOM) / trackW;
		railSpan = Math.min(DESIGN_SPAN, Math.max(0.5, room - RAIL_START));
	}

	onMount(() => {
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		fitLastLabel();
		// Re-fit when the track resizes and once the mono font has loaded (its
		// width changes the label's).
		const resize = new ResizeObserver(fitLastLabel);
		resize.observe(trackEl);
		document.fonts?.ready.then(fitLastLabel);
		const setScale = tickEls.map((el) => gsap.quickSetter(el, 'scaleY'));
		const values = tickEls.map(() => 0);

		let maskState = '';

		let lastMarker = marker;
		let speed = 0;
		let pointer = 0.5;
		let cursorTarget = 0;
		let cursorStrength = 0;

		function update() {
			const frame = Math.min(gsap.ticker.deltaRatio(60), 3);
			const delta = marker - lastMarker;
			lastMarker = marker;

			const speedNow = reduceMotion ? 0 : Math.min(Math.abs(delta) / frame / 0.004, 1);
			speed += (speedNow - speed) * Math.min((speedNow > speed ? 0.3 : 0.05) * frame, 1);
			cursorStrength += (cursorTarget - cursorStrength) * Math.min(0.15 * frame, 1);

			const waveAmount = WAVE_SIZE * (1 + SPEED_BOOST * speed);
			const waveSpread = WAVE_WIDTH * (1 + SPEED_BOOST * 0.8 * speed);
			const follow = reduceMotion ? 1 : Math.min(0.2 * frame, 1);

			for (let i = 0; i < TICK_COUNT; i++) {
				let target = waveAmount * gaussian(tickPositions[i] - marker, waveSpread);
				if (CURSOR_SIZE > 0) {
					target += CURSOR_SIZE * cursorStrength * gaussian(tickPositions[i] - pointer, CURSOR_WIDTH);
				}
				values[i] += (target - values[i]) * follow;
				setScale[i](1 + values[i]);
			}

			if (trackEl && navEl) {
				const navW = navEl.clientWidth;
				const trackW = trackEl.offsetWidth;
				const minX = Math.min(0, navW - trackW);
				const head = marker * (trackW - 1) + 0.5;
				// Where the playhead rests on screen while the ruler slides: centred
				// on wide screens, but a third of the way in on narrow ones so the
				// next step's label has room to come fully into view before that
				// step becomes active (centred, it was still clipped on phones).
				const anchor = navW < 700 ? 0.33 : 0.5;
				const x = Math.min(0, Math.max(minX, navW * anchor - head));
				gsap.set(trackEl, { x });
				// Fade only the edge(s) where the ruler actually continues off-screen.
				const fadeLeft = x < -1;
				const fadeRight = x > minX + 1;
				const state = `${fadeLeft}${fadeRight}`;
				if (state !== maskState) {
					maskState = state;
					const mask =
						fadeLeft || fadeRight
							? `linear-gradient(to right, ${fadeLeft ? 'transparent, black 8%' : 'black, black'}, ${fadeRight ? 'black 92%, transparent' : 'black'})`
							: '';
					navEl.style.maskImage = mask;
					navEl.style.webkitMaskImage = mask;
				}
			}
		}

		function onPointerMove(event: PointerEvent) {
			if (event.pointerType !== 'mouse') return;
			const rect = railEl.getBoundingClientRect();
			const reach = 160;
			const distance = Math.max(rect.top - event.clientY, event.clientY - rect.bottom, 0);
			cursorTarget = gsap.utils.clamp(0, 1, 1 - distance / reach);
			pointer = (event.clientX - rect.left) / rect.width;
		}

		function onPointerLeave() {
			cursorTarget = 0;
		}

		window.addEventListener('pointermove', onPointerMove);
		document.documentElement.addEventListener('pointerleave', onPointerLeave);
		gsap.ticker.add(update);

		return () => {
			resize.disconnect();
			gsap.ticker.remove(update);
			window.removeEventListener('pointermove', onPointerMove);
			document.documentElement.removeEventListener('pointerleave', onPointerLeave);
		};
	});

	function jumpToPointer(event: MouseEvent) {
		const rect = railEl.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width;
		let nearest = 0;
		partPositions.forEach((pos, i) => {
			if (Math.abs(pos - x) < Math.abs(partPositions[nearest] - x)) nearest = i;
		});
		onjump(nearest);
	}
</script>

<nav bind:this={navEl} aria-label="Process steps" class="relative h-full w-full select-none overflow-hidden">
	<div bind:this={trackEl} class="absolute inset-y-0 left-0 w-full min-w-[1392px] will-change-transform max-[640px]:min-w-[986px]">
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div
		bind:this={railEl}
		onclick={jumpToPointer}
		aria-hidden="true"
		class="absolute inset-x-0 top-3 flex h-[34px] cursor-pointer items-start justify-between max-[640px]:top-2"
	>
		<!-- Top rule: lit up to the marker, dim after it. -->
		<div class="absolute inset-x-0 top-0 h-px bg-[#4A4A46]"></div>
		<div class="absolute top-0 left-0 h-px bg-[#D6D6D1]" style="width: calc({marker} * (100% - 1px) + 0.5px)"></div>

		<!-- Playhead at the exact continuous position, as in the Paper ruler. -->
		<div
			class="pointer-events-none absolute -top-2 z-10 h-[60px] w-0.5 -translate-x-1/2 bg-[#E54646]"
			style="left: calc({marker} * (100% - 1px) + 0.5px)"
		>
			<span class="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 bg-[#E54646]"></span>
		</div>

		{#each tickPositions as _, i (i)}
			{@const size = sizeOf(i)}
			<div
				bind:this={tickEls[i]}
				class="relative w-px origin-top {size === 'major'
					? 'h-[34px]'
					: size === 'mid'
						? 'h-5'
						: 'h-3'} {i === currentTick
					? 'bg-[#E54646]'
					: i < currentTick
						? 'bg-[#D6D6D1]'
						: 'bg-[#4A4A46]'}"
			></div>
		{/each}
	</div>

	<!-- Every step's short label (number + first word, as in the design) under its
	     tick: passed steps lighter, upcoming dimmer. The current step's hides almost
	     instantly (so its name never shows twice) while the red label stands in for it. -->
	{#each labels as label, i (i)}
		<button
			bind:this={labelEls[i]}
			type="button"
			onclick={() => onjump(i)}
			class="absolute top-[50px] cursor-pointer px-1 py-0.5 text-2xs leading-[14px] font-medium tracking-[0.16em] whitespace-nowrap uppercase font-mono transition-[color,opacity] hover:text-[#F5F5EC] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current max-[640px]:top-[42px] {i ===
			activePart
				? 'pointer-events-none opacity-0 duration-0'
				: i < activePart
					? 'text-[#D6D6D1] duration-300'
					: 'text-[#6B6B66] duration-300'}"
			style="left: calc({partPositions[i]} * (100% - 1px) + 8.5px)"
			aria-current={i === activePart ? 'step' : undefined}
			aria-label={label}
		>
			{label.split(' ').slice(0, 2).join(' ')}
		</button>
	{/each}

	<!-- The current step: one red label riding the playhead (full name), so it never
	     jumps between positions; only its text crossfades on a step change. The step
	     heading above already announces the step, so this is decorative. -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute top-[74px] max-[640px]:top-[70px]"
		style="left: calc({marker} * (100% - 1px) + 0.5px)"
	>
		<div class="grid -translate-x-1/2 justify-items-center">
			{#key activePart}
				<span
					in:fly={{ y: 8, duration: reduceMotion ? 0 : 280 }}
					out:fly={{ y: -8, duration: reduceMotion ? 0 : 200 }}
					class="col-start-1 row-start-1 px-1 py-0.5 text-2xs leading-[14px] font-medium tracking-[0.16em] whitespace-nowrap text-[#E54646] uppercase font-mono"
				>
					{labels[activePart]}
				</span>
			{/key}
		</div>
	</div>
	</div>
</nav>
