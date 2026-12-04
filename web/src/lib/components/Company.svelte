<script lang="ts">
	import Photo from '$lib/components/Photo.svelte';
	import type { CompanyTeaserSection } from '$lib/sanity/queries';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';

	let { section }: { section: CompanyTeaserSection } = $props();

	const points = $derived(section.points ?? []);
	const rows = $derived([points.slice(0, 2), points.slice(2, 4)]);
</script>

<!-- Grid (not flex) so the photo can sit beside the text on desktop but
     reflow between the headline and the principles list on narrow screens,
     without duplicating markup. -->
<section class="company-grid border-y border-line text-xs leading-[16px] antialiased">
	<div class="header-area flex flex-col gap-6 pt-6 pr-12 pb-14 pl-12 max-[959px]:px-6 max-[959px]:pt-5 max-[959px]:pb-0">
		<div class="flex items-center gap-2.5">
			<div class="size-2 shrink-0 bg-graphite"></div>
			<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
				{section.eyebrow}
			</div>
		</div>

		<h2 use:highlightMarkerReveal class="text-6xl leading-[50px] font-medium tracking-[-0.035em] text-ink max-[640px]:text-4xl max-[640px]:leading-36">
			{section.statement}
		</h2>
	</div>

	<div
		class="photo-area flex flex-col gap-4 border-r border-line p-6 max-[959px]:mt-8 max-[959px]:border-r-0 max-[959px]:px-0"
	>
		<!-- Stacked (below 960px) the frame keeps a portrait shape at any width
		     rather than a fixed height, which went letterbox-wide on tablets.
		     Capped to the viewport for landscape phones. -->
		<div
			class="relative isolate grow basis-0 overflow-clip bg-placeholder max-[959px]:aspect-[7/8] max-[959px]:max-h-[85svh] max-[959px]:grow-0 max-[959px]:basis-auto"
		>
			<Photo
				image={section.portraitImage}
				alt={section.portraitCaption?.name ?? ''}
				sizes="(max-width: 959px) 100vw, 45vw"
				widths={[480, 800, 1200]}
			/>
		</div>
		<div class="flex justify-between max-[959px]:px-6">
			<div class="text-md leading-[18px] font-medium text-ink max-[640px]:text-sm">{section.portraitCaption?.name ?? ''}</div>
			<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted uppercase font-mono">
				{section.portraitCaption?.role ?? ''}
			</div>
		</div>
	</div>

	<div class="principles-area flex flex-col border-t border-graphite pr-12 pb-14 pl-12 max-[959px]:mt-4 max-[959px]:mx-6 max-[959px]:px-0 max-[959px]:pb-0">
		{#each rows as row, i (i)}
			<div class="flex max-[997px]:flex-col" class:border-b={i === 0} class:border-line={i === 0}>
				{#each row as point, j (point._key)}
					<div
						class="flex grow basis-0 flex-col gap-2.5 pt-5 pb-6"
						class:border-r={j === 0}
						class:border-line={j === 0}
						class:pr-6={j === 0}
						class:pl-6={j === 1}
						class:max-[997px]:border-r-0={j === 0}
						class:max-[997px]:border-b={j === 0}
						class:max-[997px]:pr-0={j === 0}
						class:max-[997px]:pl-0={j === 1}
					>
						<div class="text-xs leading-[16px] font-medium tracking-[0.08em] text-muted font-mono max-[640px]:text-2xs max-[640px]:leading-14">
							{String(i * 2 + j + 1).padStart(2, '0')}
						</div>
						<div class="pt-4 text-xl leading-6 font-medium tracking-tight text-ink max-[640px]:text-lg max-[640px]:leading-[22px]">
							{point.title}
						</div>
						<div class="text-md leading-[22px] font-regular text-body">
							{point.body}
						</div>
					</div>
				{/each}
			</div>
		{/each}
	</div>

	{#if section.cta}
		<div class="cta-area flex gap-3 pr-12 pb-8 pl-12 max-[959px]:mt-8 max-[959px]:px-6 max-[959px]:pb-8">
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
</section>

<style>
	.company-grid {
		display: grid;
		grid-template-columns: var(--spacing-col) 1fr;
		grid-template-areas:
			'photo header'
			'photo principles'
			'photo cta';
	}

	.header-area {
		grid-area: header;
	}
	.photo-area {
		grid-area: photo;
	}
	.principles-area {
		grid-area: principles;
	}
	.cta-area {
		grid-area: cta;
	}

	@media (max-width: 959px) {
		.company-grid {
			grid-template-columns: 1fr;
			grid-template-areas:
				'header'
				'photo'
				'principles'
				'cta';
		}
	}
</style>
