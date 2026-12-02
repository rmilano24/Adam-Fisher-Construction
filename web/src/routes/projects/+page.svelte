<script lang="ts">
	import Photo from '$lib/components/Photo.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';
	import { useQuery } from '@sanity/sveltekit';
	import { urlFor } from '$lib/sanity/image';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ProjectLightbox from '$lib/components/ProjectLightbox.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import { PROJECT_CATEGORIES, type GridPhoto, type ProjectCategory } from '$lib/sanity/queries';
	import type { ProjectsPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ProjectsPageQueryResult>(data));
	const result = $derived($query.data);
	const projectsPage = $derived(result?.projectsPage);
	const projects = $derived(result?.projects ?? []);

	const featured = $derived(projects.find((p) => p.slug === result?.featuredProjectSlug));

	const tiles = $derived(projectsPage?.galleryPhotos ?? []);

	let activeFilter = $state<ProjectCategory | 'all'>('all');

	const filteredTiles = $derived(
		activeFilter === 'all' ? tiles : tiles.filter((t) => t.category === activeFilter)
	);

	// Same column breakpoints as the Expertise grid: 3 columns above 960px, 2
	// from 641-960px, 1 at 640px and below. The masonry waterfall (variable
	// tile heights, round-robin distribution) needs the actual column count in
	// JS to redistribute tiles, unlike Expertise's uniform flex-wrap grid.
	let columnCount = $state(3);

	onMount(() => {
		const mqTablet = window.matchMedia('(max-width: 960px)');
		const mqMobile = window.matchMedia('(max-width: 640px)');

		function updateColumnCount() {
			columnCount = mqMobile.matches ? 1 : mqTablet.matches ? 2 : 3;
		}

		updateColumnCount();
		mqTablet.addEventListener('change', updateColumnCount);
		mqMobile.addEventListener('change', updateColumnCount);

		return () => {
			mqTablet.removeEventListener('change', updateColumnCount);
			mqMobile.removeEventListener('change', updateColumnCount);
		};
	});

	const columns = $derived.by(() => {
		const cols: GridPhoto[][] = Array.from({ length: columnCount }, () => []);
		filteredTiles.forEach((tile, i) => cols[i % columnCount].push(tile));
		return cols;
	});

	let lightboxOpen = $state(false);
	let lightboxIndex = $state(0);

	// The lightbox browses every photo in the current filter, in grid order, so
	// prev/next and the thumbnails match what's on the page.
	const lightboxTiles = $derived(filteredTiles.filter((t) => t.photo?.asset));
	const lightboxTile = $derived(lightboxTiles[lightboxIndex]);

	function openLightbox(tile: GridPhoto) {
		lightboxIndex = Math.max(lightboxTiles.indexOf(tile), 0);
		lightboxOpen = true;
	}
</script>

<Seo
	seo={projectsPage?.seo}
	title={projectsPage?.headline}
	description={projectsPage?.description}
	image={featured?.heroPhoto}
/>

