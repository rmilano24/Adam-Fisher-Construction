<script lang="ts">
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ProjectLightbox from '$lib/components/ProjectLightbox.svelte';

	type Project = {
		id: string;
		name: string;
		room: string;
		scope: string;
		photoHeight: number;
		image?: string;
		imagePosition?: string;
		hoverable?: boolean;
	};

	const projects: Project[] = [
		{ id: 'seacliff-kitchen', name: 'Seacliff House', room: 'KITCHEN', scope: 'Remodels', photoHeight: 500 },
		{ id: 'westcliff-bath', name: 'West Cliff Bungalow', room: 'BATH', scope: 'Remodels', photoHeight: 340 },
		{ id: 'capitola-living', name: 'Capitola Cottage', room: 'LIVING', scope: 'Remodels', photoHeight: 440 },
		{
			id: 'seacliff-exterior',
			name: 'Seacliff House',
			room: 'EXTERIOR',
			scope: 'New construction',
			photoHeight: 360,
			image: '/images/hero-bonny-doon.jpg',
			imagePosition: '50% 45%',
			hoverable: true
		},
		{
			id: 'aptos-deck',
			name: 'Aptos Attic',
			room: 'DECK',
			scope: 'Decks + outdoor',
			photoHeight: 520,
			image: '/images/aptos-attic-deck.jpg',
			imagePosition: '50% 38%',
			hoverable: true
		},
		{ id: 'seabright-detail', name: 'Seabright Victorian', room: 'DETAIL', scope: 'Structural + exterior', photoHeight: 380 },
		{ id: 'westcliff-kitchen', name: 'West Cliff Bungalow', room: 'KITCHEN', scope: 'Remodels', photoHeight: 420 },
		{ id: 'davenport-stair', name: 'Davenport ADU', room: 'STAIR', scope: 'Additions + ADUs', photoHeight: 420 },
		{ id: 'seacliff-adu', name: 'Seacliff House', room: 'ADU', scope: 'Additions + ADUs', photoHeight: 420 }
	];

	const filters = [
		'All',
		'New construction',
		'Additions + ADUs',
		'Remodels',
		'Structural + exterior',
		'Decks + outdoor',
		'Interiors'
	];

	let activeFilter = $state('All');

	const filtered = $derived(
		activeFilter === 'All' ? projects : projects.filter((p) => p.scope === activeFilter)
	);

	const columns = $derived.by(() => {
		const cols: Project[][] = [[], [], []];
		filtered.forEach((p, i) => cols[i % 3].push(p));
		return cols;
	});

	let lightboxOpen = $state(false);
	let lightboxProject = $state<Project | null>(null);

	function openLightbox(project: Project) {
		lightboxProject = project;
		lightboxOpen = true;
	}
</script>

