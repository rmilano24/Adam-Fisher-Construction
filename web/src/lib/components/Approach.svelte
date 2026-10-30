<script lang="ts">
	const steps = [
		{
			week: 'WK 0',
			title: 'Vision',
			body: 'Walk the site, talk goals and agree on what a great outcome looks like.',
			active: true
		},
		{
			week: 'WK 1–2',
			title: 'Budget',
			body: 'A clear, line-item estimate with honest trade-offs.'
		},
		{
			week: 'WK 2–8',
			title: 'Design & Planning',
			body: 'Coordinate architects and engineers so plans are buildable.'
		},
		{
			week: 'COUNTY',
			title: 'Permitting',
			body: 'Submittals, corrections and inspections handled.'
		},
		{
			week: 'ON SITE',
			title: 'Construction',
			body: 'Adam runs the site daily, with weekly updates.'
		},
		{
			week: 'HANDOVER',
			title: 'Walkthrough',
			body: 'A final walkthrough together, punch list closed.'
		}
	];
</script>

<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
	<div
		class="relative h-[620px] shrink-0 overflow-clip bg-placeholder bg-cover bg-position-[50%_45%]"
		style="background-image: url(/images/team-photo.jpg)"
	>
		<div class="absolute bottom-0 left-0 flex w-col flex-col gap-5 border-t border-r border-line bg-surface px-6 pt-7 pb-8">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					APPROACH
				</div>
			</div>
			<div class="text-7xl leading-[62px] font-semibold tracking-tightest text-ink">How we build</div>
			<div class="w-[420px] text-base leading-[26px] font-regular text-muted">
				One crew, one point of contact. Adam is on site at every stage, from the first conversation
				to the final walkthrough.
			</div>
			<div class="flex pt-1">
				<a href="/approach" class="flex h-12 border border-graphite">
					<span class="flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink">
						OUR APPROACH
					</span>
					<span class="flex w-12 shrink-0 items-center justify-center border-l border-dashed border-line">
						<svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg>
					</span>
				</a>
			</div>
		</div>
	</div>

	<div class="flex flex-col gap-7 border-t border-line px-6 pt-10 pb-12">
		<div class="relative h-7 shrink-0">
			<svg viewBox="0 0 1342 28" class="absolute top-0 left-0 w-full">
				<defs>
					<pattern id="ruler-tick" width="11.18" height="28" patternUnits="userSpaceOnUse">
						<rect x="0" y="20" width="1" height="8" fill="#c9c9c0" />
					</pattern>
				</defs>
				<rect width="1342" height="28" fill="url(#ruler-tick)" />
				<path d="M0 27.5H1342" stroke="var(--color-graphite)" />
				<path d="M0.5 4V28M224 4V28M447 4V28M671 4V28M894 4V28M1118 4V28M1341.5 4V28" stroke="var(--color-graphite)" />
				<rect x="0" y="24" width="224" height="4" fill="var(--color-signal)" />
			</svg>
		</div>

		<div class="flex">
			{#each steps as step, i (step.title)}
				<div class="flex grow basis-0 flex-col gap-2.5" class:pr-6={i < steps.length - 1}>
					<div
						class="text-2xs leading-[14px] font-medium font-mono"
						class:text-signal={step.active}
						class:text-muted={!step.active}
					>
						{step.week}
					</div>
					<div class="text-2xl leading-7 font-medium tracking-[-0.02em] text-ink">{step.title}</div>
					<div class="text-sm leading-[21px] font-regular text-body">{step.body}</div>
				</div>
			{/each}
		</div>
	</div>
</section>
