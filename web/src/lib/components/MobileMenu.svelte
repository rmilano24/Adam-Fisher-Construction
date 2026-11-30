<script lang="ts">
	import { page } from '$app/state';
	import { siteInfo } from '$lib/contactInfo';

	// Contact details from Sanity → Site Settings (with fallbacks).
	const site = $derived(siteInfo(page.data.siteSeo));

	import BlueprintRuler from '$lib/components/BlueprintRuler.svelte';
	import { portal } from '$lib/actions/portal';
	import { smoothScroll } from '$lib/smoothScroll';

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

	// Lock page scroll while open: pause Lenis (it drives wheel/touch scrolling
	// itself, so CSS alone won't stop it) and clip the root scroller. This leaves
	// scrollY untouched (unlike freezing <body> with position:fixed), so GSAP
	// ScrollTriggers -- e.g. the Approach page's pinned stage -- don't see a jump
	// to 0 and re-lay themselves out behind the menu. iOS Safari honors
	// overflow:hidden on <html> since 16; overscroll-behavior stops the rubber-band
	// from chaining to the page. The gutter keeps desktop scrollbars from shifting
	// the layout when they disappear.
	// Close when the window grows to desktop width: the hamburger is hidden from
	// 1056px up (Nav's max-[1056px] breakpoint), so an open menu would otherwise
	// be stranded with no button to close it.
	$effect(() => {
		if (!open) return;
		const desktop = window.matchMedia('(min-width: 1056px)');
		const close = () => {
			if (desktop.matches) open = false;
		};
		close();
		desktop.addEventListener('change', close);
		return () => desktop.removeEventListener('change', close);
	});

	$effect(() => {
		if (!open) return;
		const { style } = document.documentElement;
		const previous = {
			overflow: style.overflow,
			overscrollBehavior: style.overscrollBehavior,
			scrollbarGutter: style.scrollbarGutter
		};
		Object.assign(style, { overflow: 'hidden', overscrollBehavior: 'none', scrollbarGutter: 'stable' });
		smoothScroll.lenis?.stop();
		return () => {
			Object.assign(style, previous);
			smoothScroll.lenis?.start();
		};
	});
</script>

<svelte:window {onkeydown} />

{#if open}
	<!-- The fixed layers are portaled to <body>: on the Approach page this menu
	     renders inside the GSAP-pinned stage, whose transform would otherwise make
	     "fixed" relative to the stage instead of the viewport. The outer element
	     stays put so Svelte can tear the block down normally. -->
	<div class="contents">
	<div use:portal class="contents">
	<div
		id="mobile-menu"
		data-lenis-prevent
		class="fixed top-24 right-rail bottom-rail left-rail z-40 flex flex-col overflow-y-auto overscroll-contain border-r border-l border-line bg-ground max-[515px]:top-[76px] max-[515px]:right-rail-mobile max-[515px]:bottom-rail-mobile max-[515px]:left-rail-mobile"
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
					<a href={site.phoneHref} class="font-sans text-base leading-22 text-graphite">
						{site.phone}
					</a>
				</div>
				<div class="flex grow basis-0 flex-col justify-center gap-[6px] px-4">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						HOURS
					</span>
					<span class="font-sans text-base leading-22 text-graphite">{site.hours}</span>
				</div>
			</div>

			<div class="flex h-[68px] shrink-0 border-b border-line">
				<div class="flex min-w-0 grow basis-0 flex-col justify-center gap-[6px] border-r border-line px-4">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						EMAIL
					</span>
					<a
						href="mailto:{site.email}"
						class="truncate font-sans text-sm leading-[20px] text-graphite"
					>
						{site.email}
					</a>
				</div>
				<div class="flex w-[92px] shrink-0 flex-col justify-center gap-[6px] px-[14px]">
					<span class="font-mono text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted">
						NOW
					</span>
					<span class="font-sans text-base leading-22 text-graphite">Open</span>
				</div>
			</div>

			<a
				href="/contact"
				onclick={() => (open = false)}
				class="btn-fx group flex h-[68px] w-full shrink-0 bg-signal text-on-signal"
			>
				<span
					class="btn-fx-label flex grow items-center px-4 font-sans text-base leading-[20px] font-medium -tracking-tighter"
				>
					<span class="btn-fx-text"><span data-text="START A PROJECT">START A PROJECT</span></span>
				</span>
				<span class="btn-fx-arrow flex w-[68px] shrink-0 items-center justify-center border-l border-on-signal/60">
					<span class="btn-fx-arrow-cur"><svg width="22" height="16" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true">
						<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" />
					</svg></span>
					<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="22" height="16" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true">
						<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" />
					</svg></span>
				</span>
			</a>
		</div>
	</div>

	<!-- The real bottom ruler lives at the end of the page, unreachable while body
	     scroll is locked, so redraw it here pinned to the viewport. Full-bleed, like the
	     frame's own rulers, so its corner marks land in the gutters and line up with the
	     top ruler rather than being inset by the rail width. -->
	<div class="fixed inset-x-0 bottom-0 z-40">
		<BlueprintRuler side="bottom" />
	</div>

	<!-- Same for the top ruler: the page may be scrolled past it, so pin a copy above
	     the (also pinned) nav. -->
	<div class="fixed inset-x-0 top-0 z-50">
		<BlueprintRuler side="top" />
	</div>
	</div>
	</div>
{/if}
