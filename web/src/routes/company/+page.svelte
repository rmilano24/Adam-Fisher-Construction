<script lang="ts">
	import Photo from '$lib/components/Photo.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { useQuery } from '@sanity/sveltekit';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import BioModal from '$lib/components/BioModal.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import type { CompanyLeader, CompanyPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<CompanyPageQueryResult>(data));
	const result = $derived($query.data);
	const companyPage = $derived(result?.companyPage);

	const leaders = $derived(companyPage?.leaders ?? []);
	const adam = $derived(leaders[0]);

	// "Show bio" off in the Studio hides a leader's bio text and "Read bio", and
	// leaves them out of the bio popup (missing counts as on).
	const hasBio = (leader: CompanyLeader) => leader.showBio !== false && !!leader.bio;
	const bioLeaders = $derived(leaders.filter(hasBio));

	let bioModalOpen = $state(false);
	let bioModalIndex = $state(0);

	function openBio(leader: CompanyLeader) {
		bioModalIndex = Math.max(bioLeaders.indexOf(leader), 0);
		bioModalOpen = true;
	}


	// Crew mosaic (Paper: Company → "Crew · mosaic"), repeating every 6 photos on
	// a 12-column grid:
	//   row A: [ big 8 cols × 656px ][ small 4 cols × 320 ]
	//                                [ small 4 cols × 320 ]
	//   row B: [ 3 cols × 400 ][ 3 cols × 400 ][ 6 cols × 400 ]
	// When the last group is incomplete, its final row stretches to fill the width.
	// Not clickable, so deliberately no hover effect.
	// Tablet: two columns (the big photo spans both).
	// Phones (Paper: Company · Mobile → "Crew · mosaic"), per group of 6:
	//   [ full × 240 ] / [ half × 200 ][ half × 200 ] ×2 / [ full × 220 ]
	// A half photo left without a partner at the end goes full width.
	function teamTileClass(i: number, total: number) {
		const slot = i % 6;
		const groupStart = i - slot;
		const inGroup = Math.min(6, total - groupStart);
		// Tablet: big photo spans both columns; a leftover odd photo at the end does too.
		const lastAlone = i === total - 1 && slot !== 0 && (total - 1) % 2 === 1;
		const tablet =
			slot === 0 || lastAlone
				? 'max-[1056px]:col-span-2 max-[1056px]:h-[440px]'
				: 'max-[1056px]:col-span-1 max-[1056px]:h-[300px]';
		const phoneAlone = (slot === 1 || slot === 3) && i === total - 1;
		const phone =
			slot === 0
				? 'max-[640px]:col-span-2 max-[640px]:h-[240px]'
				: slot === 5
					? 'max-[640px]:col-span-2 max-[640px]:h-[220px]'
					: phoneAlone
						? 'max-[640px]:col-span-2 max-[640px]:h-[220px]'
						: 'max-[640px]:col-span-1 max-[640px]:h-[200px]';
		let desktop: string;
		if (slot === 0) {
			desktop = inGroup === 1 ? 'col-span-12 h-[656px]' : 'col-span-8 row-span-2 h-[656px]';
		} else if (slot <= 2) {
			// a lone small photo beside the big one fills the full height instead
			desktop = inGroup === 2 ? 'col-span-4 row-span-2 h-[656px]' : 'col-span-4 h-[320px]';
		} else {
			const rowCount = inGroup - 3; // photos in row B: 1, 2 or 3
			if (rowCount === 1) desktop = 'col-span-12 h-[400px]';
			else if (rowCount === 2) desktop = 'col-span-6 h-[400px]';
			else desktop = slot === 5 ? 'col-span-6 h-[400px]' : 'col-span-3 h-[400px]';
		}
		return `${desktop} ${tablet} ${phone}`;
	}
</script>

<Seo
	seo={companyPage?.seo}
	title={companyPage?.headline}
	description={companyPage?.aboutStatement}
	image={companyPage?.teamPhotos?.[0]?.photo ?? adam?.photo}
