<script lang="ts">
	import { useQuery } from '@sanity/sveltekit';
	import { urlFor } from '$lib/sanity/image';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import BioModal from '$lib/components/BioModal.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import type { CompanyPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<CompanyPageQueryResult>(data));
	const result = $derived($query.data);
	const companyPage = $derived(result?.companyPage);

	const leaders = $derived(companyPage?.leaders ?? []);
	const adam = $derived(leaders[0]);
	const adamPhotoUrl = $derived(
		adam?.photo?.asset ? urlFor(adam.photo).width(900).quality(80).url() : undefined
	);

	function leaderPhotoUrl(leader: (typeof leaders)[number]) {
		return leader.photo?.asset ? urlFor(leader.photo).width(700).quality(80).url() : undefined;
	}

	let bioModalOpen = $state(false);
	let bioModalIndex = $state(0);

	function openBio(i: number) {
		bioModalIndex = i;
		bioModalOpen = true;
	}

	function teamPhotoUrl(photo: NonNullable<CompanyPageQueryResult['companyPage']>['teamPhotos'][number]['photo']) {
		return photo.asset ? urlFor(photo).width(900).height(675).fit('crop').quality(80).url() : undefined;
	}
</script>

<svelte:head>
	{#if companyPage}
		<title>{companyPage.headline} | Adam Fisher Construction</title>
		<meta name="description" content={companyPage.aboutStatement} />
	{/if}
</svelte:head>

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
					class="min-h-[720px] grow bg-placeholder bg-cover bg-[50%_30%] max-[720px]:h-[440px] max-[720px]:min-h-0 max-[720px]:grow-0"
					style={adamPhotoUrl ? `background-image: url('${adamPhotoUrl}')` : undefined}
				></div>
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
			     dividers fall outside and don't double up with the frame/section border. -->
			<div class="overflow-hidden">
			<div class="-mr-px -mb-px grid grid-cols-3 max-[1056px]:grid-cols-2 max-[640px]:grid-cols-1">
				{#each leaders as leader, i (leader._key)}
					<button
						type="button"
						onclick={() => openBio(i)}
						class="group flex min-w-0 cursor-pointer flex-col border-r border-b border-line text-left"
					>
						<div class="px-6 pt-6">
							{#if leader.photo?.asset}
								<div
									class="h-[420px] bg-placeholder bg-cover bg-center"
									style="background-image: url('{leaderPhotoUrl(leader)}')"
								></div>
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
							<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
								{leader.role}
							</div>
							<div class="text-md leading-6 text-body">{leader.bio}</div>
							<div class="flex items-center gap-2.5 pt-1.5">
								<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono transition-colors group-hover:text-signal">READ BIO</span>
								<svg width="12" height="12" viewBox="0 0 20 14" class="shrink-0 transition-transform group-hover:translate-x-1">
									<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
								</svg>
							</div>
						</div>
					</button>
				{/each}
			</div>
			</div>
		</section>

		<BioModal bind:open={bioModalOpen} {leaders} startIndex={bioModalIndex} />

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

			<div class="grid grid-cols-3 gap-4 px-6 pb-10">
				{#each companyPage.teamPhotos as photo (photo._key)}
					<div
						class="relative aspect-[4/3] bg-placeholder bg-cover bg-center"
						style={photo.photo?.asset ? `background-image: url('${teamPhotoUrl(photo.photo)}')` : undefined}
					>
						{#if !photo.photo?.asset}
							<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
								PHOTO TO COME
							</div>
						{/if}
						{#if photo.caption}
							<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5">
								<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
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
					class="group flex h-[120px] shrink-0 items-center gap-6 px-6 transition-colors min-[1057px]:hover:bg-surface-raised max-[1056px]:h-auto max-[1056px]:flex-col max-[1056px]:items-start max-[1056px]:gap-2 max-[1056px]:py-5 {i <
					companyPage.values.length - 1
						? 'border-b border-line'
						: ''}"
				>
					<div class="flex min-w-0 grow basis-0 items-center gap-5">
						<span class="hidden size-[9px] shrink-0 bg-signal min-[1057px]:group-hover:block"></span>
						<h2
							use:highlightMarkerReveal
							class="text-7xl leading-[64px] font-semibold tracking-[-0.045em] text-ink max-[640px]:text-5xl max-[640px]:leading-[42px]"
						>
							{value.title}
						</h2>
					</div>
					<div
						class="w-[520px] shrink-0 text-lg leading-7 text-body opacity-60 transition-opacity min-[1057px]:group-hover:opacity-100 max-[1056px]:w-full max-[1056px]:opacity-100 max-[640px]:text-base max-[640px]:leading-6"
					>
						{value.body}
					</div>
				</div>
			{/each}
		</section>
	{/if}

	<Footer />
</BlueprintFrame>
