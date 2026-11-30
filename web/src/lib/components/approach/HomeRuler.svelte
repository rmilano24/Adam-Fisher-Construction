<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';

	// Homepage Approach ruler (Paper → Desktop Prototype → Home → "Ruler timeline").
	// Ticks hang from a top rule like a tape measure: a major tick at the start of
	// each step, a mid tick every 5th, minor ticks between. The red playhead rests
	// a few ticks into the first step and follows the mouse while it's over the
	// timeline; ticks it has passed darken, and -- like the Approach page's
	// ScrollRuler -- ticks swell in a wave around it, bigger when it moves fast.
	// On touch, a tap moves the playhead there until the next tap.
	let {
		stepCount,
		area,
		onprogress,
		onselect
	}: {
		stepCount: number;
		/** Element whose hover drives the playhead (the ruler plus the step columns). */
		area?: HTMLElement;
		/** Reports the playhead position, 0..1. */
		onprogress?: (progress: number) => void;
		/** Clicking the ruler picks the step under the pointer. */
		onselect?: (index: number) => void;
	} = $props();

	const TICKS_PER_STEP = 20; // 11.18px apart at the 1342px design width
	const tickCount = $derived(Math.max(stepCount, 1) * TICKS_PER_STEP);
	const ticks = $derived(Array.from({ length: tickCount }, (_, i) => i));

	// Where the playhead rests when nobody's hovering: 3 ticks into the first step.
	const REST_TICKS = 3;
	const restPosition = () => REST_TICKS / (Math.max(stepCount, 1) * TICKS_PER_STEP);
	const WAVE_SIZE = 0.7; // extra length at the playhead (70%)
	const WAVE_WIDTH = 0.018; // share of the ruler the wave spreads over
	const SPEED_BOOST = 1.2; // how much fast movement grows the wave

	let progress = $state(restPosition());
	const passedTick = $derived(Math.floor(progress * tickCount));

	let railEl: HTMLElement;
	let tickEls: HTMLElement[] = $state([]);

	function sizeOf(i: number) {
		if (i % TICKS_PER_STEP === 0) return 'major';
		return i % 5 === 0 ? 'mid' : 'minor';
	}

	function gaussian(distance: number, width: number) {
		return Math.exp(-(distance * distance) / (2 * width * width));
	}

	let target = restPosition();

	function xToProgress(clientX: number) {
		const rect = railEl.getBoundingClientRect();
		return gsap.utils.clamp(0, 1, (clientX - rect.left) / rect.width);
	}

	// Listen on the whole timeline once the parent has bound it (falls back to
	// the ruler itself). An $effect, not onMount, because the parent's
	// bind:this lands after this component mounts.
	$effect(() => {
		const hoverEl = area ?? railEl;
		if (!hoverEl) return;

		function onPointerMove(event: PointerEvent) {
			if (event.pointerType === 'mouse') target = xToProgress(event.clientX);
		}
		function onPointerLeave(event: PointerEvent) {
			if (event.pointerType === 'mouse') target = restPosition();
		}
		function onPointerDown(event: PointerEvent) {
			if (event.pointerType !== 'mouse') target = xToProgress(event.clientX);
		}

		hoverEl.addEventListener('pointermove', onPointerMove);
		hoverEl.addEventListener('pointerleave', onPointerLeave);
		hoverEl.addEventListener('pointerdown', onPointerDown);
		return () => {
			hoverEl.removeEventListener('pointermove', onPointerMove);
			hoverEl.removeEventListener('pointerleave', onPointerLeave);
			hoverEl.removeEventListener('pointerdown', onPointerDown);
		};
	});

	onMount(() => {
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const setScale = tickEls.map((el) => gsap.quickSetter(el, 'scaleY'));
		const positions = tickEls.map((_, i) => i / tickCount);
		const values = tickEls.map(() => 0);
		let speed = 0;

		function update() {
			const frame = Math.min(gsap.ticker.deltaRatio(60), 3);

			// Glide the playhead toward its target (instant with reduced motion).
			const previous = progress;
			const next = reduceMotion ? target : previous + (target - previous) * Math.min(0.18 * frame, 1);
			const settled = Math.abs(target - next) < 0.0005 ? target : next;
			if (settled !== previous) {
				progress = settled;
				onprogress?.(settled);
			}
			if (reduceMotion) return;

			const speedNow = Math.min(Math.abs(settled - previous) / frame / 0.004, 1);
			speed += (speedNow - speed) * Math.min((speedNow > speed ? 0.3 : 0.05) * frame, 1);

			const waveAmount = WAVE_SIZE * (1 + SPEED_BOOST * speed);
			const waveSpread = WAVE_WIDTH * (1 + SPEED_BOOST * 0.8 * speed);
			const follow = Math.min(0.2 * frame, 1);

			for (let i = 0; i < values.length; i++) {
				const t = waveAmount * gaussian(positions[i] - settled, waveSpread);
				values[i] += (t - values[i]) * follow;
				setScale[i](1 + values[i]);
			}
		}

		onprogress?.(progress);
		gsap.ticker.add(update);

		return () => gsap.ticker.remove(update);
	});
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
	bind:this={railEl}
	aria-hidden="true"
	class="relative h-14 w-full cursor-pointer select-none"
	onclick={(event) => {
		const index = Math.floor(xToProgress(event.clientX) * stepCount);
		onselect?.(Math.min(Math.max(index, 0), stepCount - 1));
	}}
>
	<!-- Flipped (Paper Desktop Prototype → Home → "Ruler timeline"): the rule runs
	     along the top and ticks hang down from it. Dark up to the playhead, light after. -->
	<div class="absolute inset-x-0 top-2 h-[1.6px] bg-line"></div>
	<div class="absolute top-2 left-0 h-[1.6px] bg-graphite" style="width: {progress * 100}%"></div>

	{#each ticks as i (i)}
		{@const size = sizeOf(i)}
		<div
			bind:this={tickEls[i]}
			class="absolute top-2 origin-top {size === 'major'
				? 'h-[30px] w-[1.2px]'
				: size === 'mid'
					? 'h-[18px] w-px'
					: 'h-2.5 w-px'} {i <= passedTick ? 'bg-graphite' : 'bg-subtle'}"
			style="left: {(i / tickCount) * 100}%"
		></div>
	{/each}

	<!-- Playhead: line + square, both kept inside the ruler at either end
	     (at the end the square sits flush right under the line, as designed). -->
	<div
		class="pointer-events-none absolute top-0 z-10 h-12 w-0.5 bg-signal"
		style="left: calc({progress * 100}% - {progress * 2}px)"
	></div>
	<div
		class="pointer-events-none absolute top-[46px] z-10 size-2.5 bg-signal"
		style="left: clamp(0px, calc({progress * 100}% - 4px), calc(100% - 10px))"
	></div>
</div>
