<script lang="ts">
	import ServiceIcon from '$lib/components/expertise/ServiceIcon.svelte';
	import type { ExpertiseTeaserSection } from '$lib/sanity/queries';

	let { section }: { section: ExpertiseTeaserSection } = $props();

	type Variant = 'before-a' | 'before-b' | 'expanded' | 'after-first' | 'after-rest';

	const services = $derived(section.services ?? []);
	const expandedIndex = $derived(services.findIndex((s) => s.expanded));

	const items = $derived(
		services.map((service, i) => {
			if (service.expanded) return { service, variant: 'expanded' as Variant };
			if (expandedIndex === -1 || i < expandedIndex) {
				return { service, variant: (i % 2 === 0 ? 'before-a' : 'before-b') as Variant };
			}
			const afterIndex = i - expandedIndex - 1;
			return { service, variant: (afterIndex === 0 ? 'after-first' : 'after-rest') as Variant };
		})
	);
</script>

<section class="flex flex-col border-b border-line text-xs leading-[16px] antialiased">
	<div class="flex items-end justify-between px-6 py-8 max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
		<div class="flex flex-col gap-5">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					{section.eyebrow}
				</div>
			</div>
			<div class="text-7xl leading-[64px] font-semibold tracking-tightest text-ink">{section.headline}</div>
		</div>
		<div class="w-[440px] shrink-0 text-lg leading-[27px] font-regular text-ink max-[960px]:w-full">
			{section.description}
		</div>
	</div>

	<div class="flex flex-col">
		{#each items as { service, variant } (service._key)}
			{#if variant === 'before-a'}
				<div class="flex px-8">
					<div class="flex h-14 grow basis-0 items-center gap-6 bg-surface-stack-2 px-6">
						<div class="grow basis-0 text-lg leading-[22px] font-medium tracking-tight text-muted">
							{service.tabLabel}
						</div>
					</div>
				</div>
			{:else if variant === 'before-b'}
				<div class="flex px-4">
					<div class="flex h-14 grow basis-0 items-center gap-6 bg-surface-stack-1 px-6">
						<div class="grow basis-0 text-lg leading-[22px] font-medium tracking-tight text-muted">
							{service.tabLabel}
						</div>
					</div>
				</div>
			{:else if variant === 'expanded'}
				<div class="flex flex-col pt-5">
					<div class="flex flex-col border border-graphite bg-surface-raised">
						<div class="flex h-14 shrink-0 items-center gap-6 border-b border-line px-6">
							<div class="grow basis-0 text-lg leading-[22px] font-medium tracking-tight text-ink">
								{service.tabLabel}
							</div>
						</div>
						<div class="flex h-[600px] shrink-0">
							<div class="relative w-[760px] shrink-0 overflow-clip border-r border-line">
								<ServiceIcon serviceKey={service.serviceKey} class="block" />
								<svg viewBox="0 0 760 600" class="absolute top-0 left-0">
									<path d="M24 32H40M32 24V40M720 32H736M728 24V40M24 568H40M32 560V576M720 568H736M728 560V576" fill="none" stroke="#B3B3AF" />
								</svg>
							</div>
							<div class="flex grow basis-0 flex-col gap-10 px-8 pt-8 pb-7">
								<div class="flex flex-col gap-[18px]">
									<div class="text-6xl leading-[50px] font-semibold tracking-tightest text-ink">
										{service.tabLabel}
									</div>
									<div class="text-base leading-[26px] font-regular text-muted">
										{service.description}
									</div>
								</div>
								<div class="flex flex-col border-t border-graphite">
									{#each service.scopeItems ?? [] as item (item)}
										<div class="flex justify-between border-b border-line py-3">
											<div class="text-md leading-[18px] font-regular text-ink">{item}</div>
										</div>
									{/each}
								</div>
								{#if service.cta}
									<div class="flex items-end justify-between">
										<a href={service.cta.href} class="flex h-12 border border-graphite">
											<span class="flex items-center px-[18px] text-sm leading-[18px] font-medium tracking-tightest text-ink">
												{service.cta.label}
											</span>
											<span class="flex w-12 shrink-0 items-center justify-center border-l border-dashed border-line">
												<svg width="16" height="12" viewBox="0 0 20 14" class="shrink-0">
													<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
												</svg>
											</span>
										</a>
									</div>
								{/if}
							</div>
						</div>
					</div>
				</div>
			{:else if variant === 'after-first'}
				<div class="flex flex-col pt-5">
					<div class="flex h-14 shrink-0 items-center gap-6 border border-graphite bg-surface-raised px-6 shadow-[0_-12px_24px_rgba(28,28,28,0.08)]">
						<div class="grow basis-0 text-lg leading-[22px] font-medium tracking-tight text-ink">
							{service.tabLabel}
						</div>
					</div>
				</div>
			{:else}
				<div class="flex flex-col pt-5">
					<div class="flex h-14 shrink-0 items-center gap-6 border border-line px-6">
						<div class="grow basis-0 text-lg leading-[22px] font-medium tracking-tight text-ink">
							{service.tabLabel}
						</div>
					</div>
				</div>
			{/if}
		{/each}
	</div>
</section>
