<script lang="ts">
	import BlueprintRuler from '$lib/components/BlueprintRuler.svelte';

	let { children } = $props();

	const vTicksLeft =
		'bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-y bg-left';
	const vTicksRight =
		'bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-y bg-right';
</script>

<div class="flex w-full flex-col bg-ground">
	<BlueprintRuler side="top" />

	<div class="flex grow">
		<div class="w-rail shrink-0 max-[515px]:w-rail-mobile {vTicksLeft}"></div>
		<div class="flex min-w-0 grow flex-col border-r border-l border-line">
			{@render children()}
		</div>
		<div class="w-rail shrink-0 max-[515px]:w-rail-mobile {vTicksRight}"></div>
	</div>

	<BlueprintRuler side="bottom" />
</div>
