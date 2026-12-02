<script lang="ts">
	import Photo from '$lib/components/Photo.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';
	import { useQuery } from '@sanity/sveltekit';
	import { urlFor } from '$lib/sanity/image';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import ProjectLightbox from '$lib/components/ProjectLightbox.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import type { GalleryPhoto, ProjectQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ProjectQueryResult>(data));
	const result = $derived($query.data);
	const project = $derived(result?.project);

	const details = $derived(
		project
			? [
					{ label: 'LOCATION', value: project.location },
					{ label: 'SCOPE', value: project.scopeLabel },
					...(project.size ? [{ label: 'SIZE', value: project.size }] : []),
					...(project.duration ? [{ label: 'DURATION', value: project.duration }] : [])
				]
			: []
	);


	// Same column breakpoints as the Projects index grid: 3 columns above
	// 960px, 2 from 641-960px, 1 at 640px and below. The masonry waterfall
	// (variable tile heights, round-robin distribution) needs the actual
	// column count in JS to redistribute tiles.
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
		const cols: GalleryPhoto[][] = Array.from({ length: columnCount }, () => []);
		(project?.gallery ?? []).forEach((photo, i) => cols[i % columnCount].push(photo));
		return cols;
	});

	const realPhotos = $derived(
		(project?.gallery ?? []).filter(
			(p): p is GalleryPhoto & { photo: NonNullable<GalleryPhoto['photo']> } => Boolean(p.photo?.asset)
		)
	);

	let lightboxOpen = $state(false);
	let lightboxIndex = $state(0);

	function openLightbox(photo: GalleryPhoto) {
		const idx = realPhotos.findIndex((p) => p._key === photo._key);
		if (idx === -1) return;
		lightboxIndex = idx;
		lightboxOpen = true;
	}

	const beforeUrl = $derived(
		project?.beforePhoto?.asset ? urlFor(project.beforePhoto).width(1600).quality(80).auto('format').url() : undefined
	);
	const afterUrl = $derived(
		project?.afterPhoto?.asset ? urlFor(project.afterPhoto).width(1600).quality(80).auto('format').url() : undefined
	);
	const showBeforeAfter = $derived(Boolean(beforeUrl && afterUrl));

	let sliderPosition = $state(50);
	let sliderTrack: HTMLDivElement | undefined = $state();
	let dragging = $state(false);

	function updateFromClientX(clientX: number) {
		if (!sliderTrack) return;
		const rect = sliderTrack.getBoundingClientRect();
		const pct = ((clientX - rect.left) / rect.width) * 100;
		sliderPosition = Math.min(100, Math.max(0, pct));
	}

	function onPointerDown(e: PointerEvent) {
		dragging = true;
		updateFromClientX(e.clientX);
	}

	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		updateFromClientX(e.clientX);
	}

	function onPointerUp() {
		dragging = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowLeft') sliderPosition = Math.max(0, sliderPosition - 5);
		if (e.key === 'ArrowRight') sliderPosition = Math.min(100, sliderPosition + 5);
	}
</script>

<svelte:window onpointermove={onPointerMove} onpointerup={onPointerUp} />

<Seo
	seo={project?.seo}
	title={project ? `${project.name}${project.location ? `, ${project.location}` : ''}` : undefined}
	description={project?.summary}
	image={project?.heroPhoto}
	type="article"
/>