<BlueprintFrame>
	<Nav current="projects" />

	{#if projectsPage}
		<section class="flex items-end justify-between px-6 pt-10 pb-8 text-xs leading-[16px] antialiased max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
			<div class="flex flex-col gap-6">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{projectsPage.eyebrow}
					</div>
				</div>
				<h1 use:highlightMarkerReveal class="text-[96px] leading-[88px] font-semibold tracking-[-0.05em] text-ink max-[640px]:text-[56px] max-[640px]:leading-[54px] max-[640px]:tracking-[-0.045em]">
					{projectsPage.headline}
				</h1>
			</div>
			<div class="w-[440px] shrink-0 pb-1.5 text-xl leading-[30px] text-graphite max-[960px]:w-full max-[640px]:text-base max-[640px]:leading-24">
				{projectsPage.description}
			</div>
		</section>

		{#if featured}
			<section class="flex h-[560px] shrink-0 border-t border-b border-line text-xs leading-[16px] antialiased max-[1009px]:h-auto max-[1009px]:flex-col">
				<div
					class="relative isolate min-w-0 grow basis-0 bg-placeholder max-[1009px]:h-[480px] max-[1009px]:w-full max-[1009px]:grow-0 max-[1009px]:basis-auto"
				>
					<!-- Usually the first photo on screen here, so it loads first. -->
					<Photo
						image={featured.heroPhoto}
						alt={featured.heroPhoto?.alt ?? featured.name}
						position="50% 55%"
						sizes="(max-width: 1009px) 100vw, calc(100vw - 570px)"
						priority
					/>
				</div>
				<div class="flex w-col shrink-0 flex-col justify-between border-l border-line px-6 pt-7 pb-6 max-[1009px]:w-full max-[1009px]:flex-row max-[1009px]:gap-10 max-[1009px]:border-t max-[1009px]:border-l-0 max-[1009px]:py-7 max-[768px]:flex-col">
					<div class="flex flex-col gap-5 max-[1009px]:min-w-0 max-[1009px]:flex-1">
						<div class="flex items-center gap-2.5">
							<div class="size-2 shrink-0 bg-graphite"></div>
							<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
								FEATURED PROJECT
							</div>
						</div>
						<h2 use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-tightest text-ink max-[640px]:text-5xl max-[640px]:leading-[42px]">
							{featured.name}
						</h2>
						<div class="text-lg leading-[27px] text-body max-[640px]:text-base max-[640px]:leading-24">
							{featured.summary}
						</div>
					</div>
					<div class="flex flex-col gap-7 max-[1009px]:min-w-0 max-[1009px]:flex-1">
						<div class="flex flex-col border-t border-graphite">
							<div class="flex border-b border-line py-3.5 max-[640px]:py-3">
								<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono max-[640px]:w-24">
									LOCATION
								</div>
								<div class="text-md leading-[18px] text-ink">{featured.location}</div>
							</div>
							<div class="flex border-b border-line py-3.5 max-[640px]:py-3">
								<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono max-[640px]:w-24">
									SCOPE
								</div>
								<div class="text-md leading-[18px] text-ink">{featured.scopeLabel}</div>
							</div>
							<div class="flex border-b border-line py-3.5 max-[640px]:py-3">
								<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono max-[640px]:w-24">
									STATUS
								</div>
								<div class="flex items-center gap-2">
									<span class="size-[6px] shrink-0 bg-signal"></span>
									<span class="text-md leading-[18px] text-ink">{featured.status}</span>
								</div>
							</div>
						</div>
						<a href="/projects/{featured.slug}" class="btn-fx group flex h-[52px] w-fit shrink-0 border border-graphite max-[640px]:w-full">
							<span class="btn-fx-label flex items-center px-[18px] text-sm leading-[18px] font-medium tracking-[0.04em] text-ink max-[640px]:flex-1">
								<span class="btn-fx-text"><span data-text={`VIEW ${featured.name.toUpperCase()}`}>VIEW {featured.name.toUpperCase()}</span></span>
							</span>
							<span class="btn-fx-arrow flex w-[52px] shrink-0 items-center justify-center border-l border-graphite">
								<span class="btn-fx-arrow-cur"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
									<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
								</svg></span>
								<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
									<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
								</svg></span>
							</span>
						</a>
					</div>
				</div>
			</section>
		{/if}

		<section class="flex h-[60px] shrink-0 border-b border-line text-md leading-[18px] antialiased max-[640px]:h-[52px] max-[640px]:text-sm">
			<div class="relative flex min-w-0 grow">
				<div class="flex grow overflow-x-auto">
					<button
						type="button"
						onclick={() => (activeFilter = 'all')}
						class="fx-roll relative flex shrink-0 cursor-pointer items-center border-r border-line px-6 whitespace-nowrap transition-colors duration-300 ease-in-out hover:bg-surface-hover motion-reduce:transition-none max-[640px]:px-4"
						class:bg-surface-hover={activeFilter === 'all'}
					>
						<!-- Sits in the left padding (absolutely positioned) so selecting a filter
						     never changes its width or shifts the filters after it. -->
						<span
							aria-hidden="true"
							class="absolute top-1/2 left-[10px] size-[6px] -translate-y-1/2 bg-signal transition-opacity duration-300 ease-in-out motion-reduce:transition-none max-[640px]:left-[5px]"
							class:opacity-0={!(activeFilter === 'all')}
						></span>
						<span class={activeFilter === 'all' ? 'text-ink' : 'text-body'}><span class="btn-fx-text"><span data-text="All">All</span></span></span>
					</button>
					{#each PROJECT_CATEGORIES as filter (filter.value)}
						<button
							type="button"
							onclick={() => (activeFilter = filter.value)}
							class="fx-roll relative flex shrink-0 cursor-pointer items-center border-r border-line px-6 whitespace-nowrap transition-colors duration-300 ease-in-out hover:bg-surface-hover motion-reduce:transition-none max-[640px]:px-4"
							class:bg-surface-hover={filter.value === activeFilter}
						>
							<!-- Sits in the left padding (absolutely positioned) so selecting a filter
							     never changes its width or shifts the filters after it. -->
							<span
								aria-hidden="true"
								class="absolute top-1/2 left-[10px] size-[6px] -translate-y-1/2 bg-signal transition-opacity duration-300 ease-in-out motion-reduce:transition-none max-[640px]:left-[5px]"
								class:opacity-0={!(filter.value === activeFilter)}
							></span>
							<span class={filter.value === activeFilter ? 'text-ink' : 'text-body'}><span class="btn-fx-text"><span data-text={filter.label}>{filter.label}</span></span></span>
						</button>
					{/each}
				</div>

				<!-- Cues that the filter row scrolls horizontally past this edge. -->
				<div class="pointer-events-none absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-ground to-transparent"></div>
			</div>
			<div class="hidden shrink-0 items-center border-l border-line px-6 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono min-[1232px]:flex">
				FILTER BY SCOPE
			</div>
		</section>

		<section class="flex gap-6 px-6 pt-6 pb-14 text-xs leading-[16px] antialiased">
			{#each columns as column, colIndex (colIndex)}
				<div class="flex min-w-0 grow basis-0 flex-col gap-6">
					{#each column as tile (tile._key)}
						<div class="flex flex-col">
							{#if tile.photo?.asset}
								<button
									type="button"
									onclick={() => openLightbox(tile)}
									class="group relative isolate block w-full shrink-0 cursor-pointer overflow-clip bg-placeholder text-left"
									style="aspect-ratio: {tile.photo.aspectRatio ?? 1.4}"
								>
									<!-- The photo sits on its own layer so it can zoom slowly on hover
									     without scaling the corner marks and VIEW PHOTO tag above it. -->
									<Photo
										image={tile.photo}
										alt={tile.photo.alt ?? tile.caption ?? ''}
										sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
										widths={[400, 640, 960, 1280]}
										class="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none"
									/>
									<svg width="13" height="13" viewBox="0 0 13 13" class="absolute top-4 left-4 opacity-0 transition-opacity group-hover:opacity-100">
										<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
									</svg>
									<svg width="13" height="13" viewBox="0 0 13 13" class="absolute top-4 right-4 opacity-0 transition-opacity group-hover:opacity-100">
										<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
									</svg>
									<svg width="13" height="13" viewBox="0 0 13 13" class="absolute bottom-4 left-4 opacity-0 transition-opacity group-hover:opacity-100">
										<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
									</svg>
									<div class="absolute right-0 bottom-0 flex h-11 translate-y-2 bg-graphite opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
										<div class="flex items-center px-4 text-2xs leading-[14px] font-medium tracking-wider text-ground font-mono">
											VIEW PHOTO
										</div>
										<div class="flex w-11 shrink-0 items-center justify-center border-l border-[#EFEFE433]">
											<svg width="12" height="12" viewBox="0 0 12 12" class="shrink-0">
												<path d="M1 4.5V1h3.5M7.5 1H11v3.5M11 7.5V11H7.5M4.5 11H1V7.5" fill="none" stroke="#EFEFE4" stroke-width="1.3" />
											</svg>
										</div>
									</div>
								</button>
							{:else}
								<div class="relative shrink-0 bg-placeholder" style="height: 360px">
									<div class="absolute top-3.5 left-4 text-3xs leading-[12px] font-medium tracking-[0.16em] text-subtle font-mono">
										PHOTO TO COME
									</div>
								</div>
							{/if}

							<div class="flex h-11 shrink-0 items-center justify-between border-b border-line">
								<div class="flex items-center gap-2.5">
									{#if tile.caption}
										<div class="text-md leading-[18px] font-medium tracking-tight text-ink">{tile.caption}</div>
									{/if}
									{#if tile.room}
										<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted uppercase font-mono">
											{tile.room}
										</div>
									{/if}
								</div>
								<svg width="12" height="12" viewBox="0 0 12 12" class="shrink-0">
									<path d="M1 4.5V1h3.5M7.5 1H11v3.5M11 7.5V11H7.5M4.5 11H1V7.5" fill="none" stroke="#A3A39D" stroke-width="1.3" />
								</svg>
							</div>
						</div>
					{/each}

					{#if column.length === 0}
						<div class="flex h-40 items-center justify-center text-sm text-muted">No photos in this scope yet.</div>
					{/if}
				</div>
			{/each}
		</section>
	{/if}

	<Footer border />
</BlueprintFrame>

{#if lightboxTiles.length}
	<ProjectLightbox
		bind:open={lightboxOpen}
		bind:index={lightboxIndex}
		ratios={lightboxTiles.map((t) => t.photo?.aspectRatio)}
		images={lightboxTiles.map((t) => urlFor(t.photo).width(1600).quality(85).auto('format').url())}
		thumbs={lightboxTiles.map((t) => urlFor(t.photo).width(120).height(80).fit('crop').auto('format').url())}
		name={lightboxTile?.caption ?? 'Adam Fisher Construction'}
		room={(lightboxTile?.room || PROJECT_CATEGORIES.find((c) => c.value === lightboxTile?.category)?.label || '').toUpperCase()}
	/>
{/if}