<BlueprintFrame>
	<Nav current="projects" />

	<section class="flex items-end justify-between px-6 pt-10 pb-8 text-xs leading-[16px] antialiased">
		<div class="flex flex-col gap-6">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					PROJECTS
				</div>
			</div>
			<div class="text-[96px] leading-[88px] font-semibold tracking-[-0.05em] text-ink">Projects</div>
		</div>
		<div class="w-[440px] shrink-0 pb-1.5 text-xl leading-[30px] text-graphite">
			Built with care. Made to last. A look at remodels, additions, ADUs, decks and new homes
			across Santa Cruz County.
		</div>
	</section>

	<section class="flex h-[560px] shrink-0 border-t border-b border-line text-xs leading-[16px] antialiased">
		<div
			class="min-w-0 grow basis-0 bg-placeholder bg-cover bg-[50%_55%]"
			style="background-image: url('/images/hero-bonny-doon.jpg')"
		></div>
		<div class="flex w-col shrink-0 flex-col justify-between border-l border-line px-6 pt-7 pb-6">
			<div class="flex flex-col gap-5">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						FEATURED PROJECT
					</div>
				</div>
				<div class="text-6xl leading-[50px] font-semibold tracking-tightest text-ink">
					West Cliff Bungalow
				</div>
				<div class="text-lg leading-[27px] text-body">
					A whole-home rebuild a block from the ocean, currently in framing.
				</div>
			</div>
			<div class="flex flex-col gap-7">
				<div class="flex flex-col border-t border-graphite">
					<div class="flex border-b border-line py-3.5">
						<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono">
							LOCATION
						</div>
						<div class="text-md leading-[18px] text-ink">Santa Cruz, CA</div>
					</div>
					<div class="flex border-b border-line py-3.5">
						<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono">
							SCOPE
						</div>
						<div class="text-md leading-[18px] text-ink">Whole-home remodel</div>
					</div>
					<div class="flex border-b border-line py-3.5">
						<div class="w-[120px] shrink-0 text-2xs leading-[18px] font-medium tracking-wider text-muted font-mono">
							STATUS
						</div>
						<div class="flex items-center gap-2">
							<span class="size-[6px] shrink-0 bg-signal"></span>
							<span class="text-md leading-[18px] text-ink">In progress</span>
						</div>
					</div>
				</div>
				<a href="/projects/west-cliff-bungalow" class="flex h-[52px] w-fit shrink-0 border border-graphite">
					<span class="flex items-center px-[18px] text-sm leading-[18px] font-medium tracking-[0.04em] text-ink">
						VIEW WEST CLIFF BUNGALOW
					</span>
					<span class="flex w-[52px] shrink-0 items-center justify-center border-l border-dashed border-line">
						<svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg>
					</span>
				</a>
			</div>
		</div>
	</section>

	<section class="flex h-[60px] shrink-0 border-b border-line text-md leading-[18px] antialiased">
		{#each filters as filter (filter)}
			<button
				type="button"
				onclick={() => (activeFilter = filter)}
				class="flex items-center gap-2.5 border-r border-line px-6 hover:bg-surface-hover"
				class:bg-surface-hover={filter === activeFilter}
			>
				{#if filter === activeFilter}
					<span class="size-[6px] shrink-0 bg-signal"></span>
				{/if}
				<span class={filter === activeFilter ? 'text-ink' : 'text-body'}>{filter}</span>
			</button>
		{/each}
		<div class="grow"></div>
		<div class="flex items-center border-l border-line px-6 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
			FILTER BY SCOPE
		</div>
	</section>

	<section class="flex text-xs leading-[16px] antialiased">
		{#each columns as column, colIndex (colIndex)}
			<div class="flex min-w-0 grow basis-0 flex-col" class:border-r={colIndex < 2} class:border-line={colIndex < 2}>
				{#each column as project, i (project.id)}
					<div class="flex flex-col" class:border-b={i < column.length - 1} class:border-line={i < column.length - 1}>
						{#if project.image}
							<svelte:element
								this={project.hoverable ? 'button' : 'div'}
								type={project.hoverable ? 'button' : undefined}
								role={project.hoverable ? 'button' : undefined}
								onclick={project.hoverable ? () => openLightbox(project) : undefined}
								class="group relative block w-full shrink-0 overflow-clip bg-placeholder bg-cover text-left"
								style="height: {project.photoHeight}px; background-image: url('{project.image}'); background-position: {project.imagePosition ??
									'50% 50%'}"
							>
								{#if project.hoverable}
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
								{/if}
							</svelte:element>
						{:else}
							<div class="relative shrink-0 bg-placeholder" style="height: {project.photoHeight}px">
								<div class="absolute top-3.5 left-4 text-3xs leading-[12px] font-medium tracking-[0.16em] text-subtle font-mono">
									PHOTO TO COME
								</div>
							</div>
						{/if}

						<div class="flex h-11 shrink-0 items-center justify-between border-b border-line">
							<div class="flex items-center gap-2.5">
								<div class="text-md leading-[18px] font-medium tracking-tight text-ink">{project.name}</div>
								<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
									{project.room}
								</div>
							</div>
							<svg width="12" height="12" viewBox="0 0 12 12" class="shrink-0">
								<path d="M1 4.5V1h3.5M7.5 1H11v3.5M11 7.5V11H7.5M4.5 11H1V7.5" fill="none" stroke="#A3A39D" stroke-width="1.3" />
							</svg>
						</div>
					</div>
				{/each}

				{#if column.length === 0}
					<div class="flex h-40 items-center justify-center text-sm text-muted">No projects in this scope yet.</div>
				{/if}
			</div>
		{/each}
	</section>

	<Footer />
</BlueprintFrame>

{#if lightboxProject?.image}
	<ProjectLightbox
		bind:open={lightboxOpen}
		images={[lightboxProject.image]}
		name={lightboxProject.name}
		room={lightboxProject.room}
	/>
{/if}
