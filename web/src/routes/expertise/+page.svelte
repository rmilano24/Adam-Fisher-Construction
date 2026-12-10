<script lang="ts">
	import Photo from '$lib/components/Photo.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { useQuery } from '@sanity/sveltekit';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Testimonial from '$lib/components/Testimonial.svelte';
	import ServiceTile from '$lib/components/expertise/ServiceTile.svelte';
	import ServiceIcon from '$lib/components/expertise/ServiceIcon.svelte';
	import { drawOnHover } from '$lib/actions/drawOnHover';
	import SubNav from '$lib/components/expertise/SubNav.svelte';
	import CtaButton from '$lib/components/CtaButton.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import { projectTypeByServiceKey } from '$lib/serviceProjectType';
	import type { ExpertisePageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ExpertisePageQueryResult>(data));
	const result = $derived($query.data);
	const expertisePage = $derived(result?.expertisePage);
	const services = $derived(expertisePage?.services ?? []);

</script>

<Seo
	seo={expertisePage?.seo}
	title={expertisePage?.headline}
	description={expertisePage?.description}
	image={expertisePage?.photo}
/>

<BlueprintFrame>
	<Nav current="expertise" />

	{#if expertisePage}
		<SubNav services={services} cta={expertisePage.cta} />

		<section class="flex items-end justify-between border-b border-line px-6 pt-10 pb-8 text-xs leading-[16px] antialiased max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
			<div class="flex flex-col gap-6">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{expertisePage.eyebrow}
					</div>
				</div>
				<h1 use:highlightMarkerReveal class="text-[96px] leading-[88px] font-semibold tracking-[-0.05em] text-ink max-[640px]:text-7xl max-[640px]:leading-64">
					{expertisePage.headline}
				</h1>
			</div>
			<div class="w-[440px] shrink-0 pb-1.5 text-xl leading-[30px] tracking-tight text-graphite max-[960px]:w-full max-[640px]:text-lg max-[640px]:leading-[27px]">
				{expertisePage.description}
			</div>

			{#if expertisePage.cta}
				<!-- Mirrors the sub-nav's CTA, since that one disappears into the
				     jump-to dropdown below 768px and shouldn't leave the page
				     without an open "start a project" button. -->
				<div class="hidden w-full max-[767px]:block">
					<CtaButton cta={expertisePage.cta} class="h-[52px] w-full" />
				</div>
			{/if}
		</section>

		<section
			class="relative isolate h-[800px] shrink-0 overflow-clip border-b border-line bg-placeholder"
		>
			<Photo image={expertisePage.photo} alt={expertisePage.photo?.alt ?? ''} widths={[640, 960, 1280, 1600, 2000]} />
			<div class="absolute bottom-0 left-0 flex w-drawer flex-col gap-5 border-t border-r border-line bg-surface px-6 pt-7 pb-8 max-[674px]:w-full">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{expertisePage.overview.eyebrow}
					</div>
				</div>
				<div class="text-2xl leading-8 tracking-[-0.02em] text-ink max-[640px]:text-xl max-[640px]:leading-28">
					{expertisePage.overview.body}
				</div>
			</div>
		</section>

		<section class="flex flex-wrap border-b border-line">
			{#each services as service, i (service._key)}
				<div
					id={service.serviceKey}
					class="flex w-1/3 scroll-mt-10 flex-col min-[641px]:max-[960px]:w-1/2 max-[640px]:w-full
						{i < services.length - 3 ? 'border-b border-line' : ''}
						{i < services.length - 2
						? 'min-[641px]:max-[960px]:border-b min-[641px]:max-[960px]:border-line'
						: 'min-[641px]:max-[960px]:border-b-0'}
						{i < services.length - 1
						? 'max-[640px]:border-b max-[640px]:border-line'
						: 'max-[640px]:border-b-0'}"
				>
					<ServiceTile
						category={service.category}
						title={service.title}
						description={service.description}
						bullets={service.bullets}
						projectType={projectTypeByServiceKey[service.serviceKey]}
						border="{(i + 1) % 3 !== 0 ? 'border-r border-line' : ''}
							{(i + 1) % 2 !== 0
							? 'min-[641px]:max-[960px]:border-r min-[641px]:max-[960px]:border-line'
							: 'min-[641px]:max-[960px]:border-r-0'}
							max-[640px]:border-r-0"
					>
						{#snippet icon()}
							<!-- Re-drafts when the tile is hovered (it rests fully drawn). -->
							<div use:drawOnHover={{ area: '.group' }} class="h-full w-full">
								<ServiceIcon serviceKey={service.serviceKey} class="block h-full w-full" />
							</div>
						{/snippet}
					</ServiceTile>
				</div>
			{/each}
		</section>

		<!-- Same slider as the homepage; renders nothing if no testimonials are picked. -->
		<Testimonial testimonials={expertisePage.testimonials} />
	{/if}

	<Footer />
</BlueprintFrame>
