<script lang="ts">
	import { useQuery } from '@sanity/sveltekit';
	import { urlFor } from '$lib/sanity/image';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import ServiceTile from '$lib/components/expertise/ServiceTile.svelte';
	import ServiceIcon from '$lib/components/expertise/ServiceIcon.svelte';
	import type { ExpertisePageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ExpertisePageQueryResult>(data));
	const result = $derived($query.data);
	const expertisePage = $derived(result?.expertisePage);
	const services = $derived(expertisePage?.services ?? []);

	const photoUrl = $derived(
		expertisePage?.photo?.asset ? urlFor(expertisePage.photo).width(1920).quality(80).url() : undefined
	);
</script>

<BlueprintFrame>
	<Nav current="expertise" />

	{#if expertisePage}
		<div class="flex h-19 border-b border-line text-xs leading-[16px] antialiased">
			{#each services as service (service._key)}
				<a
					href="#{service.serviceKey}"
					class="group flex min-w-0 grow basis-0 items-center border-r border-line px-4 hover:bg-surface-hover"
				>
					<div class="flex min-w-0 flex-col gap-2">
						<div class="flex items-center gap-2">
							<span class="size-[6px] shrink-0 bg-graphite"></span>
							<span class="text-2xs leading-[14px] font-medium tracking-[0.12em] text-muted uppercase font-mono">
								{service.category}
							</span>
						</div>
						<div class="truncate text-md leading-5 tracking-tight text-ink">
							{service.navLabel ?? service.title}
						</div>
					</div>
				</a>
			{/each}
			{#if expertisePage.cta}
				{#snippet ctaContent()}
					<span class="flex items-center px-5 text-sm leading-[18px] font-medium tracking-wide text-on-signal">
						{expertisePage.cta.label}
					</span>
					<span class="flex w-16 shrink-0 items-center justify-center border-l border-on-signal/dashed">
						<svg width="20" height="14" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
						</svg>
					</span>
				{/snippet}
				{#if expertisePage.cta.actionType === 'drawer'}
					<ContactDrawer>
						{#snippet trigger(props)}
							<button type="button" {...props} class="flex shrink-0 cursor-pointer bg-signal">
								{@render ctaContent()}
							</button>
						{/snippet}
					</ContactDrawer>
				{:else}
					<a href={expertisePage.cta.href} class="flex shrink-0 bg-signal">
						{@render ctaContent()}
					</a>
				{/if}
			{/if}
		</div>

		<section class="flex items-end justify-between border-b border-line px-6 pt-10 pb-8 text-xs leading-[16px] antialiased">
			<div class="flex flex-col gap-6">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{expertisePage.eyebrow}
					</div>
				</div>
				<div class="text-[96px] leading-[88px] font-semibold tracking-[-0.05em] text-ink">
					{expertisePage.headline}
				</div>
			</div>
			<div class="w-[440px] shrink-0 pb-1.5 text-xl leading-[30px] tracking-tight text-graphite">
				{expertisePage.description}
			</div>
		</section>

		<section
			class="relative h-[800px] shrink-0 overflow-clip border-t border-b border-line bg-placeholder bg-cover bg-center"
			style={photoUrl ? `background-image: url('${photoUrl}')` : undefined}
		>
			<div class="absolute bottom-0 left-0 flex w-drawer flex-col gap-5 border-t border-r border-line bg-surface px-6 pt-7 pb-8">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{expertisePage.overview.eyebrow}
					</div>
				</div>
				<div class="text-2xl leading-8 tracking-[-0.02em] text-ink">
					{expertisePage.overview.body}
				</div>
			</div>
		</section>

		<section class="flex flex-wrap border-b border-line">
			{#each services as service, i (service._key)}
				<div
					id={service.serviceKey}
					class="flex w-1/3 flex-col"
					class:border-b={i < services.length - 3}
					class:border-line={i < services.length - 3}
				>
					<ServiceTile
						category={service.category}
						title={service.title}
						description={service.description}
						bullets={service.bullets}
						border={(i + 1) % 3 !== 0}
					>
						{#snippet icon()}
							<ServiceIcon serviceKey={service.serviceKey} class="block h-full w-full" />
						{/snippet}
					</ServiceTile>
				</div>
			{/each}
		</section>
	{/if}

	<Footer />
</BlueprintFrame>
