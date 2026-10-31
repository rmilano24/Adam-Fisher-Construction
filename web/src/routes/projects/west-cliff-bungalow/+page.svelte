<script lang="ts">
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import ProjectLightbox from '$lib/components/ProjectLightbox.svelte';

	const details = [
		{ label: 'LOCATION', value: 'Santa Cruz, CA' },
		{ label: 'SCOPE', value: 'Whole-home remodel' },
		{ label: 'SIZE', value: '1,800 sq ft' },
		{ label: 'DURATION', value: '11 months' }
	];

	const services = [
		'Design and drafting services',
		'Project management and consulting',
		'Permitting and code compliance'
	];

	type Photo = { room: string; height: number; image?: string; imagePosition?: string };

	const columns: Photo[][] = [
		[
			{ room: 'FRAMING', height: 520, image: '/images/aptos-attic-deck.jpg', imagePosition: '50% 55%' },
			{ room: 'KITCHEN', height: 360 }
		],
		[
			{ room: 'EXTERIOR', height: 380, image: '/images/hero-bonny-doon.jpg', imagePosition: '50% 45%' },
			{ room: 'BATH', height: 500 }
		],
		[
			{ room: 'LIVING', height: 440 },
			{ room: 'DETAIL', height: 440 }
		]
	];

	const realPhotos = columns.flat().filter((p): p is Photo & { image: string } => Boolean(p.image));

	let lightboxOpen = $state(false);
	let lightboxIndex = $state(0);

	function openLightbox(photo: Photo) {
		const idx = realPhotos.findIndex((p) => p.image === photo.image);
		if (idx === -1) return;
		lightboxIndex = idx;
		lightboxOpen = true;
	}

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