<BlueprintFrame>
	<Nav current="projects" />

	{#if project}
		<div class="flex h-12 shrink-0 border-b border-line text-xs leading-[16px] antialiased">
			<a href="/projects" class="fx-roll flex items-center gap-3 border-r border-line px-6 transition-colors duration-300 ease-in-out hover:bg-surface-hover motion-reduce:transition-none">
				<span class="fx-arrow fx-arrow--reverse">
					<span><svg width="14" height="10" viewBox="0 0 20 14" class="shrink-0"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" /></svg></span>
					<span aria-hidden="true"><svg width="14" height="10" viewBox="0 0 20 14" class="shrink-0"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" /></svg></span>
				</span>
				<span class="text-sm leading-[18px] font-medium text-ink"><span class="btn-fx-text"><span data-text="All projects">All projects</span></span></span>
			</a>
			<div class="flex grow items-center gap-2.5 px-6 max-[640px]:hidden">
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
					PROJECTS
				</span>
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">/</span>
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono">
					{project.name.toUpperCase()}
				</span>
			</div>
		</div>

		<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
			<div class="flex items-end justify-between gap-10 border-b border-line px-6 py-9 max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
				<div class="flex flex-col gap-[22px]">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							PROJECT · {project.scopeLabel.toUpperCase()}
						</div>
					</div>
					{#key project.name}
						<h1 use:highlightMarkerReveal class="text-[104px] leading-[96px] font-semibold tracking-[-0.05em] text-ink max-[960px]:text-8xl max-[960px]:leading-72 max-[640px]:text-[52px] max-[640px]:leading-[50px] max-[640px]:tracking-[-0.045em]">
							{project.name}
						</h1>
					{/key}
				</div>
				<div class="w-[320px] shrink-0 pb-2 text-xl leading-[30px] text-body max-[960px]:w-full max-[640px]:text-base max-[640px]:leading-24">
					{project.summary}
				</div>
			</div>

			<div class="flex max-[1009px]:flex-col">
				<div class="flex w-col shrink-0 flex-col justify-between border-r border-line px-6 pt-7 pb-6 max-[1009px]:w-full max-[1009px]:border-r-0 max-[1009px]:border-t max-[1009px]:border-line">
					<div class="flex flex-col gap-5">
						<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
							PROJECT DETAILS
						</div>
						<div class="flex flex-col border-t border-graphite">
							{#each details as row (row.label)}
								<div class="flex border-b border-line py-3.5">
									<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono">
										{row.label}
									</div>
									<div class="text-md leading-[18px] text-ink">{row.value}</div>
								</div>
							{/each}
							<div class="flex border-b border-line py-3.5">
								<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono">
									STATUS
								</div>
								<div class="flex items-center gap-2">
									<span class="size-[6px] shrink-0 bg-signal"></span>
									<span class="text-md leading-[18px] text-ink">{project.status}</span>
								</div>
							</div>
						</div>
					</div>

					<ContactDrawer>
						{#snippet trigger(props)}
							<button type="button" {...props} class="btn-fx group flex h-[52px] w-fit shrink-0 cursor-pointer bg-signal max-[640px]:w-full">
								<span class="btn-fx-label flex items-center px-[18px] text-sm leading-[18px] font-medium tracking-[0.04em] text-white max-[640px]:grow">
									<span class="btn-fx-text"><span data-text="START A PROJECT LIKE THIS">START A PROJECT LIKE THIS</span></span>
								</span>
								<span class="btn-fx-arrow flex w-[52px] shrink-0 items-center justify-center border-l border-white/40">
									<span class="btn-fx-arrow-cur"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
										<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
									</svg></span>
									<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
										<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
									</svg></span>
								</span>
							</button>
						{/snippet}
					</ContactDrawer>
				</div>

				<div class="flex min-w-0 grow basis-0 flex-col max-[1009px]:order-first max-[1009px]:w-full">
					<div class="flex h-11 shrink-0 border-b border-line">
						<div class="flex items-center gap-2 border-r border-line px-5">
							<span class="size-[6px] shrink-0 bg-signal"></span>
							<span class="text-3xs leading-[14px] font-medium tracking-wider text-ink font-mono">
								{project.status.toUpperCase()}
							</span>
						</div>
						<div class="min-w-0 grow basis-0"></div>
					</div>
					<div
						class="relative isolate min-h-[640px] grow basis-0 bg-placeholder max-[1009px]:h-[480px] max-[1009px]:min-h-0 max-[1009px]:grow-0 max-[1009px]:basis-auto"
					>
						<Photo
							image={project.heroPhoto}
							alt={project.heroPhoto?.alt ?? project.name}
							position="50% 45%"
							sizes="(max-width: 1009px) 100vw, 50vw"
							priority
						/>
					</div>
				</div>
			</div>
		</section>

		<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
			<div class="border-b border-line py-14 pr-6 pl-[543px] max-[1009px]:pl-6 max-[640px]:px-3 max-[640px]:py-8">
				{#key project.summary}
					<h2 use:highlightMarkerReveal class="text-5xl leading-[48px] font-semibold tracking-[-0.035em] text-ink max-[640px]:text-3xl max-[640px]:leading-[34px] max-[640px]:tracking-tighter">
						{project.summary}
					</h2>
				{/key}
			</div>
			{#if project.challenge || project.solution || project.servicesProvided?.length}
				<!-- Desktop: three columns. Tablet (641-1009px): challenge + solution side
				     by side, services full width below. Phones: stacked full-width blocks
				     (Paper: "Project Detail · Mobile" → Story). -->
				<div class="flex max-[1009px]:flex-wrap max-[640px]:flex-col max-[640px]:flex-nowrap">
					{#if project.challenge}
						<div class="flex min-w-0 grow basis-0 flex-col border-r border-line max-[1009px]:basis-1/2 max-[640px]:basis-auto max-[640px]:border-r-0 max-[640px]:not-last:border-b">
							<div class="flex h-11 shrink-0 items-center justify-between border-b border-dashed border-line px-5 max-[640px]:h-10 max-[640px]:px-3">
								<h3 class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono max-[640px]:tracking-[0.16em]">
									THE CHALLENGE
								</h3>
							</div>
							<div class="px-5 pt-6 pb-10 max-[640px]:px-3 max-[640px]:pt-4 max-[640px]:pb-6">
								<div class="text-base leading-[26px] text-body max-[640px]:leading-24">{project.challenge}</div>
							</div>
						</div>
					{/if}
					{#if project.solution}
						<div class="flex min-w-0 grow basis-0 flex-col border-r border-line max-[1009px]:basis-1/2 max-[1009px]:border-r-0 max-[640px]:basis-auto max-[640px]:border-r-0 max-[640px]:not-last:border-b">
							<div class="flex h-11 shrink-0 items-center justify-between border-b border-dashed border-line px-5 max-[640px]:h-10 max-[640px]:px-3">
								<h3 class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono max-[640px]:tracking-[0.16em]">
									THE SOLUTION
								</h3>
							</div>
							<div class="px-5 pt-6 pb-10 max-[640px]:px-3 max-[640px]:pt-4 max-[640px]:pb-6">
								<div class="text-base leading-[26px] text-body max-[640px]:leading-24">{project.solution}</div>
							</div>
						</div>
					{/if}
					{#if project.servicesProvided?.length}
						<div class="flex min-w-0 grow basis-0 flex-col max-[1009px]:basis-full max-[1009px]:border-t max-[1009px]:border-line max-[640px]:basis-auto max-[640px]:border-t-0">
							<div class="flex h-11 shrink-0 items-center justify-between border-b border-dashed border-line px-5 max-[640px]:h-10 max-[640px]:px-3">
								<h3 class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono max-[640px]:tracking-[0.16em]">
									SERVICES
								</h3>
							</div>
							<div class="px-5 pt-3.5 pb-10 max-[640px]:px-3 max-[640px]:pt-2 max-[640px]:pb-5">
								<div class="flex flex-col">
									{#each project.servicesProvided as service (service)}
										<div class="flex items-center gap-3 border-b border-line py-2.5">
											<span class="size-[6px] shrink-0 bg-graphite"></span>
											<span class="text-md leading-[18px] text-ink">{service}</span>
										</div>
									{/each}
								</div>
							</div>
						</div>
					{/if}
				</div>
			{/if}
		</section>

		{#if project.gallery.length > 0}
			<section class="flex flex-col text-xs leading-[16px] antialiased">
				<div class="flex h-14 shrink-0 items-center justify-between px-6">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							PHOTOS
						</div>
					</div>
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
						CLICK ANY PHOTO TO ENLARGE
					</div>
				</div>

				<div class="flex gap-6 px-6 pb-14">
					{#each columns as column, colIndex (colIndex)}
						<div class="flex min-w-0 grow basis-0 flex-col gap-6">
							{#each column as photo (photo._key)}
								<div class="flex flex-col">
									{#if photo.photo?.asset}
										<button
											type="button"
											onclick={() => openLightbox(photo)}
											aria-label="Enlarge {photo.room.toLowerCase()} photo"
											class="group relative isolate block w-full shrink-0 cursor-pointer overflow-clip bg-placeholder text-left"
											style="aspect-ratio: {photo.photo.aspectRatio ?? 1.4}"
										>
										<!-- Same hover as the /projects gallery: slow photo zoom on its own
										     layer, corner marks and the VIEW PHOTO tag. -->
										<Photo
											image={photo.photo}
											alt={photo.photo.alt ?? ''}
											sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
											widths={[400, 640, 960, 1280]}
											class="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none"
										/>
										<svg width="13" height="13" viewBox="0 0 13 13" class="absolute top-4 left-4 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
											<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
										</svg>
										<svg width="13" height="13" viewBox="0 0 13 13" class="absolute top-4 right-4 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
											<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
										</svg>
										<svg width="13" height="13" viewBox="0 0 13 13" class="absolute bottom-4 left-4 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
											<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
										</svg>
										<div aria-hidden="true" class="absolute right-0 bottom-0 flex h-11 translate-y-2 bg-graphite opacity-0 transition-all duration-300 ease-in-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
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
											<div class="text-md leading-[18px] font-medium tracking-tight text-ink">
												{project.name}
											</div>
											<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
												{photo.room}
											</div>
										</div>
										<svg width="12" height="12" viewBox="0 0 12 12" class="shrink-0">
											<path d="M1 4.5V1h3.5M7.5 1H11v3.5M11 7.5V11H7.5M4.5 11H1V7.5" fill="none" stroke="#A3A39D" stroke-width="1.3" />
										</svg>
									</div>
								</div>
							{/each}
						</div>
					{/each}
				</div>

				{#if showBeforeAfter}
					<div class="flex flex-col">
						<div class="flex h-14 shrink-0 items-center justify-between border-t border-line px-6">
							<div class="flex items-center gap-2.5">
								<div class="size-2 shrink-0 bg-graphite"></div>
								<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
									BEFORE / AFTER
								</div>
							</div>
							<div class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
								DRAG TO COMPARE
							</div>
						</div>

						<div
							bind:this={sliderTrack}
							onpointerdown={onPointerDown}
							onkeydown={onKeydown}
							role="slider"
							aria-label="Before and after photo comparison"
							aria-valuemin="0"
							aria-valuemax="100"
							aria-valuenow={Math.round(sliderPosition)}
							tabindex="0"
							class="relative flex h-[640px] shrink-0 touch-none border-t border-b border-line select-none"
						>
							<div
								class="absolute inset-0 bg-placeholder bg-cover bg-center"
								style="background-image: url('{afterUrl}')"
							>
								<div class="absolute top-4 right-4 border border-graphite bg-surface-raised px-2.5 py-1.5">
									<div class="text-3xs leading-[14px] font-medium tracking-wider text-ink font-mono">AFTER</div>
								</div>
							</div>

							<div
								class="absolute inset-y-0 left-0 overflow-hidden bg-cover bg-center"
								style="width: {sliderPosition}%; background-image: url('{beforeUrl}')"
							>
								<div class="absolute top-4 left-4 border border-graphite bg-surface-raised px-2.5 py-1.5">
									<div class="text-3xs leading-[14px] font-medium tracking-wider text-ink font-mono">BEFORE</div>
								</div>
							</div>

							<div
								class="absolute top-0 bottom-0 w-0.5 bg-surface-raised"
								style="left: {sliderPosition}%"
							></div>

							<div
								class="absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center bg-graphite"
								style="left: {sliderPosition}%"
							>
								<svg width="24" height="12" viewBox="0 0 24 12" class="shrink-0">
									<path d="M7 1L2 6l5 5M17 1l5 5-5 5M2 6h20" fill="none" stroke="#EFEFE4" stroke-width="1.5" />
								</svg>
							</div>
						</div>
					</div>
				{/if}
			</section>
		{/if}

		{#if project.testimonial}
			<section class="flex border-t border-line text-xs leading-[16px] antialiased">
				<div class="w-col shrink-0 border-r border-line px-6 py-8">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							FROM THE HOMEOWNER
						</div>
					</div>
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-10 px-6 pt-8 pb-12">
					<blockquote class="m-0 text-4xl leading-[40px] font-medium tracking-[-0.02em] text-ink max-[640px]:text-2xl max-[640px]:leading-32">
						"{project.testimonial.quote}"
					</blockquote>
					<div class="flex items-center gap-3.5">
						<div class="size-11 shrink-0 rounded-full bg-placeholder"></div>
						<div class="flex flex-col gap-1.5">
							<div class="text-md leading-[18px] font-medium text-ink">{project.testimonial.homeownerName}</div>
							<div class="text-3xs leading-[14px] font-medium tracking-wider text-muted font-mono">
								{project.testimonial.locationLine}
							</div>
						</div>
					</div>
				</div>
			</section>
		{/if}
	{/if}

	<Footer border />
</BlueprintFrame>

{#if project && realPhotos.length > 0}
	<ProjectLightbox
		bind:open={lightboxOpen}
		ratios={realPhotos.map((p) => p.photo?.aspectRatio)}
		images={realPhotos.map((p) => urlFor(p.photo).width(1600).quality(85).auto('format').url())}
		thumbs={realPhotos.map((p) => urlFor(p.photo).width(120).height(80).fit('crop').auto('format').url())}
		name={project.name}
		room={realPhotos[lightboxIndex]?.room ?? ''}
		bind:index={lightboxIndex}
	/>
{/if}
