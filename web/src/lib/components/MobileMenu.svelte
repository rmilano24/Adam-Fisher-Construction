<script lang="ts">
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import BlueprintRuler from '$lib/components/BlueprintRuler.svelte';

	let {
		open = $bindable(false),
		links,
		current = undefined
	}: {
		open?: boolean;
		links: { label: string; href: string; id: string }[];
		current?: string;
	} = $props();

	// The nav bar stays above this panel, so the overlay starts below it and sits
	// inside the blueprint rails rather than covering them. Offsets track the ruler +
	// nav heights at each breakpoint: 24+72 normally, 16+60 below 515px.
	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') open = false;
	}

	$effect(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previous;
		};
	});
</script>

<svelte:window {onkeydown} />

{#if open}
	<div
		id="mobile-menu"
		class="fixed top-24 right-rail bottom-rail left-rail z-40 flex flex-col overflow-y-auto border-r border-l border-line bg-ground max-[515px]:top-[76px] max-[515px]:right-rail-mobile max-[515px]:bottom-rail-mobile max-[515px]:left-rail-mobile"
	>
		<!-- Back to home, above the section links -->
		<a
			href="/"
			onclick={() => (open = false)}
			class="flex shrink-0 items-center gap-[10px] border-b border-line px-4 pt-[26px] pb-4"
		>
			<svg width="14" height="10" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true">
				<path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="currentColor" stroke-width="1.8" />
			</svg>
			<span class="font-mono text-2xs leading-14 font-medium tracking-[0.2em] text-graphite">
				HOME
			</span>
		</a>

		<nav class="flex flex-col">
			{#each links as link (link.href)}
				<a
					href={link.href}
					onclick={() => (open = false)}
					class="flex h-[84px] shrink-0 items-center justify-between border-b border-line pr-5 pl-4"
				>
					<span class="font-sans text-5xl leading-44 font-semibold tracking-tightest text-ink">
						{link.label}
					</span>
					<!-- Signal square marks the page you're on -->
					{#if link.id === current}
						<span class="size-[10px] shrink-0 bg-signal"></span>
					{/if}
				</a>
			{/each}
		</nav>

		<!-- Spacer pushes the contact block to the bottom, as drawn -->
		<div class="grow"></div>

		<div class="flex shrink-0 flex-col border-t border-graphite">
			<div class="flex h-[68px] shrink-0 border-b border-line">
				<div class="flex grow basis-0 flex-col justify-center gap-[6px] border-r border-line px-4">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						PHONE
					</span>
					<a href="tel:+18315668014" class="font-sans text-base leading-22 text-graphite">
						(831) 566-8014
					</a>
				</div>
				<div class="flex grow basis-0 flex-col justify-center gap-[6px] px-4">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						HOURS
					</span>
					<span class="font-sans text-base leading-22 text-graphite">Mon–Fri · 7–4</span>
				</div>
			</div>

			<div class="flex h-[68px] shrink-0 border-b border-line">
				<div class="flex min-w-0 grow basis-0 flex-col justify-center gap-[6px] border-r border-line px-4">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						EMAIL
					</span>
					<a
						href="mailto:adam@adamfisherconstruction.com"
						class="truncate font-sans text-sm leading-[20px] text-graphite"
					>
						adam@adamfisherconstruction.com
					</a>
				</div>
				<div class="flex w-[92px] shrink-0 flex-col justify-center gap-[6px] px-[14px]">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						NOW
					</span>
					<span class="font-sans text-base leading-22 text-graphite">Open</span>
				</div>
			</div>

			<ContactDrawer>
				{#snippet trigger(props)}
					<button
						type="button"
						{...props}
						onclick={() => (open = false)}
						class="group flex h-[68px] w-full shrink-0 cursor-pointer bg-signal text-on-signal"
					>
						<span
							class="flex grow items-center px-4 font-sans text-base leading-[20px] font-medium -tracking-tighter"
						>
							START A PROJECT
						</span>
						<span
							class="flex w-[68px] shrink-0 items-center justify-center border-l border-dashed border-on-signal/60"
						>
							<svg width="22" height="16" viewBox="0 0 20 14" class="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" />
							</svg>
						</span>
					</button>
				{/snippet}
			</ContactDrawer>
		</div>
	</div>

	<!-- The real bottom ruler lives at the end of the page, unreachable while body
	     scroll is locked, so redraw it here pinned to the viewport. Full-bleed, like the
	     frame's own rulers, so its corner marks land in the gutters and line up with the
	     top ruler rather than being inset by the rail width. -->
	<div class="fixed inset-x-0 bottom-0 z-40">
		<BlueprintRuler side="bottom" />
	</div>
{/if}