<BlueprintFrame>
	<Nav current="projects" />

	<div class="flex h-12 shrink-0 border-b border-line text-xs leading-[16px] antialiased">
		<a href="/projects" class="flex items-center gap-3 border-r border-line px-6">
			<svg width="14" height="10" viewBox="0 0 20 14" class="shrink-0">
				<path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
			</svg>
			<span class="text-sm leading-[18px] font-medium text-ink">All projects</span>
		</a>
		<div class="flex grow items-center gap-2.5 px-6">
			<span class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
				PROJECTS
			</span>
			<span class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">/</span>
			<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono">
				WEST CLIFF BUNGALOW
			</span>
		</div>
	</div>

	<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
		<div class="flex items-end justify-between gap-10 border-b border-line px-6 py-9">
			<div class="flex flex-col gap-[22px]">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						PROJECT · WHOLE-HOME REMODEL
					</div>
				</div>
				<div class="text-[104px] leading-[96px] font-semibold tracking-[-0.05em] text-ink">
					West Cliff Bungalow
				</div>
			</div>
			<div class="w-[320px] shrink-0 pb-2 text-xl leading-[30px] text-body">
				A full gut-and-rebuild of a West Cliff bungalow, now in framing.
			</div>
		</div>

		<div class="flex">
			<div class="flex w-col shrink-0 flex-col justify-between border-r border-line px-6 pt-7 pb-6">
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
								<span class="text-md leading-[18px] text-ink">In progress</span>
							</div>
						</div>
					</div>
				</div>

				<ContactDrawer>
					{#snippet trigger(props)}
						<button type="button" {...props} class="flex h-[52px] w-fit shrink-0 cursor-pointer bg-signal">
							<span class="flex items-center px-[18px] text-sm leading-[18px] font-medium tracking-[0.04em] text-white">
								START A PROJECT LIKE THIS
							</span>
							<span class="flex w-[52px] shrink-0 items-center justify-center border-l border-dashed border-white/40">
								<svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
									<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
								</svg>
							</span>
						</button>
					{/snippet}
				</ContactDrawer>
			</div>

			<div class="flex min-w-0 grow basis-0 flex-col">
				<div class="flex h-11 shrink-0 border-b border-line">
					<div class="flex items-center gap-2 border-r border-line px-5">
						<span class="size-[6px] shrink-0 bg-signal"></span>
						<span class="text-3xs leading-[14px] font-medium tracking-wider text-ink font-mono">
							IN FRAMING
						</span>
					</div>
					<div class="flex items-center gap-2.5 border-r border-line px-5">
						<span class="text-sm leading-[18px] font-medium text-ink">Exterior</span>
					</div>
					<div class="min-w-0 grow basis-0"></div>
				</div>
				<div
					class="min-h-[640px] grow basis-0 bg-placeholder bg-cover bg-[50%_45%]"
					style="background-image: url('/images/hero-bonny-doon.jpg')"
				></div>
			</div>
		</div>
	</section>

	<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
		<div class="border-b border-line py-14 pr-6 pl-[543px]">
			<div class="text-5xl leading-[48px] font-semibold tracking-[-0.035em] text-ink">
				West Cliff Bungalow is a whole-home rebuild a block from the ocean, currently in framing.
			</div>
		</div>
		<div class="flex">
			<div class="flex min-w-0 grow basis-0 flex-col border-r border-line">
				<div class="flex h-11 shrink-0 items-center justify-between border-b border-dashed border-line px-5">
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono">
						THE CHALLENGE
					</div>
				</div>
				<div class="px-5 pt-6 pb-10">
					<div class="text-base leading-[26px] text-body">
						[Site, lot, client goals, constraints.]
					</div>
				</div>
			</div>
			<div class="flex min-w-0 grow basis-0 flex-col border-r border-line">
				<div class="flex h-11 shrink-0 items-center justify-between border-b border-dashed border-line px-5">
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono">
						THE SOLUTION
					</div>
				</div>
				<div class="px-5 pt-6 pb-10">
					<div class="text-base leading-[26px] text-body">
						[How the team designed, permitted and built it.]
					</div>
				</div>
			</div>
			<div class="flex min-w-0 grow basis-0 flex-col">
				<div class="flex h-11 shrink-0 items-center justify-between border-b border-dashed border-line px-5">
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono">
						SERVICES
					</div>
				</div>
				<div class="px-5 pt-3.5 pb-10">
					<div class="flex flex-col">
						{#each services as service (service)}
							<div class="flex items-center gap-3 border-b border-line py-2.5">
								<span class="size-[6px] shrink-0 bg-graphite"></span>
								<span class="text-md leading-[18px] text-ink">{service}</span>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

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
					{#each column as photo (photo.room)}
						<div class="flex flex-col">
							{#if photo.image}
								<button
									type="button"
									onclick={() => openLightbox(photo)}
									aria-label="Enlarge {photo.room.toLowerCase()} photo"
									class="block w-full shrink-0 bg-placeholder bg-cover text-left"
									style="height: {photo.height}px; background-image: url('{photo.image}'); background-position: {photo.imagePosition ??
										'50% 50%'}"
								></button>
							{:else}
								<div class="relative shrink-0 bg-placeholder" style="height: {photo.height}px">
									<div class="absolute top-3.5 left-4 text-3xs leading-[12px] font-medium tracking-[0.16em] text-subtle font-mono">
										PHOTO TO COME
									</div>
								</div>
							{/if}

							<div class="flex h-11 shrink-0 items-center justify-between border-b border-line">
								<div class="flex items-center gap-2.5">
									<div class="text-md leading-[18px] font-medium tracking-tight text-ink">
										West Cliff Bungalow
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
					style="background-image: url('/images/hero-bonny-doon.jpg')"
				>
					<div class="absolute top-4 right-4 border border-graphite bg-surface-raised px-2.5 py-1.5">
						<div class="text-3xs leading-[14px] font-medium tracking-wider text-ink font-mono">AFTER</div>
					</div>
				</div>

				<div
					class="absolute inset-y-0 left-0 overflow-hidden bg-surface-stack-2"
					style="width: {sliderPosition}%"
				>
					<div class="absolute top-4 left-4 border border-graphite bg-surface-raised px-2.5 py-1.5">
						<div class="text-3xs leading-[14px] font-medium tracking-wider text-ink font-mono">BEFORE</div>
					</div>
					<div class="absolute bottom-4 left-4">
						<div class="text-3xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
							PHOTO TO COME
						</div>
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
	</section>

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
			<div class="text-4xl leading-[40px] font-medium tracking-[-0.02em] text-ink">
				"[A short quote from the homeowners about this project and what it was like working with Adam.]"
			</div>
			<div class="flex items-center gap-3.5">
				<div class="size-11 shrink-0 rounded-full bg-placeholder"></div>
				<div class="flex flex-col gap-1.5">
					<div class="text-md leading-[18px] font-medium text-ink">[Homeowner name]</div>
					<div class="text-3xs leading-[14px] font-medium tracking-wider text-muted font-mono">
						SANTA CRUZ, CA · WHOLE-HOME REMODEL
					</div>
				</div>
			</div>
		</div>
	</section>

	<Footer />
</BlueprintFrame>

{#if realPhotos.length > 0}
	<ProjectLightbox
		bind:open={lightboxOpen}
		images={realPhotos.map((p) => p.image)}
		name="West Cliff Bungalow"
		room={realPhotos[lightboxIndex]?.room ?? ''}
		startIndex={lightboxIndex}
	/>
{/if}
