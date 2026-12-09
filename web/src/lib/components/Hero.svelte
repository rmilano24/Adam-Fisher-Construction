<script lang="ts">
	import { abbreviateState, telHref } from '$lib/contactInfo';
	import Photo from '$lib/components/Photo.svelte';
	import type { FeaturedProject, HeroSection, SiteSettings } from '$lib/sanity/queries';
	import CtaButton from '$lib/components/CtaButton.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';

	let {
		hero,
		siteSettings,
		featuredProject
	}: { hero: HeroSection; siteSettings?: SiteSettings | null; featuredProject?: FeaturedProject | null } =
		$props();

	// Until the project pages launch, the hero photo is just a photo: no link
	// and no "Featured project" button. Flip to true to bring both back.
	const LINK_FEATURED = false;
	const linkedProject = $derived(LINK_FEATURED ? featuredProject : null);

	// The hero's own photo (set in the Studio) wins; otherwise the featured
	// project's photo.
	const heroImage = $derived(hero.photo?.asset ? hero.photo : featuredProject?.heroPhoto);

	const metaItems = $derived(
		siteSettings
			? [
					{ label: 'License', value: siteSettings.licenseNumber, href: undefined },
					{ label: 'Based', value: abbreviateState(siteSettings.officeLocation), href: undefined },
					{ label: 'Est.', value: String(siteSettings.foundedYear), href: undefined },
					{
						label: 'Phone',
						value: siteSettings.phone,
						// Tap to call on phones (and opens FaceTime/your dialer on desktop).
						href: siteSettings.phone ? telHref(siteSettings.phone) : undefined
					}
				]
			: []
	);

	// The photo fills the column right of the 519px copy column (plus the rails)
	// on desktop, and the full width once the hero stacks below 960px. On phones
	// it claims 75vw so 3x screens pick the 960px file instead of 1280px -- a
	// third of the bytes, and no visible difference on a photo.
	const HERO_SIZES = '(max-width: 640px) 75vw, (max-width: 960px) 100vw, calc(100vw - 570px)';
</script>

<!-- 104px = top ruler (h-6, 24px) + nav (h-20, 80px) from BlueprintFrame/Nav, so the
     hero fills exactly what's left of the first viewport. Below 1056px the nav is 72px,
     so the offset drops to 96px. Below 960px the hero stacks and the height is content-led. -->
<section
	class="flex h-[calc(100vh-104px)] shrink-0 text-xs leading-[16px] max-[1056px]:h-[calc(100vh-96px)] max-[960px]:h-auto max-[960px]:flex-col"
