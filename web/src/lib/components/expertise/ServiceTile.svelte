<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		category,
		title,
		description,
		bullets,
		border = true,
		icon
	}: {
		category: string;
		title: string;
		description: string;
		bullets: string[];
		border?: boolean;
		icon: Snippet;
	} = $props();
</script>

<div
	class="flex min-w-0 grow basis-0 flex-col"
	class:border-r={border}
	class:border-line={border}
>
	<div class="flex h-14 shrink-0 items-center justify-between border-b border-dashed border-line px-6">
		<div class="text-xs leading-4 font-medium tracking-[0.08em] text-graphite font-mono">
			{category}
		</div>
		<svg width="14" height="14" viewBox="0 0 16 16" class="shrink-0">
			<path d="M3 13L13 3M5 3h8v8" fill="none" stroke="#A3A39D" stroke-width="1.4" />
		</svg>
	</div>

	<div class="flex h-[340px] shrink-0 items-center justify-center overflow-clip border-b border-dashed border-line opacity-60 grayscale">
		{@render icon()}
	</div>

	<div class="flex flex-col gap-7 px-6 pt-7 pb-9">
		<div class="flex flex-col gap-3.5">
			<div class="text-4xl leading-9 font-semibold tracking-tighter text-ink">{title}</div>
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
	</div>
</div>
