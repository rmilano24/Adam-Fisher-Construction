<script lang="ts">
	import { onMount } from 'svelte';
	import CtaButton from '$lib/components/CtaButton.svelte';
	import type { CtaButton as CtaButtonData, ExpertiseServiceTile } from '$lib/sanity/queries';

	let { services, cta }: { services: ExpertiseServiceTile[]; cta: CtaButtonData } = $props();

	let activeKey = $state<string | undefined>(services[0]?.serviceKey);
	let activeService = $derived(services.find((service) => service.serviceKey === activeKey) ?? services[0]);

	// A zero-height band at the vertical center of the viewport: whichever grid
	// tile it's currently inside becomes the active tab, mirroring the
	// "top center" / "bottom center" ScrollTrigger pairing used for the
	// homepage's expertise tabs (see Expertise.svelte), without needing GSAP
	// since these tiles aren't otherwise transformed.
	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) activeKey = entry.target.id;
				}
			},
			{ rootMargin: '-50% 0px -50% 0px', threshold: 0 }
		);

		const targets = services
			.map((service) => document.getElementById(service.serviceKey))
			.filter((el): el is HTMLElement => el !== null);
		targets.forEach((el) => observer.observe(el));

		return () => observer.disconnect();
	});

	// Basic custom dropdown for the mobile "jump to" bar -- independent of the
	// hamburger menu, closes on outside click, Escape, or picking an item.
	let jumpOpen = $state(false);
	let jumpEl: HTMLElement;

	function closeJump() {
		jumpOpen = false;
	}

	function handleWindowClick(e: MouseEvent) {
		if (jumpOpen && jumpEl && !jumpEl.contains(e.target as Node)) closeJump();
	}

	function handleWindowKeydown(e: KeyboardEvent) {
		if (jumpOpen && e.key === 'Escape') closeJump();
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleWindowKeydown} />

{#snippet navItem(service: ExpertiseServiceTile, isLast: boolean, minWidthClass: string)}
	<a
		href="#{service.serviceKey}"
		aria-current={activeKey === service.serviceKey ? 'true' : undefined}
		class="fx-roll relative flex {minWidthClass} grow basis-0 items-center px-3.5 transition-colors duration-300 ease-in-out motion-reduce:transition-none {activeKey ===
		service.serviceKey
			? 'bg-surface-hover'
			: 'hover:bg-surface-hover'} {isLast ? '' : 'border-r border-line'}"
	>
		{#if activeKey === service.serviceKey}
			<span class="absolute top-3 left-3.5 size-1.5 bg-signal"></span>
		{/if}
		<span class="w-full text-sm leading-18 tracking-tight text-ink">
			<span class="btn-fx-text"><span data-text={service.navLabel ?? service.title}>{service.navLabel ?? service.title}</span></span>
		</span>
	</a>
{/snippet}

{#snippet subNavCta()}
	{#if cta}
		<div class="shrink-0">
			<CtaButton {cta} class="h-full" arrowWidth="w-16" />
		</div>
	{/if}
{/snippet}

<nav aria-label="Service categories" class="shrink-0 text-xs leading-4 antialiased">
	<!-- Full desktop, 1024 and up: no eyebrow row -- just the title, free to
	     wrap onto a second line as items narrow. Evenly distributed flex-grow
	     items always fit this width, so there's nothing to scroll. -->
	<div class="hidden h-[76px] border-b border-line min-[1024px]:flex">
		{#each services as service, i (service._key)}
			{@render navItem(service, i === services.length - 1, 'min-w-0')}
		{/each}

		{@render subNavCta()}
	</div>

	<!-- Tablet, 1023 down to 768: same no-eyebrow item, but with a floor on
	     width so titles don't get crushed -- items scroll horizontally past
	     that floor instead, with a fade cueing more content and the CTA
	     pinned outside the scroll track. -->
	<div class="hidden h-[76px] border-b border-line min-[768px]:max-[1023px]:flex">
		<div class="relative flex min-w-0 grow">
			<div class="flex grow overflow-x-auto">
				{#each services as service, i (service._key)}
					{@render navItem(service, i === services.length - 1, 'min-w-[140px] shrink-0')}
				{/each}
			</div>

			<!-- Cues that the tab row scrolls horizontally past this edge; sits
			     flush against the fixed CTA below, not inside the scroll track. -->
			<div class="pointer-events-none absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-ground to-transparent"></div>
		</div>

		{@render subNavCta()}
	</div>

	{#if activeService}
		<div bind:this={jumpEl} class="relative hidden border-b border-line max-[767px]:block">
			<button
				type="button"
				aria-expanded={jumpOpen}
				aria-controls="jump-to-panel"
				onclick={() => (jumpOpen = !jumpOpen)}
				class="flex h-[52px] w-full bg-surface-hover text-left"
			>
				<div class="flex min-w-0 grow items-center gap-2.5 pl-3">
					<span class="shrink-0 text-3xs leading-12 font-medium tracking-[0.16em] text-muted uppercase font-mono">
						Jump to
					</span>
					<span class="size-1.5 shrink-0 bg-signal"></span>
					<span class="min-w-0 truncate text-md leading-18 tracking-tight text-ink">
						{activeService.navLabel ?? activeService.title}
					</span>
				</div>
				<div class="flex w-[52px] shrink-0 items-center justify-center border-l border-line">
					<svg
						width="12"
						height="8"
						viewBox="0 0 12 8"
						class="shrink-0 transition-transform duration-200 {jumpOpen ? 'rotate-180' : ''}"
					>
						<path d="M1 1.5l5 5 5-5" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
					</svg>
				</div>
			</button>

			{#if jumpOpen}
				<div
					id="jump-to-panel"
					class="absolute inset-x-0 top-full z-30 border-b border-line bg-surface-hover shadow-[0_8px_16px_rgba(0,0,0,0.12)]"
				>
					{#each services as service, i (service._key)}
						<a
							href="#{service.serviceKey}"
							onclick={closeJump}
							aria-current={activeKey === service.serviceKey ? 'true' : undefined}
							class="flex items-center gap-3 border-t border-line px-3 py-3 {activeKey === service.serviceKey
								? 'bg-surface'
								: ''}"
						>
							<span class="w-5 shrink-0 text-2xs leading-14 font-medium font-mono {activeKey === service.serviceKey
								? 'text-signal'
								: 'text-muted'}">
								{String(i + 1).padStart(2, '0')}
							</span>
							<span class="text-base leading-6 font-medium tracking-tight text-ink">
								{service.navLabel ?? service.title}
							</span>
							{#if activeKey === service.serviceKey}
								<span class="ml-auto size-1.5 shrink-0 bg-signal"></span>
							{/if}
						</a>
					{/each}
				</div>
			{/if}
		</div>
	{/if}
</nav>
