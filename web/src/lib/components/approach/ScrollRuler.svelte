<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';

	// Horizontal adaptation of Osmo's "Scroll Ruler": ticks hang from a top
	// rule, the tick at the current position (and its neighbours) grows in a
	// wave that gets bigger with scroll speed and near the cursor, and each
	// part's label sits at its major tick and drops with the wave. Instead of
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
	// ~5% in, the rest are spaced evenly so the last label still fits.
	const RAIL_START = 0.052;
	const RAIL_SPAN = 0.862;

	const partCount = $derived(labels.length);
	const partPositions = $derived(
		labels.map((_, i) => RAIL_START + (partCount > 1 ? (i / (partCount - 1)) * RAIL_SPAN : 0))
	);
	const partTicks = $derived(partPositions.map((pos) => Math.round(pos * (TICK_COUNT - 1))));
	const tickPositions = Array.from({ length: TICK_COUNT }, (_, i) => i / (TICK_COUNT - 1));

	function sizeOf(i: number) {
		if (partTicks.includes(i)) return 'major';
		return i % 5 === 0 ? 'mid' : 'minor';
	}

	const marker = $derived(
		RAIL_START + (partCount > 1 ? (position / (partCount - 1)) * RAIL_SPAN : 0)
	);
	const currentTick = $derived(Math.round(marker * (TICK_COUNT - 1)));
	const activePart = $derived(Math.round(position));

	let railEl: HTMLElement;
	let tickEls: HTMLElement[] = $state([]);
	let labelEls: HTMLElement[] = $state([]);

	function gaussian(distance: number, width: number) {
		return Math.exp(-(distance * distance) / (2 * width * width));
	}

	onMount(() => {
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const setScale = tickEls.map((el) => gsap.quickSetter(el, 'scaleY'));
		const values = tickEls.map(() => 0);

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

			// Labels drop with the wave under their major tick.
			labelEls.forEach((el, part) => {
				const tick = tickEls[partTicks[part]];
				if (el && tick) gsap.set(el, { y: values[partTicks[part]] * tick.offsetHeight });
			});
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

<nav aria-label="Process steps" class="relative h-full w-full select-none">
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div
		bind:this={railEl}
		onclick={jumpToPointer}
		aria-hidden="true"
		class="absolute inset-x-0 top-3 flex h-[34px] cursor-pointer items-start justify-between max-[640px]:top-2"
	>
		<!-- Top rule: lit up to the marker, dim after it. -->
		<div class="absolute inset-x-0 top-0 h-px bg-[#4A4A46]"></div>
		<div class="absolute top-0 left-0 h-px bg-[#D6D6D1]" style="width: {marker * 100}%"></div>

		<!-- Playhead at the exact continuous position, as in the Paper ruler. -->
		<div
			class="pointer-events-none absolute -top-2 z-10 h-[60px] w-0.5 -translate-x-1/2 bg-[#E54646]"
			style="left: {marker * 100}%"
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

	{#each labels as label, i (i)}
		<button
			bind:this={labelEls[i]}
			type="button"
			onclick={() => onjump(i)}
			class="absolute top-[50px] cursor-pointer max-[640px]:top-[42px] px-1 py-0.5 text-2xs leading-[14px] font-medium tracking-[0.16em] font-mono whitespace-nowrap uppercase transition-colors hover:text-[#F5F5EC] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current {i ===
			activePart
				? 'text-[#E54646]'
				: i < activePart
					? 'text-[#D6D6D1] max-[767px]:hidden'
					: 'text-[#6B6B66] max-[767px]:hidden'}"
			style="left: calc({partPositions[i] * 100}% + 8px)"
			aria-current={i === activePart ? 'step' : undefined}
		>
			{label}
		</button>
	{/each}
</nav>
