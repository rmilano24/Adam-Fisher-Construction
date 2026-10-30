<script lang="ts">
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const principles = [
		{
			title: 'Listen first',
			body: "Every project begins with understanding the homeowner's priorities, concerns and long-term goals."
		},
		{
			title: 'Plan carefully',
			body: 'Clear scope, realistic expectations and thoughtful sequencing create a stronger project from the start.'
		},
		{
			title: 'Stay involved',
			body: 'Adam remains accessible and directly engaged as the work progresses.'
		},
		{
			title: 'Build it right',
			body: 'Good construction is not about shortcuts. It is about sound decisions, quality materials and careful execution.'
		}
	];

	const leaders = [
		{
			name: 'Adam Fisher',
			role: 'OWNER + CONTRACTOR',
			bio: 'Owner and primary contractor. On site, personally involved, from the first walkthrough to the final punch list.',
			image: '/images/adam-standing.jpg',
			imagePosition: '50% 25%'
		},
		{
			name: 'Jack',
			role: '[ROLE]',
			bio: '[Short bio — years in the trades, specialty.]'
		},
		{
			name: 'Jeremy',
			role: '[ROLE]',
			bio: '[Short bio — years in the trades, specialty.]'
		}
	];

	const values = [
		{
			title: 'Craftsmanship',
			body: 'Every joint, seam, and finish held to a standard the crew would want in their own home, not just what passes inspection.'
		},
		{
			title: 'Transparency',
			body: 'Homeowners get straight answers on cost, timeline, and tradeoffs before problems become surprises, not after.'
		},
		{
			title: 'Accountability',
			body: "If something's off, it gets fixed without a fight; the crew that made the promise is the crew that keeps it."
		},
		{
			title: 'Collaboration',
			body: 'Treating the homeowner as a partner in the build, not a bystander waiting for a reveal.'
		},
		{
			title: 'Reliability',
			body: 'Showing up when scheduled, finishing when promised — the unglamorous trait that actually earns referrals in residential construction.'
		}
	];
</script>