/>

<BlueprintFrame>
	<Nav current="company" />

	{#if companyPage}
		<section class="flex items-end justify-between gap-10 border-b border-line px-6 pt-9 pb-10 text-xs leading-[16px] antialiased max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-6">
			<div class="min-w-0 grow flex flex-col gap-[22px]">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{companyPage.eyebrow}
					</div>
				</div>
				<h1
					use:highlightMarkerReveal
					class="w-full max-w-[880px] text-[88px] leading-[82px] font-semibold tracking-[-0.05em] text-ink max-[960px]:max-w-none max-[960px]:text-[72px] max-[960px]:leading-[68px] max-[640px]:text-[44px] max-[640px]:leading-[44px] max-[640px]:tracking-[-0.045em]"
				>
					{companyPage.headline}
				</h1>
			</div>
			<div class="w-max shrink-0 pb-2 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono whitespace-nowrap">
				{companyPage.locationLabel}
			</div>
		</section>

		<section class="flex border-b border-line text-xs leading-[16px] antialiased max-[720px]:flex-col">
			<div class="flex w-col shrink-0 flex-col border-r border-line max-[1111px]:w-[37%] max-[1111px]:shrink max-[720px]:w-full max-[720px]:border-r-0 max-[720px]:border-b">
				<div
					class="relative isolate min-h-[720px] grow bg-placeholder max-[720px]:h-[440px] max-[720px]:min-h-0 max-[720px]:grow-0"
				>
					<Photo
						image={adam?.photo}
						alt={adam?.photo?.alt ?? adam?.name ?? ''}
						position="50% 30%"
						sizes="(max-width: 720px) 100vw, 40vw"
						widths={[480, 800, 1200]}
					/>
				</div>
				{#if adam}
					<div class="flex h-[52px] shrink-0 items-center justify-between border-t border-line px-6">
						<div class="text-md leading-[18px] font-medium text-ink">{adam.name}</div>
						<div class="text-3xs leading-[14px] font-medium tracking-wider text-muted font-mono">
							{adam.role}
						</div>
					</div>
				{/if}
			</div>

			<div class="flex min-w-0 grow basis-0 flex-col justify-between max-[720px]:w-full">
				<div class="flex flex-col gap-[22px] px-6 pt-8 pb-10">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							ABOUT
						</div>
					</div>
					<h2
						class="text-3xl leading-[38px] font-medium tracking-[-0.02em] text-ink max-[960px]:text-2xl max-[960px]:leading-8 max-[640px]:text-xl max-[640px]:leading-[30px] max-[640px]:tracking-[-0.015em]"
					>
						{companyPage.aboutStatement}
					</h2>
					{#each companyPage.aboutParagraphs as paragraph, i (i)}
						<div class="text-lg leading-[29px] text-body max-[640px]:text-base max-[640px]:leading-26">{paragraph}</div>
					{/each}
				</div>

				<div class="flex flex-col border-t border-graphite">
					<div class="flex h-11 shrink-0 items-center border-b border-line px-6">
						<div class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono">
							ADAM'S PRINCIPLES
						</div>
					</div>
					<div class="flex border-b border-line max-[640px]:flex-col max-[640px]:border-b-0">
						{#each companyPage.principles.slice(0, 2) as principle, i (principle._key)}
							<div
								class="flex min-w-0 grow basis-0 flex-col gap-2.5 px-6 pt-[22px] pb-[26px] {i === 0
									? 'border-r border-line max-[640px]:border-r-0 max-[640px]:border-b'
									: 'max-[640px]:border-b max-[640px]:border-line'}"
							>
								<div class="flex items-center gap-2.5">
									<span class="size-[7px] shrink-0 bg-graphite"></span>
									<h3 class="text-xl leading-[26px] font-semibold tracking-[-0.02em] text-ink">
										{principle.title}
									</h3>
								</div>
								<div class="text-md leading-6 text-body max-[640px]:text-base">{principle.body}</div>
							</div>
						{/each}
					</div>
					<div class="flex max-[640px]:flex-col">
						{#each companyPage.principles.slice(2, 4) as principle, i (principle._key)}
							<div
								class="flex min-w-0 grow basis-0 flex-col gap-2.5 px-6 pt-[22px] pb-[26px] {i === 0
									? 'border-r border-line max-[640px]:border-r-0 max-[640px]:border-b'
									: ''}"
							>
								<div class="flex items-center gap-2.5">
									<span class="size-[7px] shrink-0 bg-graphite"></span>
									<h3 class="text-xl leading-[26px] font-semibold tracking-[-0.02em] text-ink">
										{principle.title}
									</h3>
								</div>
								<div class="text-md leading-6 text-body max-[640px]:text-base">{principle.body}</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</section>

		<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
			<div class="flex items-end justify-between px-6 pt-8 pb-7">
				<div class="flex flex-col gap-4">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							LEADERSHIP
						</div>
					</div>
					<h2 use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-tightest text-ink max-[640px]:text-4xl max-[640px]:leading-9 max-[640px]:tracking-[-0.035em]">
						Our leadership
					</h2>
				</div>
			</div>

			<!-- Fixed columns (3 desktop / 2 tablet / 1 mobile) so a short list doesn't
			     stretch cards across the row. Every card draws its own right + bottom
			     divider; the grid hangs 1px past the clipped wrapper so the outer edge's
			     dividers fall outside and don't double up with the frame/section border.
			     The top border separates the cards from the "Our leadership" header. -->
			<div class="overflow-hidden border-t border-line">
			<div class="-mr-px -mb-px grid grid-cols-3 max-[1056px]:grid-cols-2 max-[640px]:grid-cols-1">
				{#each leaders as leader (leader._key)}
					{@const withBio = hasBio(leader)}
					<!-- Cards without a bio aren't clickable: same layout, no hover state. -->
					{#if withBio}
						<button
							type="button"
							onclick={() => openBio(leader)}
							class="fx-roll group flex min-w-0 cursor-pointer flex-col border-r border-b border-line text-left transition-colors duration-300 ease-in-out hover:bg-surface-raised focus-visible:bg-surface-raised motion-reduce:transition-none"
						>
							{@render leaderCard(leader, true)}
						</button>
					{:else}
						<div class="flex min-w-0 flex-col border-r border-b border-line">
							{@render leaderCard(leader, false)}
						</div>
					{/if}
				{/each}
			</div>
			</div>
		</section>

		{#snippet leaderCard(leader: CompanyLeader, withBio: boolean)}
			<div class="px-6 pt-6">
				{#if leader.photo?.asset}
					<!-- Same slow zoom as the project galleries, on hovering the card. -->
					<div class="relative isolate h-[420px] overflow-clip bg-placeholder">
						<!-- No hotspot set: favour the top third so heads aren't cropped in
						     tall portrait photos. A hotspot set in the Studio wins. -->
						<Photo
							image={leader.photo}
							alt={leader.photo?.alt ?? leader.name}
							sizes="(max-width: 640px) 100vw, (max-width: 1056px) 50vw, 33vw"
							widths={[400, 640, 960]}
							position={leader.photo?.hotspot ? undefined : '50% 25%'}
							class={withBio
								? 'transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none'
								: ''}
						/>
					</div>
				{:else}
					<div class="relative h-[420px] bg-placeholder">
						<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
							HEADSHOT · BRANDED GEAR
						</div>
					</div>
				{/if}
			</div>
			<div class="flex flex-col gap-2.5 px-6 pt-5 pb-7">
				<h3 class="text-2xl leading-7 font-semibold tracking-[-0.02em] text-ink max-[640px]:text-xl max-[640px]:leading-26">{leader.name}</h3>
				<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono uppercase">
					{leader.role}
				</div>
				{#if withBio}
				<div class="text-md leading-6 text-body">{leader.bio}</div>
				<div class="flex items-center gap-2.5 pt-1.5">
					<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono transition-colors group-hover:text-signal"><span class="btn-fx-text"><span data-text="READ BIO">READ BIO</span></span></span>
					<span class="fx-arrow">
						<span><svg width="12" height="12" viewBox="0 0 20 14" class="shrink-0"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" /></svg></span>
						<span aria-hidden="true"><svg width="12" height="12" viewBox="0 0 20 14" class="shrink-0"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" /></svg></span>
					</span>
				</div>
				{/if}
			</div>
		{/snippet}

		<BioModal bind:open={bioModalOpen} leaders={bioLeaders} startIndex={bioModalIndex} />

		<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
			<div class="flex items-end justify-between gap-10 px-6 pt-8 pb-7 max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
				<div class="min-w-0 grow flex flex-col gap-4">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							OUR TEAM
						</div>
					</div>
					<h2
						use:highlightMarkerReveal
						class="w-full max-w-[760px] text-7xl leading-[64px] font-semibold tracking-[-0.045em] text-ink max-[960px]:max-w-none max-[640px]:text-4xl max-[640px]:leading-9 max-[640px]:tracking-[-0.035em]"
					>
						{companyPage.teamHeadline}
					</h2>
				</div>
				<div class="w-[400px] shrink-0 pb-1.5 text-lg leading-7 text-body max-[960px]:w-full max-[640px]:text-base max-[640px]:leading-6">
					{companyPage.teamDescription}
				</div>
			</div>

			<div class="grid grid-cols-12 gap-4 px-6 pb-10 max-[1056px]:grid-cols-2 max-[640px]:gap-3">
				{#each companyPage.teamPhotos as photo, i (photo._key)}
					<div class="relative isolate min-w-0 overflow-clip bg-placeholder {teamTileClass(i, companyPage.teamPhotos.length)}">
						{#if photo.photo?.asset}
							<!-- Static: these photos aren't clickable, so no hover state. -->
							<Photo
								image={photo.photo}
								alt={photo.photo.alt ?? photo.caption ?? ''}
								sizes={i % 6 === 0 || i % 6 === 5
									? '(max-width: 640px) 100vw, (max-width: 1056px) 100vw, 66vw'
									: '(max-width: 640px) 50vw, (max-width: 1056px) 50vw, 33vw'}
							/>
						{:else}
							<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
								PHOTO TO COME
							</div>
						{/if}
						{#if photo.caption}
							<div class="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5 max-[640px]:bottom-2.5 max-[640px]:left-2.5 max-[640px]:max-w-[calc(100%-1.25rem)] max-[640px]:px-2 max-[640px]:py-[5px]">
								<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono max-[640px]:tracking-[0.06em]">
									{photo.caption}
								</span>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</section>

		<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
			<div class="flex h-14 shrink-0 items-center px-6">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						OUR VALUES
					</div>
				</div>
			</div>
			{#each companyPage.values as value, i (value._key)}
				<div
					class="flex h-[120px] shrink-0 items-center gap-6 px-6 max-[1056px]:h-auto max-[1056px]:flex-col max-[1056px]:items-start max-[1056px]:gap-2 max-[1056px]:py-5 {i <
					companyPage.values.length - 1
						? 'border-b border-line'
						: ''}"
				>
					<div class="flex min-w-0 grow basis-0 items-center gap-5">
						<h2
							use:highlightMarkerReveal
							class="text-7xl leading-[64px] font-semibold tracking-[-0.045em] text-ink max-[640px]:text-5xl max-[640px]:leading-[42px]"
						>
							{value.title}
						</h2>
					</div>
					<div
						class="w-[520px] shrink-0 text-lg leading-7 text-body max-[1056px]:w-full max-[640px]:text-base max-[640px]:leading-6"
					>
						{value.body}
					</div>
				</div>
			{/each}
		</section>
	{/if}

	<Footer />
</BlueprintFrame>
