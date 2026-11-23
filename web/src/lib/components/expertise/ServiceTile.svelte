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
			class="group flex min-w-0 grow basis-0 cursor-pointer flex-col text-left transition-colors duration-300 hover:bg-surface-raised {border}"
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
				<svg
					viewBox="0 0 463 340"
					class="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-60"
				>
					<path
						d="M31 0V340M71 0V340M111 0V340M151 0V340M191 0V340M231 0V340M271 0V340M311 0V340M351 0V340M391 0V340M431 0V340M0 10H463M0 50H463M0 90H463M0 130H463M0 170H463M0 210H463M0 250H463M0 290H463M0 330H463"
						fill="none"
						stroke="#D6D6D1"
					/>
				</svg>
				<div class="h-full w-full opacity-60 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0">
					{@render icon()}
				</div>
				<svg
					viewBox="0 0 463 340"
					class="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				>
					<path
						d="M16 24H32M24 16V32M431 24H447M439 16V32M16 316H32M24 308V324M431 316H447M439 308V324"
						fill="none"
						stroke="#6B6B66"
					/>
				</svg>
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
						Let's talk about this
					</span>
					<svg width="14" height="14" viewBox="0 0 16 16" class="shrink-0 transition-transform group-hover:translate-x-1">
						<path d="M3 8H13M8 3L13 8L8 13" fill="none" stroke="#AA0000" stroke-width="1.4" />
					</svg>
				</div>
			</div>
		</button>
	{/snippet}
</ContactDrawer>
