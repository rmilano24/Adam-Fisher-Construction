<script lang="ts">
	import { onMount } from 'svelte';
	import gsap from 'gsap';
	import ScrollTrigger from 'gsap/ScrollTrigger';
	import ServiceIcon from '$lib/components/expertise/ServiceIcon.svelte';
	import { drawOnScroll } from '$lib/actions/drawOnScroll';
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import { projectTypeByServiceKey } from '$lib/serviceProjectType';
	import type { ExpertiseTeaserSection, ServiceKey } from '$lib/sanity/queries';

	let { section }: { section: ExpertiseTeaserSection } = $props();

	type Card = {
		key: string;
		serviceKey: ServiceKey;
		title: string;
		description: string;
		bullets: string[];
		ctaLabel: string;
		ctaHref: string;
		ctaDrawer: boolean;
	};

	// Fallback cards, used only if Homepage → Expertise teaser → Service cards
	// is empty in Sanity (the live content comes from there).
	const fallbackTabs: Card[] = ([
		{
			serviceKey: 'new-construction',
			title: 'New Construction',
			description:
				'Ground-up builds planned and managed from permits through final walkthrough.',
			bullets: ['Custom home builds', 'Site planning & permitting', 'Full project management'],
			ctaLabel: "LET'S TALK ABOUT THIS"
		},
		{
			serviceKey: 'additions-adus',
			title: 'Additions + ADUs',
			description: 'Add the square footage you need without starting from scratch.',
			bullets: ['Room & second-story additions', 'Accessory dwelling units', 'Garage conversions'],
			ctaLabel: "LET'S TALK ABOUT THIS"
		},
		{
			serviceKey: 'renovations-remodels',
			title: 'Renovations + Remodels',
			description:
				'Thoughtful updates that improve the way your home looks, functions and feels — from a focused room refresh to a complete home remodel.',
			bullets: ['Kitchens & baths', 'Whole-home remodels', 'Layout & structural changes'],
			ctaLabel: "LET'S TALK ABOUT THIS"
		},
		{
			serviceKey: 'windows-siding',
			title: 'Windows + Siding',
			description:
				'Durable, energy-efficient exteriors that protect the home and sharpen its curb appeal.',
			bullets: ['Window replacement', 'Siding & trim', 'Weatherproofing'],
			ctaLabel: "LET'S TALK ABOUT THIS"
		},
		{
			serviceKey: 'decks-outdoor-living',
			title: 'Decks + Outdoor Living',
			description: 'Outdoor spaces built to handle the Central Coast climate year-round.',
			bullets: ['Decks & patios', 'Pergolas & covered living', 'Outdoor kitchens'],
			ctaLabel: "LET'S TALK ABOUT THIS"
		},
		{
			serviceKey: 'general-contracting',
			title: 'General Contracting',
			description:
				'Adam personally oversees every trade and phase so the project stays on schedule and on budget.',
			bullets: ['Subcontractor management', 'Scheduling & budgeting', 'Permits & inspections'],
			ctaLabel: "LET'S TALK ABOUT THIS"
		}
	] as Omit<Card, 'key' | 'ctaHref' | 'ctaDrawer'>[]).map((t) => ({
		...t,
		key: t.serviceKey,
		ctaHref: '/contact',
		ctaDrawer: true
	}));

	const tabs: Card[] = $derived(
		section?.services?.length
			? section.services.map((s) => ({
					key: s._key,
					serviceKey: s.serviceKey,
					title: s.tabLabel ?? '',
					description: s.description ?? '',
					bullets: s.scopeItems ?? [],
					ctaLabel: s.cta?.label ?? '',
					ctaHref: s.cta?.href || '/projects',
					ctaDrawer: s.cta?.actionType === 'drawer'
				}))
			: fallbackTabs
	);

	let cardEls: HTMLElement[] = [];
	let imgEls: HTMLElement[] = [];
	let tintEls: HTMLElement[] = [];
	let wrapperEl: HTMLElement;
	let progressEl: HTMLElement;
	let activeIndex = $state(0);

	const STICKY_NAV_HEIGHT = 56;

	// Tab row overflow: fades show at whichever edge has hidden labels.
	let tabRowEl = $state<HTMLElement>();
	let tabButtonEls: HTMLElement[] = [];
	let moreLeft = $state(false);
	let moreRight = $state(false);

	function updateTabOverflow() {
		if (!tabRowEl) return;
		const { scrollLeft, scrollWidth, clientWidth } = tabRowEl;
		moreLeft = scrollLeft > 4;
		moreRight = scrollWidth - scrollLeft - clientWidth > 4;
	}

	$effect(() => {
		const el = tabRowEl;
		if (!el) return;
		updateTabOverflow();
		const ro = new ResizeObserver(updateTabOverflow);
		ro.observe(el);
		return () => ro.disconnect();
	});

	// When the row is cut off, keep the active label in view as you scroll the page.
	$effect(() => {
		const row = tabRowEl;
		const btn = tabButtonEls[activeIndex];
		if (!row || !btn || row.scrollWidth <= row.clientWidth) return;
		const left = btn.offsetLeft - 24;
		const right = btn.offsetLeft + btn.offsetWidth + 24 - row.clientWidth;
		if (row.scrollLeft > left) row.scrollTo({ left, behavior: 'smooth' });
		else if (row.scrollLeft < right) row.scrollTo({ left: right, behavior: 'smooth' });
	});

	function goTo(i: number, behavior?: ScrollBehavior) {
		const card = cardEls[i];
		if (!card) return;
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const resolvedBehavior = behavior ?? (prefersReducedMotion ? 'auto' : 'smooth');

		// scrollIntoView reads the card's current (possibly GSAP-transformed)
		// bounding rect, which is wrong for cards we've already scrolled past --
		// their parallax offset un-animates mid-scroll, so the target drifts and
		// backward jumps land short. offsetTop is a layout value transforms
		// never touch, so it stays correct regardless of scroll direction.
		const wrapper = card.offsetParent as HTMLElement | null;
		if (!wrapper) {
			card.scrollIntoView({ behavior: resolvedBehavior, block: 'start' });
			return;
		}
		const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
		const targetY = wrapperTop + card.offsetTop - STICKY_NAV_HEIGHT;
		window.scrollTo({ top: targetY, behavior: resolvedBehavior });
	}

	function syncHash(i: number) {
		const key = tabs[i]?.serviceKey;
		if (key) history.replaceState(null, '', `#${key}`);
	}

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		// Stacking parallax at every width (only transforms + opacity, which
		// phones composite cheaply). Reduced motion keeps a plain scrolling stack.
		const canParallax = !prefersReducedMotion;

		const triggers: ScrollTrigger[] = [];

		cardEls.forEach((card, i) => {
			// Lightweight: just tracks which card is in view for the sticky nav
			// strip below. No transforms, so this always runs.
			triggers.push(
				ScrollTrigger.create({
					trigger: card,
					start: 'top center',
					end: 'bottom center',
					onEnter: () => {
						activeIndex = i;
						syncHash(i);
					},
					onEnterBack: () => {
						activeIndex = i;
						syncHash(i);
					}
				})
			);

			// Skip the first card -- it has nothing behind it to push away.
			if (!canParallax || i === 0) return;

			const previousCard = cardEls[i - 1];
			const previousImg = imgEls[i - 1];
			const previousTint = tintEls[i - 1];
			if (!previousCard) return;

			const tl = gsap.timeline({
				defaults: { ease: 'none', duration: 1 },
				scrollTrigger: {
					trigger: card,
					start: 'top bottom',
					end: 'top top',
					scrub: 0.5,
					invalidateOnRefresh: true
				}
			});

			tl.fromTo(previousCard, { yPercent: 0 }, { yPercent: 50 });
			// Shift only, no rotate -- keeps the illustration's own straight
			// lines from skewing, same reasoning as the divider line fix.
			if (previousImg) {
				tl.fromTo(previousImg, { yPercent: 0 }, { yPercent: -25 }, '<');
			}
			if (previousTint) {
				tl.fromTo(previousTint, { opacity: 0 }, { opacity: 0.45 }, '<');
			}

			if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
		});

		// Thin progress bar in the sticky strip, reflecting scroll position across
		// the whole card stack. Set directly via GSAP, not Svelte state, so it
		// updates every scroll frame without going through reactivity.
		if (wrapperEl && progressEl) {
			triggers.push(
				ScrollTrigger.create({
					trigger: wrapperEl,
					start: 'top top',
					end: 'bottom bottom',
					scrub: true,
					onUpdate: (self) => gsap.set(progressEl, { scaleX: self.progress })
				})
			);
		}

		// Deep link support: if the URL already names a service on load, jump to
		// it immediately (no smooth scroll -- this is a landing position, not a
		// user-initiated navigation).
		const hashIndex = tabs.findIndex((tab) => tab.serviceKey === window.location.hash.slice(1));
		if (hashIndex > 0) {
			goTo(hashIndex, 'auto');
		}

		return () => {
			triggers.forEach((trigger) => trigger.kill());
		};
	});