>
	<div
		class="flex w-col shrink-0 flex-col justify-between border-r border-line px-6 pt-[52px] pb-6 max-[960px]:w-full max-[960px]:justify-start max-[960px]:gap-14 max-[960px]:border-r-0 max-[960px]:pt-14 max-[960px]:pb-8 max-[640px]:gap-5 max-[640px]:px-4 max-[640px]:pt-8 max-[640px]:pb-7"
	>
		<h1
			use:highlightMarkerReveal
			class="text-8xl leading-72 font-semibold tracking-tightest text-balance text-ink max-[960px]:w-[560px] max-[960px]:max-w-full max-[640px]:text-6xl max-[640px]:leading-48"
		>
			{hero.headline}
		</h1>
		<div class="flex flex-col gap-9 max-[960px]:flex-row max-[960px]:items-end max-[960px]:justify-between max-[960px]:gap-6 max-[727px]:flex-col max-[727px]:items-stretch max-[727px]:gap-5 max-[640px]:gap-6">
			<div
				class="w-[400px] text-3xl leading-36 font-regular tracking-tighter text-balance text-graphite max-[960px]:w-[380px] max-[960px]:shrink-0 max-[960px]:text-2xl max-[960px]:leading-8 max-[727px]:w-full max-[640px]:text-xl max-[640px]:leading-26 max-[640px]:tracking-[-0.02em]"
			>
				{hero.subheadline}
			</div>
			{#if hero.cta}
				<!-- Full-width on phones (design: 52px tall, 56px arrow cell). -->
				<CtaButton cta={hero.cta} class="h-[52px] w-fit shrink-0 max-[640px]:w-full" arrowWidth="w-[54px] max-[640px]:w-14" />
			{/if}
		</div>
	</div>

	<div class="flex min-w-0 grow flex-col max-[960px]:w-full max-[960px]:border-t max-[960px]:border-line">
		<div class="meta-row flex h-[76px] w-full shrink-0">
			{#each metaItems as item, i (item.label)}
				<div
					class="meta-cell flex min-w-0 grow basis-0 flex-col justify-center gap-2 px-5"
					class:border-r={i < metaItems.length - 1}
					class:border-line={i < metaItems.length - 1}
				>
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted uppercase font-mono max-[640px]:text-3xs max-[640px]:leading-12">
						{item.label}
					</div>
					<div class="text-lg leading-[22px] font-regular tracking-tight text-graphite max-[640px]:text-sm max-[640px]:leading-[18px] max-[640px]:tracking-normal">
						{#if item.href}
							<a href={item.href} class="transition-colors duration-300 ease-in-out hover:text-signal focus-visible:text-signal">
								{item.value}
							</a>
						{:else}
							{item.value}
						{/if}
					</div>
				</div>
			{/each}
		</div>

		<svelte:element
			this={linkedProject ? 'a' : 'div'}
			href={linkedProject ? `/projects/${linkedProject.slug}` : undefined}
			class="relative isolate grow basis-0 overflow-clip border-t border-line bg-placeholder max-[960px]:h-[560px] max-[960px]:grow-0 max-[960px]:basis-auto"
		>
			<!-- The biggest thing above the fold: high priority + preloaded (see Photo). -->
			<Photo
				image={heroImage}
				alt={heroImage?.alt ?? featuredProject?.name ?? ''}
				sizes={HERO_SIZES}
				widths={[640, 960, 1280, 1600]}
				priority
			/>
			{#if linkedProject}
				<!-- Button effect (.btn-fx) when the card itself is hovered (the whole
				     photo stays clickable); the ↗ arrow pushes out diagonally. -->
				<div class="btn-fx absolute right-6 bottom-6 flex bg-surface max-[640px]:right-4 max-[640px]:bottom-4 max-[640px]:left-4">
					<span class="btn-fx-label flex flex-col gap-[6px] px-5 py-4 text-ink max-[640px]:grow">
						<span class="text-3xs leading-[12px] font-medium tracking-[0.2em] text-muted font-mono transition-colors duration-300 ease-in-out [.btn-fx:hover_&]:text-subtle">
							FEATURED PROJECT
						</span>
						<span class="text-xl leading-6 font-medium tracking-tight max-[640px]:text-base max-[640px]:leading-20 max-[640px]:tracking-normal"><span class="btn-fx-text"><span data-text={linkedProject.name}>{linkedProject.name}</span></span></span>
					</span>
					<span class="btn-fx-arrow btn-fx-arrow--diagonal w-nav-mobile shrink-0 border-l border-line">
						<span class="btn-fx-arrow-cur"><svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0"><path d="M3 13L13 3M5 3h8v8" fill="none" stroke="#1C1C1C" stroke-width="1.6" /></svg></span>
						<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0"><path d="M3 13L13 3M5 3h8v8" fill="none" stroke="#1C1C1C" stroke-width="1.6" /></svg></span>
					</span>
				</div>
			{/if}
		</svelte:element>
	</div>
</section>

<style>
	/* The meta strip (License / Based / Est. / Phone) switches to a 2x2 grid
	   wherever four across would wrap the phone number:
	   - 960–1260px: the hero is still two columns, so the strip sits in the narrow
	     right-hand column (four across fits again from ~1238px; 1260 leaves room
	     for wider system fonts, e.g. Segoe UI on Windows)
	   - 719–959px: the hero has stacked and the strip spans the full width, so
	     it's four across, as drawn on Home - Tablet
	   - 718px and below: four across gets cramped again, back to 2x2 */
	@media (min-width: 960px) and (max-width: 1260px), (max-width: 718px) {
		.meta-row {
			display: grid;
			grid-template-columns: 1fr 1fr;
			height: auto;
		}

		.meta-cell {
			height: 76px;
			border-right: 1px solid var(--color-line);
			border-bottom: 1px solid var(--color-line);
		}

		/* No rule on the outer right edge or under the bottom row */
		.meta-cell:nth-child(2n) {
			border-right: 0;
		}

		.meta-cell:nth-child(n + 3) {
			border-bottom: 0;
		}
	}
</style>
