<script lang="ts">
	import { urlFor } from '$lib/sanity/image';
	import type { ApproachTeaserSection } from '$lib/sanity/queries';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import HomeRuler from '$lib/components/approach/HomeRuler.svelte';
	import { approachStepHref } from '$lib/approachSteps';
	import { goto } from '$app/navigation';

	let { section }: { section: ApproachTeaserSection } = $props();

	const backgroundUrl = $derived(
		section.backgroundImage?.asset
			? urlFor(section.backgroundImage).width(1200).quality(80).url()
			: undefined
	);
	const steps = $derived(section.steps ?? []);

	// Desktop ruler: the playhead's position (0..1) picks the current step. It
	// rests a few ticks into Vision and follows the mouse over the timeline.
	// Each step links to the same step on /approach.
	let rulerProgress = $state(0);
	let timelineEl = $state<HTMLElement>();
	const activeStep = $derived(
		Math.min(steps.length - 1, Math.floor(rulerProgress * steps.length))
	);

	// Vertical ruler (below 880px, Paper "Home · Mobile — Approach mid-scroll"):
	// the red playhead follows the middle of the screen as you scroll. Ruler and
	// steps above it are dark (reached), below it light (upcoming); the step the
	// playhead is in has a red label. playY is in px from the top of the list.
	let vListEl = $state<HTMLElement>();
	let rowEls: HTMLElement[] = $state([]);
	let rowTops = $state<number[]>([]);
	let rowHeights = $state<number[]>([]);
	let playY = $state(0);
	const vCurrent = $derived.by(() => {
		let current = 0;
		rowTops.forEach((top, i) => {
			if (playY >= top) current = i;
		});
		return current;
	});

	$effect(() => {
		const list = vListEl;
		if (!list) return;
		let frame = 0;
		const measure = () => {
			rowTops = rowEls.map((r) => r?.offsetTop ?? 0);
			rowHeights = rowEls.map((r) => r?.offsetHeight ?? 0);
		};
		const update = () => {
			frame = 0;
			if (list.offsetParent === null) return; // vertical layout not showing
			const rect = list.getBoundingClientRect();
			playY = Math.min(Math.max(window.innerHeight * 0.5 - rect.top, 0), rect.height);
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		const onResize = () => {
			measure();
			schedule();
		};
		measure();
		update();
		const ro = new ResizeObserver(onResize);
		ro.observe(list);
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', onResize);
		return () => {
			cancelAnimationFrame(frame);
			ro.disconnect();
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', onResize);
		};
	});
</script>

<!-- One stretch of the vertical ruler, in a given colour: rule, short ticks
     every 11.2px, a medium tick halfway, a long tick at the top. Short/medium
     ticks stop 6px before the row ends, so a row a few px taller than 112 doesn't
     put a short tick right on top of the next step's long tick. -->
{#snippet rulerMarks(color: string)}
	<div class="absolute inset-0" style="--tick: {color}">
		<div class="absolute inset-y-0 left-0 w-[1.6px] bg-(--tick)"></div>
		<div class="absolute top-0 bottom-1.5 left-0 w-2 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_calc(11.2px-1px),var(--tick)_calc(11.2px-1px),var(--tick)_11.2px)]"></div>
		<div class="absolute top-0 bottom-1.5 left-0 w-[15px] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_55.5px,var(--tick)_55.5px,var(--tick)_56.5px,transparent_56.5px,transparent_112px)]"></div>
		<div class="absolute top-0 left-0 h-[1.2px] w-6 bg-(--tick)"></div>
	</div>
{/snippet}

<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
	<div
		class="relative h-[620px] shrink-0 overflow-clip bg-placeholder bg-cover bg-position-[50%_45%] max-[960px]:h-[340px] max-[960px]:bg-position-[50%_38%]"
		style={backgroundUrl ? `background-image: url('${backgroundUrl}')` : undefined}
	>
		<!-- Desktop only: overlaid on the photo. Below 961px this card can't fit
		     over the now-shorter photo, so it moves below it instead (next block). -->
		<div class="absolute bottom-0 left-0 hidden w-col flex-col gap-5 border-t border-r border-line bg-surface px-6 pt-7 pb-8 min-[961px]:flex">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					{section.eyebrow}
				</div>
			</div>
			<h2 use:highlightMarkerReveal class="text-7xl leading-[62px] font-semibold tracking-tightest text-ink max-[640px]:text-5xl max-[640px]:leading-40">{section.headline}</h2>
			<div class="w-[420px] text-base leading-[26px] font-regular text-muted max-[640px]:text-md max-[640px]:leading-[23px]">
				{section.description}
			</div>
			{#if section.cta}
				<div class="flex pt-1">
					<a href={section.cta.href} class="btn-fx group flex h-12 border border-graphite max-[640px]:w-full">
						<span class="btn-fx-label flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink max-[640px]:grow">
							<span class="btn-fx-text"><span data-text={section.cta.label}>{section.cta.label}</span></span>
						</span>
						<span class="btn-fx-arrow flex w-12 shrink-0 items-center justify-center border-l border-graphite">
							<span class="btn-fx-arrow-cur"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
							</svg></span>
							<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
							</svg></span>
						</span>
					</a>
				</div>
			{/if}
		</div>
	</div>

	<!-- Mobile only: stacked below the photo instead of overlaid on it. -->
	<div class="flex flex-col gap-5 border-b border-line px-6 pt-7 pb-8 min-[961px]:hidden max-[880px]:border-b-0 max-[640px]:gap-3.5 max-[640px]:px-4 max-[640px]:pt-5 max-[640px]:pb-7">
		<div class="flex items-center gap-2.5">
			<div class="size-2 shrink-0 bg-graphite"></div>
			<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
				{section.eyebrow}
			</div>
		</div>
		<h2 use:highlightMarkerReveal class="text-7xl leading-[62px] font-semibold tracking-tightest text-ink max-[640px]:text-5xl max-[640px]:leading-40">{section.headline}</h2>
		<div class="text-base leading-[26px] font-regular text-muted max-[640px]:text-md max-[640px]:leading-[23px]">
			{section.description}
		</div>
		{#if section.cta}
			<div class="flex pt-1 max-[880px]:hidden">
				<a href={section.cta.href} class="btn-fx group flex h-12 border border-graphite max-[640px]:w-full">
					<span class="btn-fx-label flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink max-[640px]:grow">
						<span class="btn-fx-text"><span data-text={section.cta.label}>{section.cta.label}</span></span>
					</span>
					<span class="btn-fx-arrow flex w-12 shrink-0 items-center justify-center border-l border-graphite">
						<span class="btn-fx-arrow-cur"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg></span>
						<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg></span>
					</span>
				</a>
			</div>
		{/if}
	</div>

	<div class="flex flex-col border-t border-line px-6 pt-10 pb-12 max-[880px]:border-t-0 max-[880px]:pt-1 max-[640px]:px-4 max-[640px]:pb-7">
		<!-- 880px and up: horizontal ruler with steps in a row. -->
		<div bind:this={timelineEl} class="hidden flex-col min-[880px]:flex">
			<HomeRuler
				stepCount={steps.length}
				area={timelineEl}
				onprogress={(p) => (rulerProgress = p)}
				onselect={(i) => goto(approachStepHref(i))}
			/>

			<!-- The 28px between ruler and copy is padding inside each link (not a
			     gap), so the whole column under the ruler is clickable. -->
			<div class="flex">
				{#each steps as step, i (step._key)}
					<a
						href={approachStepHref(i)}
						class="group flex grow basis-0 flex-col gap-2.5 pt-7"
						class:pr-6={i < steps.length - 1}
					>
						<div
							class="text-2xs leading-[14px] font-medium font-mono transition-colors duration-300"
							class:text-signal={i === activeStep}
							class:text-muted={i !== activeStep}
						>
							{step.label}
						</div>
						<div class="text-2xl leading-7 font-medium tracking-[-0.02em] text-ink">{step.title}</div>
						<div class="text-sm leading-[21px] font-regular text-body">{step.body}</div>
					</a>
				{/each}
			</div>
		</div>

		<!-- Below 880px: a vertical ruler with the same marks as the desktop one
		     (Paper Desktop Prototype → "Home · Mobile"): a rule down the left, a long
		     tick at each step, a medium tick halfway, short ticks between, and the red
		     playhead closing it off at the end (so the last step's label is red, as on
		     desktop's ruler). Each step's row draws its own stretch of
		     ruler, so rows can grow with longer copy and the ticks keep their rhythm. -->
		<div class="hidden flex-col max-[880px]:flex">
			<div bind:this={vListEl} class="relative flex flex-col">
				{#each steps as step, i (step._key)}
					{@const cut = Math.min(Math.max(playY - (rowTops[i] ?? 0), 0), rowHeights[i] ?? 0)}
					{@const reached = i <= vCurrent}
					<a bind:this={rowEls[i]} href={approachStepHref(i)} class="group flex min-h-[112px] gap-1">
						<div aria-hidden="true" class="relative w-8 shrink-0">
							{@render rulerMarks('var(--color-line)')}
							<!-- Dark copy, revealed down to the playhead. -->
							<div class="absolute inset-0" style="clip-path: inset(0 0 calc(100% - {cut}px) 0)">
								{@render rulerMarks('var(--color-graphite)')}
							</div>
						</div>
						<div class="flex min-w-0 grow basis-0 flex-col gap-1.5 pb-6">
							<div
								class="text-3xs leading-12 font-medium font-mono transition-colors duration-300 ease-in-out motion-reduce:transition-none"
								class:text-signal={i === vCurrent}
								class:text-muted={i < vCurrent}
								class:text-subtle={!reached}
							>
								{step.label}
							</div>
							<div
								class="text-xl leading-6 font-medium tracking-[-0.02em] transition-colors duration-300 ease-in-out motion-reduce:transition-none"
								class:text-ink={reached}
								class:text-muted={!reached}
							>
								{step.title}
							</div>
							<div
								class="text-sm leading-[21px] font-regular transition-colors duration-300 ease-in-out motion-reduce:transition-none"
								class:text-body={reached}
								class:text-subtle={!reached}
							>
								{step.body}
							</div>
						</div>
					</a>
				{/each}

				<!-- Playhead: follows the middle of the screen down the ruler; the line starts
				     8px left of the rule, out into the gutter. The rule itself sits on the same
				     left edge as the copy above and the button below. -->
				<div aria-hidden="true" class="pointer-events-none absolute -left-2 h-0.5 w-[34px] -translate-y-1/2 bg-signal" style="top: {playY}px"></div>
				<div aria-hidden="true" class="pointer-events-none absolute left-[22px] size-2.5 -translate-y-1/2 bg-signal" style="top: {playY}px"></div>
			</div>

			{#if section.cta}
				<div class="flex pt-6">
					<a href={section.cta.href} class="btn-fx group flex h-12 border border-graphite max-[640px]:w-full">
						<span class="btn-fx-label flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink max-[640px]:grow">
							<span class="btn-fx-text"><span data-text={section.cta.label}>{section.cta.label}</span></span>
						</span>
						<span class="btn-fx-arrow flex w-12 shrink-0 items-center justify-center border-l border-graphite">
							<span class="btn-fx-arrow-cur"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" /></svg></span>
							<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" /></svg></span>
						</span>
					</a>
				</div>
			{/if}
		</div>
	</div>
</section>