</script>

<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
	<div class="flex items-end justify-between px-6 py-8 max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
		<div class="flex flex-col gap-5">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					{section.eyebrow}
				</div>
			</div>
			<h2 use:highlightMarkerReveal class="text-7xl leading-[64px] font-semibold tracking-tightest text-ink max-[640px]:text-5xl max-[640px]:leading-40">{section.headline}</h2>
		</div>
		<div class="w-[440px] shrink-0 text-lg leading-[27px] font-regular text-ink max-[960px]:w-full max-[640px]:text-md max-[640px]:leading-[23px]">
			{section.description}
		</div>
	</div>

	<div bind:this={wrapperEl} class="relative shrink-0">
		<nav
			aria-label="Expertise categories"
			class="sticky top-0 z-20 h-14 w-full border-b border-line bg-ground"
		>
			<!-- Wider screens: every category, spread across the bar. Scrolls
			     sideways only if they don't fit, with a fade at the cut-off edge. -->
			<div
				bind:this={tabRowEl}
				onscroll={updateTabOverflow}
				class="flex h-full items-center justify-between gap-10 overflow-x-auto px-6 [scrollbar-width:none] max-[640px]:hidden [&::-webkit-scrollbar]:hidden"
			>
				{#each tabs as tab, i (tab.key)}
					<button
						type="button"
						bind:this={tabButtonEls[i]}
						onclick={() => goTo(i)}
						aria-current={i === activeIndex ? 'true' : undefined}
						class="group flex shrink-0 cursor-pointer items-center gap-2 text-2xs leading-[14px] font-medium tracking-[0.15em] uppercase transition-colors font-mono {i ===
						activeIndex
							? 'text-ink'
							: 'fx-roll text-muted hover:text-ink'}"
					>
						<span
							class="size-[5px] shrink-0 {i === activeIndex ? 'bg-signal' : 'bg-line group-hover:bg-graphite'}"
						></span>
						<!-- Same text roll as the main nav; the active tab stays still. -->
						<span class="btn-fx-text"><span data-text={tab.title}>{tab.title}</span></span>
					</button>
				{/each}
			</div>
			<div
				aria-hidden="true"
				class="pointer-events-none absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-ground to-transparent transition-opacity duration-200 max-[640px]:hidden"
				class:opacity-0={!moreLeft}
			></div>
			<div
				aria-hidden="true"
				class="pointer-events-none absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-ground to-transparent transition-opacity duration-200 max-[640px]:hidden"
				class:opacity-0={!moreRight}
			></div>

			<!-- Phones: a sideways row of six labels is hard to use, so show just
			     where you are. The progress line below carries the rest. -->
			<div
				class="flex h-full items-center gap-2 px-6 text-2xs leading-[14px] font-medium tracking-[0.15em] uppercase font-mono min-[641px]:hidden"
				aria-live="polite"
			>
				<span class="size-[5px] shrink-0 bg-signal"></span>
				<span class="text-muted tabular-nums">
					{String(activeIndex + 1).padStart(2, '0')} / {String(tabs.length).padStart(2, '0')}
				</span>
				<span class="text-subtle">·</span>
				<span class="truncate text-ink">{tabs[activeIndex]?.title}</span>
			</div>

			<div
				bind:this={progressEl}
				class="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-signal"
			></div>
		</nav>

		<div class="flex shrink-0 flex-col">
			{#each tabs as tab, i (tab.key)}
				<div
					bind:this={cardEls[i]}
					class="relative flex min-h-screen w-full scroll-mt-14 shrink-0 flex-col overflow-clip border-t border-graphite bg-surface-raised"
				>
				<div class="flex h-14 shrink-0 items-center justify-between border-b border-line px-6">
					<div class="text-lg leading-[22px] font-medium tracking-tight text-ink">{tab.title}</div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.15em] text-muted uppercase font-mono">
						{String(i + 1).padStart(2, '0')} / {String(tabs.length).padStart(2, '0')}
					</div>
				</div>
				<!-- Stacked (below 960px): the illustration panel takes the card's spare
				     height (at least 320px) and the text sits right under it, instead of the
				     text being centred in a tall empty band. Cards stay full-screen at every
				     width for the stacking scroll. -->
				<div class="flex grow max-[960px]:flex-col">
					<div class="relative w-[45%] shrink-0 overflow-clip border-r border-line max-[960px]:min-h-[320px] max-[960px]:w-full max-[960px]:grow max-[960px]:border-r-0 max-[960px]:border-b">
						<!-- Drafts in as the card lands (its top nears the top of the screen). -->
						<div bind:this={imgEls[i]} use:drawOnScroll={{ start: 'top 40%' }} class="h-full w-full max-[960px]:absolute max-[960px]:inset-0">
							<ServiceIcon serviceKey={tab.serviceKey} class="block h-full w-full" />
						</div>
						<!-- Corner + marks at a fixed size, each pinned to its own corner so they
						     stay put however the panel is sized (16px, centred 32px in, per design). -->
						{#each ['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'] as pos (pos)}
							<svg viewBox="0 0 16 16" aria-hidden="true" class="pointer-events-none absolute {pos} size-4">
								<path d="M0 8H16M8 0V16" fill="none" stroke="#B3B3AF" />
							</svg>
						{/each}
					</div>
					<div class="flex grow basis-0 flex-col justify-center gap-10 px-8 pt-8 pb-7 max-[960px]:grow-0 max-[960px]:basis-auto max-[960px]:justify-start">
						<div class="flex flex-col gap-[18px]">
							<h3 use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-tightest text-ink max-[640px]:text-3xl max-[640px]:leading-[30px] max-[640px]:tracking-[-0.035em]">
								{tab.title}
							</h3>
							<div class="text-base leading-[26px] font-regular text-muted max-[640px]:text-sm max-[640px]:leading-[21px]">
								{tab.description}
							</div>
						</div>
						<div class="flex flex-col border-t border-graphite">
							{#each tab.bullets as bullet, b (b)}
								<div class="flex justify-between border-b border-line py-3">
									<div class="text-md leading-[18px] font-regular text-ink max-[640px]:text-sm">{bullet}</div>
								</div>
							{/each}
						</div>
						<div class="flex items-center gap-8 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-4">
							{#snippet ctaInner()}
								<span class="btn-fx-label flex items-center px-[18px] text-sm leading-[18px] font-medium tracking-tightest text-ink max-[640px]:grow max-[640px]:px-5">
									<span class="btn-fx-text"><span data-text={tab.ctaLabel}>{tab.ctaLabel}</span></span>
								</span>
								<span class="btn-fx-arrow flex w-12 shrink-0 items-center justify-center border-l border-graphite">
									<span class="btn-fx-arrow-cur"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
										<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
									</svg></span>
									<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
										<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
									</svg></span>
								</span>
							{/snippet}
							{#if tab.ctaLabel}
								{#if tab.ctaDrawer}
									<ContactDrawer initialProjectType={projectTypeByServiceKey[tab.serviceKey]}>
										{#snippet trigger(props)}
											<button type="button" {...props} class="btn-fx group flex h-12 cursor-pointer border border-graphite max-[640px]:w-full">{@render ctaInner()}</button>
										{/snippet}
									</ContactDrawer>
								{:else}
									<a href={tab.ctaHref} class="btn-fx group flex h-12 border border-graphite max-[640px]:w-full">{@render ctaInner()}</a>
								{/if}
							{/if}
						</div>
					</div>
				</div>
				<div bind:this={tintEls[i]} class="pointer-events-none absolute inset-0 bg-ink opacity-0"></div>
			</div>
		{/each}
		</div>
	</div>
</section>
