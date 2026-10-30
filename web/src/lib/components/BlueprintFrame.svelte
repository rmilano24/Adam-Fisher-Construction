<script lang="ts">
	let { children } = $props();

	const hTicksTop =
		'bg-[repeating-linear-gradient(to_right,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-x bg-top';
	const hTicksBottom =
		'bg-[repeating-linear-gradient(to_right,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-x bg-bottom';
	const vTicksLeft =
		'bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-y bg-left';
	const vTicksRight =
		'bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-y bg-right';
</script>

{#snippet corner()}
	<svg width="12" height="12" viewBox="0 0 12 12" class="shrink-0">
		<path d="M6 0v12M0 6h12" fill="none" stroke="var(--color-subtle)" stroke-width="1.5" />
	</svg>
{/snippet}

<div class="flex w-full flex-col bg-ground">
	<div class="flex h-6 w-full shrink-0 border-b border-line">
		<div class="flex w-[25px] shrink-0 items-center justify-center border-r border-line">
			{@render corner()}
		</div>
		<div class="grow {hTicksTop}"></div>
		<div class="flex w-[25px] shrink-0 items-center justify-center border-l border-line">
			{@render corner()}
		</div>
	</div>

	<div class="flex grow">
		<div class="w-6 shrink-0 {vTicksLeft}"></div>
		<div class="flex min-w-0 grow flex-col border-r border-l border-line">
			{@render children()}
		</div>
		<div class="w-6 shrink-0 {vTicksRight}"></div>
	</div>

	<div class="flex h-6 w-full shrink-0 border-t border-line">
		<div class="flex w-[25px] shrink-0 items-center justify-center border-r border-line">
			{@render corner()}
		</div>
		<div class="grow {hTicksBottom}"></div>
		<div class="flex w-[25px] shrink-0 items-center justify-center border-l border-line">
			{@render corner()}
		</div>
	</div>
</div>
