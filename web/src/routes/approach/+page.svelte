<script lang="ts">
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Testimonial from '$lib/components/Testimonial.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { placeholderTestimonials } from '$lib/data/placeholderTestimonials';

	const steps = [
		{
			number: '01',
			title: 'Vision',
			tagline: 'Start with what you want, not what you think is possible.',
			body: "Bring the Pinterest boards, the napkin sketches and the list of things you've always hated about your kitchen. At this stage nothing is off the table. We'll walk the site with you, ask a lot of questions and add what we've learned from twenty years of building in this county — what works, what doesn't and what it actually costs.",
			active: true
		},
		{
			number: '02',
			title: 'Budget',
			tagline: 'Honest numbers, early.',
			body: "For most people a home is the biggest investment they'll ever make. We'll help you set a realistic budget before design gets too far along, so there are no surprises later. Every choice you make along the way, from framing to finishes, gets weighed against that number so you always know where you stand."
		},
		{
			number: '03',
			title: 'Design & Planning',
			tagline: 'Turning ideas into drawings.',
			body: "We work alongside trusted local architects, engineers and designers. Sometimes they bring us in, and sometimes we bring them in. Either way, your builder is part of the conversation from the start, so the plans on paper are ones that can actually be built — on budget and on schedule."
		},
		{
			number: '04',
			title: 'Permitting',
			tagline: 'We know the process.',
			body: 'Permitting in Santa Cruz County is one of the slowest parts of building on the coast. We handle the submittals, respond to corrections and track every inspection, so delays get caught early instead of stalling your project for months.'
		},
		{
			number: '05',
			title: 'Construction',
			tagline: 'Boots on the ground, every day.',
			body: "Adam runs the site personally, with the same small crew from first nail to last. You'll get a weekly update on progress and what's coming next, and the job site stays clean and organized the whole way through."
		},
		{
			number: '06',
			title: 'Walkthrough',
			tagline: 'A clean handoff, not a goodbye.',
			body: 'We walk the finished space together, close out the punch list and make sure every system is explained before we leave. Warranty coverage and our contact information stay with you long after the crew packs up.'
		}
	];
</script>

<BlueprintFrame>
	<Nav current="approach" />

	<section class="flex items-end justify-between border-b border-line px-6 pt-7 pb-8 text-xs leading-[16px] antialiased">
		<div class="flex flex-col gap-5">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					APPROACH
				</div>
			</div>
			<div class="text-[96px] leading-[88px] font-semibold tracking-[-0.05em] text-ink">Approach</div>
		</div>
		<div class="w-[440px] shrink-0 pb-1.5 text-xl leading-[30px] text-body">
			From the first conversation to the final walkthrough.
		</div>
	</section>

	<section class="flex border-b border-line text-xs leading-[16px] antialiased">
		<div class="w-col shrink-0 border-r border-line px-6 py-10">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					SINCE 2003
				</div>
			</div>
		</div>
		<div class="min-w-0 grow basis-0 px-6 pt-10 pb-14">
			<div class="text-4xl leading-[42px] font-medium tracking-[-0.025em] text-ink">
				Since 2003, Adam Fisher Construction has built and remodeled homes from Aptos to Soquel and
				beyond. A good build comes down to good planning and honest communication. You'll know
				what's happening, why it's happening and what comes next, from the first conversation to
				the final walkthrough.
			</div>
		</div>
	</section>

	<section class="flex border-b border-line text-xs leading-[16px] antialiased">
		<div
			class="sticky top-0 h-screen min-w-0 grow basis-0 overflow-clip border-r border-line bg-placeholder bg-cover bg-[55%_50%]"
			style="background-image: url('/images/aptos-attic-deck.jpg')"
		>
			<div class="absolute top-6 left-6 flex items-center gap-2.5 border border-graphite bg-surface-raised px-3.5 py-2.5">
				<span class="size-[7px] shrink-0 bg-signal"></span>
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono">STEP 01 / 06</span>
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">VISION</span>
			</div>
			<div class="absolute bottom-6 left-6 text-3xs leading-[14px] font-medium tracking-wider text-white font-mono">
				PINNED · PHOTO SWAPS PER STEP
			</div>
		</div>

		<div class="flex w-[640px] shrink-0 flex-col">
			{#each steps as step, i (step.number)}
				<div
					class="flex gap-5 px-6 pt-7 pb-8"
					class:border-b={i < steps.length - 1}
					class:border-line={i < steps.length - 1}
					class:bg-surface-raised={step.active}
				>
					<div class="flex w-4 shrink-0 flex-col items-center gap-2 pt-2">
						<span
							class="size-[9px] shrink-0 {step.active ? 'bg-signal' : 'border border-line bg-ground'}"
						></span>
						<span class="min-h-[60px] w-px grow {step.active ? 'bg-graphite' : 'bg-line'}"></span>
					</div>
					<div class="flex min-w-0 grow basis-0 flex-col gap-2.5" class:opacity-[0.42]={!step.active}>
						<div class="flex items-baseline gap-3">
							<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
								{step.number}
							</div>
							<div class="text-3xl leading-8 font-semibold tracking-[-0.03em] text-ink">{step.title}</div>
						</div>
						<div class="text-md leading-[22px] font-medium text-ink">{step.tagline}</div>
						<div class="text-md leading-6 text-body">{step.body}</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<Testimonial testimonials={placeholderTestimonials} />

	<Footer />
</BlueprintFrame>
