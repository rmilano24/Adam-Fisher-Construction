<script lang="ts">
	import type { Snippet } from 'svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import ContactDrawer, { type ProjectType } from '$lib/components/ContactDrawer.svelte';

	let {
		category,
		title,
		description,
		bullets,
		border = 'border-r border-line',
		projectType,
		icon
	}: {
		category: string;
		title: string;
		description: string;
		bullets: string[];
		border?: string;
		projectType?: ProjectType;
		icon: Snippet;
	} = $props();
</script>

<ContactDrawer initialProjectType={projectType}>
	{#snippet trigger(props)}
		<button
			type="button"
			{...props}
			class="fx-roll group flex min-w-0 grow basis-0 cursor-pointer flex-col text-left transition-colors duration-300 hover:bg-surface-raised {border}"
		>
			<div class="flex h-14 shrink-0 items-center gap-2.5 border-b border-dashed border-line px-6">
				<span
					class="size-[7px] shrink-0 bg-signal opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				></span>
				<span
					class="text-xs leading-4 font-medium tracking-[0.08em] text-graphite font-mono transition-colors duration-300 group-hover:text-ink"
				>
					{category}
				</span>
			</div>

			<div class="relative flex h-[340px] shrink-0 items-center justify-center overflow-clip border-b border-dashed border-line">
				<!-- Hover grid: a repeating 40px background so it always fills the box,
				     whatever the tile's width. -->
				<div
					aria-hidden="true"
					class="absolute inset-0 bg-[linear-gradient(to_right,var(--color-tick)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-tick)_1px,transparent_1px)] bg-[size:40px_40px] bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-60"
				></div>
				<!-- Faded grey until hovered -- only where hover exists; touch devices show it in full colour. -->
				<div class="h-full w-full transition-all duration-300 [@media(hover:hover)]:opacity-60 [@media(hover:hover)]:grayscale group-hover:opacity-100 group-hover:grayscale-0">
					{@render icon()}
				</div>
				<!-- Corner + marks, each pinned 16px in from its own corner. -->
				{#each ['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'] as pos (pos)}
					<svg
						viewBox="0 0 16 16"
						aria-hidden="true"
						class="pointer-events-none absolute {pos} size-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					>
						<path d="M0 8H16M8 0V16" fill="none" stroke="#6B6B66" />
					</svg>
				{/each}
			</div>

			<div class="flex flex-col gap-7 px-6 pt-7 pb-9">
				<div class="flex flex-col gap-3.5">
					<h2 use:highlightMarkerReveal class="text-4xl leading-9 font-semibold tracking-tighter text-ink">{title}</h2>
					<div class="text-md leading-6 text-body">{description}</div>
				</div>
				<div class="flex flex-col gap-2.5 border-t border-dashed border-line pt-4">
					{#each bullets as bullet (bullet)}
						<div class="flex items-center gap-2.5">
							<span class="size-[6px] shrink-0 bg-graphite"></span>
							<span class="text-xs leading-4 font-medium tracking-[0.06em] text-graphite uppercase font-mono">
								{bullet}
							</span>
						</div>
					{/each}
				</div>
				<div
					class="hidden items-center justify-between border-t border-dashed border-line pt-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 min-[961px]:flex"
				>
					<span class="text-xs leading-4 font-medium tracking-[0.08em] text-signal uppercase font-mono">
						<span class="btn-fx-text"><span data-text="Let's talk about this">Let's talk about this</span></span>
					</span>
					<span class="fx-arrow">
						<span><svg width="14" height="14" viewBox="0 0 16 16" class="shrink-0"><path d="M3 8H13M8 3L13 8L8 13" fill="none" stroke="#AA0000" stroke-width="1.4" /></svg></span>
						<span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" class="shrink-0"><path d="M3 8H13M8 3L13 8L8 13" fill="none" stroke="#AA0000" stroke-width="1.4" /></svg></span>
					</span>
				</div>
			</div>
		</button>
	{/snippet}
</ContactDrawer>
