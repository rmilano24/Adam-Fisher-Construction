<script lang="ts">
	import { useQuery } from '@sanity/sveltekit';
	import { urlFor } from '$lib/sanity/image';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Testimonial from '$lib/components/Testimonial.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import type { ApproachPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ApproachPageQueryResult>(data));
	const result = $derived($query.data);
	const approachPage = $derived(result?.approachPage);
	const foundedYear = $derived(result?.siteSettings?.foundedYear);
	const steps = $derived(approachPage?.steps ?? []);

	const backgroundUrl = $derived(
		approachPage?.backgroundImage?.asset
			? urlFor(approachPage.backgroundImage).width(1600).quality(80).url()
			: undefined
	);

	const activeStep = $derived(steps.find((step) => step.active) ?? steps[0]);
	const activeStepNumber = $derived(
		activeStep ? String(steps.indexOf(activeStep) + 1).padStart(2, '0') : undefined
	);
	const totalSteps = $derived(String(steps.length).padStart(2, '0'));
</script>

<svelte:head>
	{#if approachPage}
		<title>{approachPage.headline} | Adam Fisher Construction</title>
		<meta name="description" content={approachPage.description} />
	{/if}
</svelte:head>

<BlueprintFrame>
	<Nav current="approach" />

	{#if approachPage}
		<section class="flex items-end justify-between border-b border-line px-6 pt-7 pb-8 text-xs leading-[16px] antialiased max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
			<div class="flex flex-col gap-5">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{approachPage.eyebrow}
					</div>
				</div>
				<h1 class="text-[96px] leading-[88px] font-semibold tracking-[-0.05em] text-ink max-[640px]:text-[56px] max-[640px]:leading-[54px] max-[640px]:tracking-[-0.045em]">
					{approachPage.headline}
				</h1>
			</div>
			<div class="w-[440px] shrink-0 pb-1.5 text-xl leading-[30px] text-body max-[960px]:w-full max-[640px]:text-base max-[640px]:leading-24">
				{approachPage.description}
			</div>
		</section>

		<section class="flex border-b border-line text-xs leading-[16px] antialiased">
			<div class="w-col shrink-0 border-r border-line px-6 py-10">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{foundedYear ? `SINCE ${foundedYear}` : ''}
					</div>
				</div>
			</div>
			<div class="min-w-0 grow basis-0 px-6 pt-10 pb-14">
				<h2 class="text-4xl leading-[42px] font-medium tracking-[-0.025em] text-ink">
					{approachPage.statement}
				</h2>
			</div>
		</section>

		<section class="flex border-b border-line text-xs leading-[16px] antialiased">
			<div
				class="sticky top-0 h-screen min-w-0 grow basis-0 overflow-clip border-r border-line bg-placeholder bg-cover bg-[55%_50%]"
				style={backgroundUrl ? `background-image: url('${backgroundUrl}')` : undefined}
			>
				{#if activeStep}
					<div class="absolute top-6 left-6 flex items-center gap-2.5 border border-graphite bg-surface-raised px-3.5 py-2.5">
						<span class="size-[7px] shrink-0 bg-signal"></span>
						<span class="text-2xs leading-[14px] font-medium tracking-wider text-ink font-mono">
							STEP {activeStepNumber} / {totalSteps}
						</span>
						<span class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
							{activeStep.title.toUpperCase()}
						</span>
					</div>
				{/if}
				<div class="absolute bottom-6 left-6 text-3xs leading-[14px] font-medium tracking-wider text-white font-mono">
					PINNED · PHOTO SWAPS PER STEP
				</div>
			</div>

			<div class="flex w-[640px] shrink-0 flex-col">
				{#each steps as step, i (step._key)}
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
									{String(i + 1).padStart(2, '0')}
								</div>
								<h2 class="text-3xl leading-8 font-semibold tracking-[-0.03em] text-ink">{step.title}</h2>
							</div>
							<div class="text-md leading-[22px] font-medium text-ink">{step.tagline}</div>
							<div class="text-md leading-6 text-body">{step.body}</div>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<Testimonial testimonials={approachPage.testimonials} />
	{/if}

	<Footer />
</BlueprintFrame>
