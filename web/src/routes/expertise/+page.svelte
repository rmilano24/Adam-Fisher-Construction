<script lang="ts">
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ServiceTile from '$lib/components/expertise/ServiceTile.svelte';
	import ServiceIcon from '$lib/components/expertise/ServiceIcon.svelte';
	import type { ServiceKey } from '$lib/sanity/queries';

	const subnav = [
		{ label: 'New Construction', href: '#new-construction' },
		{ label: 'Additions + ADUs', href: '#additions-adus' },
		{ label: 'Renovations + Remodels', href: '#renovations-remodels' },
		{ label: 'Windows + Siding', href: '#windows-siding' },
		{ label: 'Decks + Outdoor Living', href: '#decks-outdoor-living' },
		{ label: 'General Contracting', href: '#general-contracting' }
	];

	const services: {
		id: ServiceKey;
		category: string;
		title: string;
		description: string;
		bullets: string[];
	}[] = [
		{
			id: 'new-construction',
			category: 'GROUND UP',
			title: 'New Construction',
			description:
				'Ground-up custom homes built to your plans, engineered and finished with the same care from foundation to final walkthrough.',
			bullets: ['GROUND-UP HOMES', 'CUSTOM FLOOR PLANS', 'PERMITTING + ENGINEERING', 'FOUNDATION TO FINISH']
		},
		{
			id: 'additions-adus',
			category: 'MORE SPACE',
			title: 'Additions + ADUs',
			description:
				"More space without moving — second-story additions, in-law suites and detached ADUs designed to match your home's character.",
			bullets: ['SECOND-STORY ADDITIONS', 'DETACHED ADUS', 'IN-LAW SUITES', 'SEAMLESS TIE-INS']
		},
		{
			id: 'renovations-remodels',
			category: 'REFRESH',
			title: 'Renovations + Remodels',
			description:
				'Thoughtful updates that improve the way your home looks, functions and feels — from a focused room refresh to a complete home remodel.',
			bullets: ['KITCHENS + BATHS', 'WHOLE-HOME REMODELS', 'LAYOUT + STRUCTURAL CHANGES', 'DESIGN-BUILD SUPPORT']
		},
		{
			id: 'windows-siding',
			category: 'EXTERIOR',
			title: 'Windows + Siding',
			description:
				'Energy-efficient windows and durable siding systems that protect your home and sharpen its curb appeal.',
			bullets: ['WINDOW REPLACEMENT', 'SIDING + TRIM', 'WEATHERPROOFING', 'EXTERIOR REFRESH']
		},
		{
			id: 'decks-outdoor-living',
			category: 'OUTDOORS',
			title: 'Decks + Outdoor Living',
			description:
				'Decks, patios and outdoor structures built to hold up to the coast and bring the whole family outside.',
			bullets: ['DECKS + PATIOS', 'PERGOLAS + COVERS', 'OUTDOOR KITCHENS', 'COASTAL-GRADE MATERIALS']
		},
		{
			id: 'general-contracting',
			category: 'OVERSIGHT',
			title: 'General Contracting + Project Management',
			description:
				'Licensed oversight of every trade, schedule and inspection — so your project moves forward without surprises.',
			bullets: [
				'LICENSED GENERAL CONTRACTING',
				'SUBCONTRACTOR MANAGEMENT',
				'SCHEDULING + BUDGETING',
				'PERMIT + INSPECTION COORDINATION'
			]
		}
	];
</script>

<BlueprintFrame>
	<Nav current="expertise" />

	<div class="flex border-b border-line text-xs leading-[16px] antialiased">
		{#each subnav as item (item.href)}
			<a
				href={item.href}
				class="group flex h-14 grow basis-0 items-center border-r border-line px-6 text-sm leading-[18px] font-regular text-ink hover:bg-surface-hover"
			>
				{item.label}
			</a>
		{/each}
		<a
			href="/contact"
			class="flex h-14 w-[260px] shrink-0 items-center justify-between px-6 text-sm leading-[18px] font-regular text-signal hover:bg-surface-hover"
		>
			START A PROJECT
			<svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0">
				<path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="#AA0000" stroke-width="1.6" />
			</svg>
		</a>
	</div>

	<section class="flex items-end justify-between border-b border-line px-6 py-8 text-xs leading-[16px] antialiased">
		<div class="flex flex-col gap-5">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					EXPERTISE
				</div>
			</div>
			<div class="text-8xl leading-[64px] font-semibold tracking-tightest text-ink">Expertise</div>
		</div>
		<div class="w-[440px] shrink-0 text-lg leading-[27px] font-regular text-ink">
			Remodels, additions, ADUs, decks and new homes — with Adam personally overseeing every phase
			of your project.
		</div>
	</section>

	<section class="flex h-[480px] shrink-0 border-b border-line text-xs leading-[16px] antialiased">
		<div class="relative grow basis-0 overflow-clip border-r border-line">
			<img src="/images/team-photo.jpg" alt="Adam Fisher Construction crew on a job site" class="h-full w-full object-cover" />
		</div>
		<div class="flex w-drawer shrink-0 flex-col justify-between px-8 py-8">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					OVERVIEW
				</div>
			</div>
			<div class="text-2xl leading-8 font-regular tracking-tight text-ink">
				Over 20 years building and remodeling homes across Santa Cruz County, Adam Fisher
				Construction leads every project personally — from the first walkthrough to the final
				inspection — so nothing gets lost between the plans and the people doing the work.
			</div>
		</div>
	</section>

	<section class="flex flex-wrap border-b border-line">
		{#each services as service, i (service.id)}
			<div id={service.id} class="flex w-1/3 flex-col" class:border-b={i < 3} class:border-line={i < 3}>
				<ServiceTile
					category={service.category}
					title={service.title}
					description={service.description}
					bullets={service.bullets}
					border={(i + 1) % 3 !== 0}
				>
					{#snippet icon()}
						<ServiceIcon serviceKey={service.id} class="block h-full w-full" />
					{/snippet}
				</ServiceTile>
			</div>
		{/each}
	</section>

	<Footer />
</BlueprintFrame>
