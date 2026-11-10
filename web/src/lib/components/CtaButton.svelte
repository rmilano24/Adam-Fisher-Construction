<script lang="ts">
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import type { CtaButton as CtaButtonData } from '$lib/sanity/queries';

	let {
		cta,
		class: className = 'h-[52px] w-fit shrink-0',
		arrowWidth = 'w-[54px]'
	}: { cta: CtaButtonData; class?: string; arrowWidth?: string } = $props();
</script>

{#snippet ctaContent()}
	<span class="flex grow items-center px-5 text-sm leading-[18px] font-medium tracking-wide text-on-signal">
		{cta.label}
	</span>
	<span class="flex {arrowWidth} shrink-0 items-center justify-center border-l border-dashed border-on-signal/dashed">
		<svg width="20" height="14" viewBox="0 0 20 14" class="shrink-0 transition-transform group-hover:translate-x-1">
			<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
		</svg>
	</span>
{/snippet}

{#if cta.actionType === 'drawer'}
	<ContactDrawer>
		{#snippet trigger(props)}
			<button type="button" {...props} class="group flex cursor-pointer bg-signal {className}">
				{@render ctaContent()}
			</button>
		{/snippet}
	</ContactDrawer>
{:else}
	<a href={cta.href} class="group flex bg-signal {className}">
		{@render ctaContent()}
	</a>
{/if}