<BlueprintFrame>
	<Nav current="company" />

	<section class="flex items-end justify-between gap-10 border-b border-line px-6 pt-9 pb-10 text-xs leading-[16px] antialiased">
		<div class="flex flex-col gap-[22px]">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					COMPANY
				</div>
			</div>
			<div class="w-[880px] text-[88px] leading-[82px] font-semibold tracking-[-0.05em] text-ink">
				Experienced, hands-on and local.
			</div>
		</div>
		<div class="pb-2 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
			APTOS, CA · SANTA CRUZ COUNTY
		</div>
	</section>

	<section class="flex border-b border-line text-xs leading-[16px] antialiased">
		<div class="flex w-col shrink-0 flex-col border-r border-line">
			<div
				class="min-h-[720px] grow bg-placeholder bg-cover bg-[50%_30%]"
				style="background-image: url('/images/adam-standing.jpg')"
			></div>
			<div class="flex h-[52px] shrink-0 items-center justify-between border-t border-line px-6">
				<div class="text-md leading-[18px] font-medium text-ink">Adam Fisher</div>
				<div class="text-3xs leading-[14px] font-medium tracking-wider text-muted font-mono">
					OWNER + PRIMARY CONTRACTOR
				</div>
			</div>
		</div>

		<div class="flex min-w-0 grow basis-0 flex-col justify-between">
			<div class="flex flex-col gap-[22px] px-6 pt-8 pb-10">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						ABOUT
					</div>
				</div>
				<div class="text-3xl leading-[38px] font-medium tracking-[-0.02em] text-ink">
					Adam Fisher Construction is an Aptos-based residential construction company serving
					homeowners throughout Santa Cruz County. For more than 20 years, Adam has built a
					reputation for dependable communication, practical problem-solving and quality
					workmanship.
				</div>
				<div class="text-lg leading-[29px] text-body">
					As owner and primary contractor, Adam remains personally involved throughout each
					project. Clients work directly with the person responsible for the job, allowing for
					clearer communication, greater flexibility and close attention to the details that
					matter.
				</div>
				<div class="text-lg leading-[29px] text-body">
					Adam's son joined the business in 2022, bringing fresh energy while learning the trade
					through the same values that have guided the company from the beginning: show up,
					communicate honestly, respect the client's home and do the work properly.
				</div>
				<div class="text-lg leading-[29px] text-body">
					From decks and renovations to additions, ADUs and new construction, the goal is simple:
					solid work and an experience clients feel good recommending.
				</div>
			</div>

			<div class="flex flex-col border-t border-graphite">
				<div class="flex h-11 shrink-0 items-center border-b border-line px-6">
					<div class="text-2xs leading-[14px] font-medium tracking-wider text-graphite font-mono">
						ADAM'S PRINCIPLES
					</div>
				</div>
				<div class="flex border-b border-line">
					{#each principles.slice(0, 2) as principle, i (principle.title)}
						<div
							class="flex min-w-0 grow basis-0 flex-col gap-2.5 px-6 pt-[22px] pb-[26px]"
							class:border-r={i === 0}
							class:border-line={i === 0}
						>
							<div class="flex items-center gap-2.5">
								<span class="size-[7px] shrink-0 bg-graphite"></span>
								<span class="text-xl leading-[26px] font-semibold tracking-[-0.02em] text-ink">
									{principle.title}
								</span>
							</div>
							<div class="text-md leading-6 text-body">{principle.body}</div>
						</div>
					{/each}
				</div>
				<div class="flex">
					{#each principles.slice(2, 4) as principle, i (principle.title)}
						<div
							class="flex min-w-0 grow basis-0 flex-col gap-2.5 px-6 pt-[22px] pb-[26px]"
							class:border-r={i === 0}
							class:border-line={i === 0}
						>
							<div class="flex items-center gap-2.5">
								<span class="size-[7px] shrink-0 bg-graphite"></span>
								<span class="text-xl leading-[26px] font-semibold tracking-[-0.02em] text-ink">
									{principle.title}
								</span>
							</div>
							<div class="text-md leading-6 text-body">{principle.body}</div>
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
				<div class="text-6xl leading-[50px] font-semibold tracking-tightest text-ink">
					Our leadership
				</div>
			</div>
		</div>

		<div class="flex">
			{#each leaders as leader, i (leader.name)}
				<div class="flex min-w-0 grow basis-0 flex-col" class:border-r={i < leaders.length - 1} class:border-line={i < leaders.length - 1}>
					<div class="px-6 pt-6">
						{#if leader.image}
							<div
								class="h-[420px] bg-placeholder bg-cover"
								style="background-image: url('{leader.image}'); background-position: {leader.imagePosition ??
									'50% 50%'}"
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
						<div class="text-2xl leading-7 font-semibold tracking-[-0.02em] text-ink">{leader.name}</div>
						<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
							{leader.role}
						</div>
						<div class="text-md leading-6 text-body">{leader.bio}</div>
						<div class="flex items-center gap-2.5 pt-1.5">
							<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono">READ BIO</span>
							<svg width="12" height="12" viewBox="0 0 20 14" class="shrink-0">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
							</svg>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
		<div class="flex items-end justify-between gap-10 px-6 pt-8 pb-7">
			<div class="flex flex-col gap-4">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						OUR TEAM
					</div>
				</div>
				<div class="w-[760px] text-7xl leading-[64px] font-semibold tracking-[-0.045em] text-ink">
					The crew behind every build.
				</div>
			</div>
			<div class="w-[400px] shrink-0 pb-1.5 text-lg leading-7 text-body">
				The crew members and trusted trade partners who show up on Adam's jobs, from framing to
				finish.
			</div>
		</div>

		<div class="flex flex-col px-6 pb-10">
			<div class="flex gap-4">
				<div
					class="relative h-[656px] min-w-0 grow-[2] basis-0 bg-placeholder bg-cover bg-[55%_45%]"
					style="background-image: url('/images/aptos-attic-deck.jpg')"
				>
					<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5">
						<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
							THE CREW · ON SITE
						</span>
					</div>
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-4">
					<div
						class="group relative h-[320px] shrink-0 overflow-clip bg-placeholder bg-cover bg-[50%_50%]"
						style="background-image: url('/images/hero-bonny-doon.jpg')"
					>
						<svg width="13" height="13" viewBox="0 0 13 13" class="absolute top-4 left-4 opacity-0 transition-opacity group-hover:opacity-100">
							<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
						</svg>
						<svg width="13" height="13" viewBox="0 0 13 13" class="absolute top-4 right-4 opacity-0 transition-opacity group-hover:opacity-100">
							<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
						</svg>
						<svg width="13" height="13" viewBox="0 0 13 13" class="absolute right-4 bottom-4 opacity-0 transition-opacity group-hover:opacity-100">
							<path d="M6.5 0v13M0 6.5h13" fill="#000000" stroke="#FFFFFF" stroke-width="1.2" />
						</svg>
						<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5 transition-colors group-hover:border-graphite">
							<span class="size-[6px] shrink-0 bg-signal"></span>
							<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
								[NAME] · [TRADE]
							</span>
						</div>
					</div>
					<div class="relative h-[320px] shrink-0 bg-placeholder">
						<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
							PHOTO TO COME
						</div>
						<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5">
							<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
								[NAME] · [TRADE]
							</span>
						</div>
					</div>
				</div>
			</div>

			<div class="flex gap-4 pt-4">
				<div class="relative h-[400px] min-w-0 grow basis-0 bg-placeholder">
					<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
						PHOTO TO COME
					</div>
					<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5">
						<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
							[NAME] · [TRADE]
						</span>
					</div>
				</div>
				<div class="relative h-[400px] min-w-0 grow basis-0 bg-placeholder">
					<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
						PHOTO TO COME
					</div>
					<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5">
						<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
							[NAME] · [TRADE]
						</span>
					</div>
				</div>
				<div class="relative h-[400px] min-w-0 grow-[2] basis-0 bg-placeholder">
					<div class="absolute top-3.5 left-4 text-3xs leading-[14px] font-medium tracking-[0.16em] text-subtle font-mono">
						PHOTO TO COME
					</div>
					<div class="absolute bottom-4 left-4 flex items-center gap-2 border border-line bg-surface-raised px-2.5 py-1.5">
						<span class="text-3xs leading-[14px] font-medium tracking-[0.16em] text-ink font-mono">
							[TRADE PARTNER]
						</span>
					</div>
				</div>
			</div>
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
		{#each values as value (value.title)}
			<div class="group flex h-[120px] shrink-0 items-center gap-6 border-b border-line px-6 transition-colors hover:bg-surface-raised">
				<div class="flex min-w-0 grow basis-0 items-center gap-5">
					<span class="hidden size-[9px] shrink-0 bg-signal group-hover:block"></span>
					<span class="text-7xl leading-[64px] font-semibold tracking-[-0.045em] text-ink">
						{value.title}
					</span>
				</div>
				<div class="w-[520px] shrink-0 text-lg leading-7 text-body opacity-60 transition-opacity group-hover:opacity-100">
					{value.body}
				</div>
			</div>
		{/each}
	</section>

	<Footer />
</BlueprintFrame>
