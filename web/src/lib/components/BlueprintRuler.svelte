<script lang="ts">
	let { side }: { side: 'top' | 'bottom' } = $props();

	const hTicks =
		'bg-[repeating-linear-gradient(to_right,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-x';
</script>

{#snippet corner()}
	<svg viewBox="0 0 12 12" class="size-3 shrink-0 max-[515px]:size-2">
		<path d="M6 0v12M0 6h12" fill="none" stroke="var(--color-subtle)" stroke-width="1.5" />
	</svg>
{/snippet}

<!-- Carries its own bg-ground: inside BlueprintFrame the frame already paints it, but
     MobileMenu pins a copy over the page where there is no such ancestor, and the tick
     gradient is transparent between marks. -->
<div
	data-blueprint-ruler={side}
	class="flex h-6 w-full shrink-0 border-line bg-ground max-[515px]:h-4 {side === 'top' ? 'border-b' : 'border-t'}"
>
	<div class="flex w-[25px] shrink-0 items-center justify-center border-r border-line max-[515px]:w-[13px]">
		{@render corner()}
	</div>
	<div class="grow {hTicks} {side === 'top' ? 'bg-top' : 'bg-bottom'}"></div>
	<div class="flex w-[25px] shrink-0 items-center justify-center border-l border-line max-[515px]:w-[13px]">
		{@render corner()}
	</div>
</div>
