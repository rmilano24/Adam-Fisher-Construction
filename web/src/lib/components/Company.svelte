<script lang="ts">
	const values = [
		{
			n: '01',
			title: 'Owner-led',
			body: 'Adam is directly involved in the work and available throughout the project.'
		},
		{
			n: '02',
			title: 'Clear communication',
			body: 'Straight answers, practical guidance and consistent updates without the runaround.'
		},
		{
			n: '03',
			title: 'Local experience',
			body: 'More than two decades building and remodeling homes in the Santa Cruz area.'
		},
		{
			n: '04',
			title: 'Careful craftsmanship',
			body: "A strong eye for detail and work that's built properly and made to last."
		}
	];
</script>

<section class="flex border-y border-line text-xs leading-[16px] antialiased">
	<div class="flex w-col shrink-0 flex-col gap-4 border-r border-line p-6">
		<div
			class="grow basis-0 overflow-clip bg-placeholder bg-cover bg-center"
			style="background-image: url(/images/adam-portrait.jpg)"
		></div>
		<div class="flex justify-between">
			<div class="text-md leading-[18px] font-medium text-ink">Adam Fisher</div>
			<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted uppercase font-mono">
				OWNER · CA LIC. #839308
			</div>
		</div>
	</div>

	<div class="flex grow basis-0 flex-col justify-between gap-14 px-12 pt-6 pb-8">
		<div class="flex items-center gap-2.5">
			<div class="size-2 shrink-0 bg-graphite"></div>
			<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
				COMPANY
			</div>
		</div>

		<div class="text-6xl leading-[50px] font-medium tracking-[-0.035em] text-ink">
			With Adam on every job, the experience stays organized, collaborative and straightforward.
		</div>

		<div class="flex flex-col border-t border-graphite">
			{#each [[values[0], values[1]], [values[2], values[3]]] as row, i (i)}
				<div class="flex" class:border-b={i === 0} class:border-line={i === 0}>
					{#each row as value, j (value.n)}
						<div
							class="flex grow basis-0 flex-col gap-2.5 pt-5 pb-6"
							class:border-r={j === 0}
							class:border-line={j === 0}
							class:pr-6={j === 0}
							class:pl-6={j === 1}
						>
							<div class="text-xs leading-[16px] font-medium tracking-[0.08em] text-muted font-mono">
								{value.n}
							</div>
							<div class="pt-4 text-xl leading-6 font-medium tracking-tight text-ink">
								{value.title}
							</div>
							<div class="text-md leading-[22px] font-regular text-body">
								{value.body}
							</div>
						</div>
					{/each}
				</div>
			{/each}
		</div>

		<div class="flex gap-3">
			<a href="/company" class="flex h-12 border border-graphite">
				<span class="flex items-center px-5 text-sm leading-[18px] font-medium tracking-tightest text-ink">
					COMPANY
				</span>
				<span class="flex w-12 shrink-0 items-center justify-center border-l border-dashed border-line">
					<svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
						<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
					</svg>
				</span>
			</a>
		</div>
	</div>
</section>
