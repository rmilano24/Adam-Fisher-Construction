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
	import {
		PROJECT_CATEGORIES,
		PROJECT_STATUSES,
		type GridPhoto,
		type ProjectStatus
	} from '$lib/sanity/queries';
	import type { ProjectsPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ProjectsPageQueryResult>(data));
	const result = $derived($query.data);
	const projectsPage = $derived(result?.projectsPage);
	const projects = $derived(result?.projects ?? []);

	const featured = $derived(projects.find((p) => p.slug === result?.featuredProjectSlug));

	// The featured project callout is switched off for now; flip this back to
	// true to bring it back (the markup and query are left in place).
	const SHOW_FEATURED = false;
	const showFeatured = $derived(SHOW_FEATURED && !!featured);

	// The caption row under each grid photo is switched off for now.
	const SHOW_CAPTIONS = false;

	const tiles = $derived(projectsPage?.galleryPhotos ?? []);

	// Only the two status tabs for now (no "All"); "In progress" is selected
	// by default. The scope categories still exist in the Studio for later.
	let activeFilter = $state<ProjectStatus>('in-progress');

	const filteredTiles = $derived(tiles.filter((t) => t.category === activeFilter));

	// Only a page of photos renders at first; "Load more" adds the next page.
	// Keeps the initial load light now that the grid holds hundreds of photos.
	const PAGE_SIZE = 24;
	let visibleCount = $state(PAGE_SIZE);
	const visibleTiles = $derived(filteredTiles.slice(0, visibleCount));
	const remaining = $derived(filteredTiles.length - visibleTiles.length);

	function selectFilter(value: ProjectStatus) {
		activeFilter = value;
		visibleCount = PAGE_SIZE;
	}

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

	// Heights below are in column widths (a 1.5:1 photo is 0.67 tall). GAP is
	// the 24px row gap relative to a typical desktop column (~440px wide).
	const GAP = 0.055;
	// The bottom photo of a short column may be stretched (cropped a bit more)
	// by up to this much of its own height so the columns end level.
	const MAX_STRETCH = 0.5;
	const ratioOf = (tile: GridPhoto) => tile.photo?.aspectRatio ?? 1.4;

	// Masonry layout: each photo goes into the currently shortest column, so the
	// columns stay within about one photo of each other. Placement only depends
	// on earlier photos, so tiles don't move when "Load more" appends a page.
	const layout = $derived.by(() => {
		const cols = Array.from({ length: columnCount }, () => ({ tiles: [] as GridPhoto[], height: 0 }));
		for (const tile of visibleTiles) {
			const col = cols.reduce((a, b) => (b.height < a.height ? b : a));
			col.height += (col.tiles.length ? GAP : 0) + 1 / ratioOf(tile);
			col.tiles.push(tile);
		}

		// Then even out the bottom edge: stretch each short column's last photo
		// (it's cropped to fill, so this just shows a little less of it).
		const ratios = new Map<string, number>();
		if (columnCount > 1) {
			const tallest = Math.max(...cols.map((c) => c.height));
			for (const col of cols) {
				const last = col.tiles.at(-1);
				if (!last) continue;
				const natural = 1 / ratioOf(last);
				const extra = Math.min(tallest - col.height, natural * MAX_STRETCH);
				if (extra > 0.001) ratios.set(last._key, 1 / (natural + extra));
			}
		}
		return { columns: cols.map((c) => c.tiles), ratios };
	});
	const columns = $derived(layout.columns);

	let lightboxOpen = $state(false);
	let lightboxIndex = $state(0);

	// The lightbox browses the photos loaded so far, in grid order, so prev/next
	// and the thumbnails match what's on the page (and don't pull in hundreds
	// of thumbnails up front).
	const lightboxTiles = $derived(visibleTiles.filter((t) => t.photo?.asset));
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

		{#if showFeatured && featured}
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

		<section
			class="flex h-[60px] shrink-0 border-b border-line text-md leading-[18px] antialiased max-[640px]:h-[52px] max-[640px]:text-sm"
			class:border-t={!showFeatured}
		>
			<div class="relative flex min-w-0 grow">
				<div class="flex grow overflow-x-auto">
					{#each PROJECT_STATUSES as filter (filter.value)}
						<button
							type="button"
							onclick={() => selectFilter(filter.value)}
							aria-pressed={filter.value === activeFilter}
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
			</div>
			<div class="flex shrink-0 items-center border-l border-line px-6 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono max-[640px]:hidden">
				FILTER BY STATUS
			</div>
		</section>

		<section class="flex gap-6 px-6 pt-6 text-xs leading-[16px] antialiased" class:pb-14={remaining === 0}>
			{#each columns as column, colIndex (colIndex)}
				<div class="flex min-w-0 grow basis-0 flex-col gap-6">
					{#each column as tile (tile._key)}
						<div class="flex flex-col">
							{#if tile.photo?.asset}
								<button
									type="button"
									onclick={() => openLightbox(tile)}
									class="group relative isolate block w-full shrink-0 cursor-pointer overflow-clip bg-placeholder text-left"
									style:aspect-ratio={layout.ratios.get(tile._key) ?? ratioOf(tile)}
									style:background-color={tile.photo.color}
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

							<!-- Caption row (name, room tag, expand icon, bottom rule) is hidden for
							     now; set SHOW_CAPTIONS to true to bring it back. -->
							{#if SHOW_CAPTIONS}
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
							{/if}
						</div>
					{/each}

					{#if colIndex === 0 && filteredTiles.length === 0}
						<div class="flex h-40 items-center text-sm text-muted">No photos here yet.</div>
					{/if}
				</div>
			{/each}
		</section>

		{#if remaining > 0}
			<div class="flex flex-col items-center gap-4 px-6 pt-12 pb-16 text-xs leading-[16px] antialiased">
				<button
					type="button"
					onclick={() => (visibleCount += PAGE_SIZE)}
					class="btn-fx group flex h-[52px] shrink-0 cursor-pointer border border-graphite"
				>
					<span class="btn-fx-label flex items-center px-6 text-sm leading-[18px] font-medium tracking-[0.04em] text-ink">
						<span class="btn-fx-text"><span data-text="LOAD MORE PHOTOS">LOAD MORE PHOTOS</span></span>
					</span>
					<span class="btn-fx-arrow btn-fx-arrow--down flex w-[52px] shrink-0 items-center justify-center border-l border-graphite">
						<span class="btn-fx-arrow-cur"><svg width="14" height="16" viewBox="0 0 14 16" class="shrink-0">
							<path d="M7 0v14M1 8l6 6 6-6" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
						</svg></span>
						<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="14" height="16" viewBox="0 0 14 16" class="shrink-0">
							<path d="M7 0v14M1 8l6 6 6-6" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
						</svg></span>
					</span>
				</button>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.16em] text-muted font-mono" aria-live="polite">
					{visibleTiles.length} OF {filteredTiles.length} PHOTOS
				</div>
			</div>
		{/if}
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
		room={(lightboxTile?.room || [...PROJECT_STATUSES, ...PROJECT_CATEGORIES].find((c) => c.value === lightboxTile?.category)?.label || '').toUpperCase()}
	/>
{/if}
