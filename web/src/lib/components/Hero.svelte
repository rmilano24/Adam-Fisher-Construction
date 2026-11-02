<script lang="ts">
	import { gsap } from 'gsap';
	import { onMount } from 'svelte';
	import { urlFor } from '$lib/sanity/image';
	import type { FeaturedProject, HeroSection, SiteSettings } from '$lib/sanity/queries';
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';

	let {
		hero,
		siteSettings,
		featuredProject
	}: { hero: HeroSection; siteSettings?: SiteSettings | null; featuredProject?: FeaturedProject | null } =
		$props();

	let headline: HTMLDivElement;
	let subcopy: HTMLDivElement;
	let cta: HTMLDivElement;
	let meta: HTMLDivElement;
	let photo: HTMLDivElement;

	onMount(() => {
		const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
		tl.from(headline, { opacity: 0, y: 24, duration: 0.7 })
			.from(subcopy, { opacity: 0, y: 16, duration: 0.6 }, '-=0.4')
			.from(cta, { opacity: 0, y: 16, duration: 0.6 }, '-=0.45')
			.from(meta.children, { opacity: 0, y: 10, duration: 0.5, stagger: 0.08 }, '-=0.5')
			.from(photo, { opacity: 0, scale: 1.03, duration: 0.9 }, '-=0.6');
	});

	const metaItems = $derived(
		siteSettings
			? [
					{ label: 'License', value: siteSettings.licenseNumber },
					{ label: 'Based', value: siteSettings.officeLocation },
					{ label: 'Est.', value: String(siteSettings.foundedYear) },
					{ label: 'Phone', value: siteSettings.phone }
				]
			: []
	);

	const backgroundUrl = $derived(
		featuredProject?.heroPhoto?.asset
			? urlFor(featuredProject.heroPhoto).width(1600).quality(80).url()
			: undefined
	);
</script>

<!-- 104px = top ruler (h-6, 24px) + nav (h-20, 80px) from BlueprintFrame/Nav,
     so the hero fills exactly what's left of the first viewport. -->
<section class="flex h-[calc(100vh-104px)] shrink-0 text-xs leading-[16px]">
	<div
		class="flex w-col shrink-0 flex-col justify-between border-r border-line px-6 pt-[52px] pb-6"
	>
		<div bind:this={headline} class="text-8xl leading-72 font-semibold tracking-tightest text-ink">
			{hero.headline}
		</div>
		<div class="flex flex-col gap-9">
			<div
				bind:this={subcopy}
				class="w-[400px] text-3xl leading-36 font-regular tracking-tighter text-graphite"
			>
				{hero.subheadline}
			</div>
			{#if hero.cta}
				{#snippet ctaContent()}
					<span class="flex items-center pr-5 pl-[17px] text-sm leading-[18px] font-medium tracking-wide text-on-signal">
						{hero.cta.label}
					</span>
					<span class="flex w-[54px] shrink-0 items-center justify-center border-l border-dashed border-on-signal/dashed">
						<svg width="20" height="14" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
						</svg>
					</span>
				{/snippet}
				<div bind:this={cta}>
					{#if hero.cta.actionType === 'drawer'}
						<ContactDrawer>
							{#snippet trigger(props)}
								<button type="button" {...props} class="flex h-[52px] w-fit shrink-0 cursor-pointer bg-signal">
									{@render ctaContent()}
								</button>
							{/snippet}
						</ContactDrawer>
					{:else}
						<a href={hero.cta.href} class="flex h-[52px] w-fit shrink-0 bg-signal">
							{@render ctaContent()}
						</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>

	<div class="flex min-w-0 grow flex-col">
		<div bind:this={meta} class="flex h-[76px] w-full shrink-0">
			{#each metaItems as item, i (item.label)}
				<div
					class="flex min-w-0 grow basis-0 flex-col justify-center gap-2 px-5"
					class:border-r={i < metaItems.length - 1}
					class:border-line={i < metaItems.length - 1}
				>
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted uppercase font-mono">
						{item.label}
					</div>
					<div class="text-lg leading-[22px] font-regular tracking-tight text-graphite">
						{item.value}
					</div>
				</div>
			{/each}
		</div>

		<div
			bind:this={photo}
			class="relative grow basis-0 overflow-clip border-t border-line bg-placeholder bg-cover bg-center"
			style={backgroundUrl ? `background-image: url('${backgroundUrl}')` : undefined}
		>
			{#if featuredProject}
				<a href="/projects/{featuredProject.slug}" class="absolute right-6 bottom-6 flex bg-surface">
					<span class="flex flex-col gap-[6px] px-5 py-4">
						<span class="text-3xs leading-[12px] font-medium tracking-[0.2em] text-muted font-mono">
							FEATURED PROJECT
						</span>
						<span class="text-xl leading-6 font-medium tracking-tight text-ink">{featuredProject.name}</span>
					</span>
					<span class="flex w-nav-mobile shrink-0 items-center justify-center border-l border-line">
						<svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0">
							<path d="M3 13L13 3M5 3h8v8" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
						</svg>
					</span>
				</a>
			{/if}
		</div>
	</div>
</section>
