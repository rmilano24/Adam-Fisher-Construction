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
</script>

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
					<a href={section.cta.href} class="btn-fx group flex h-12 border border-graphite">
						<span class="btn-fx-label flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink">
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
	<div class="flex flex-col gap-5 border-b border-line px-6 pt-7 pb-8 min-[961px]:hidden">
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
			<div class="flex pt-1">
				<a href={section.cta.href} class="btn-fx group flex h-12 border border-graphite">
					<span class="btn-fx-label flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink">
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

	<div class="flex flex-col border-t border-line px-6 pt-10 pb-12">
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

		<!-- 516-880px (tablet): vertical ruler, steps stacked top to bottom instead
		     of left to right. Only the highlighted step shows its body copy. -->
		<!-- 515px and below (mobile): same vertical ruler, just tightened up --
		     less inset from the ruler line and a shorter tick, so it doesn't feel
		     cramped against the narrower column. -->
		<div class="hidden flex-col max-[880px]:flex">
			{#each steps as step, i (step._key)}
				<a
					href={approachStepHref(i)}
					class="relative flex flex-col gap-2.5 py-6 pl-6 max-[515px]:gap-2 max-[515px]:py-5 max-[515px]:pl-4 {step.highlighted
						? 'border-l-2 border-signal'
						: 'border-l border-line'}"
				>
					<div
						class="absolute top-0 left-0 w-4 max-[515px]:w-3 {step.highlighted
							? 'h-[2px] bg-signal'
							: 'h-px bg-graphite'}"
					></div>
					<div
						class="text-2xs leading-[14px] font-medium font-mono max-[640px]:text-3xs max-[640px]:leading-12"
						class:text-signal={step.highlighted}
						class:text-muted={!step.highlighted}
					>
						{step.label}
					</div>
					<div class="text-2xl leading-7 font-medium tracking-[-0.02em] text-ink max-[640px]:text-xl max-[640px]:leading-6">{step.title}</div>
					{#if step.highlighted}
						<div class="text-sm leading-[21px] font-regular text-body">{step.body}</div>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</section>
