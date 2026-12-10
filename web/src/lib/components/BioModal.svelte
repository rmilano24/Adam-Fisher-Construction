<script lang="ts">
	import * as Dialog from '$lib/components/ui/dialog';
	import { urlFor } from '$lib/sanity/image';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import type { CompanyLeader } from '$lib/sanity/queries';

	let {
		open = $bindable(false),
		leaders,
		startIndex = 0
	}: {
		open?: boolean;
		leaders: CompanyLeader[];
		startIndex?: number;
	} = $props();

	let index = $state(0);

	$effect(() => {
		if (open) index = startIndex;
	});

	const current = $derived(leaders[index]);
	const hasMultiple = $derived(leaders.length > 1);
	const nextLeader = $derived(leaders[(index + 1) % leaders.length]);

	// The bio popup prefers the leader's casual "Bio photo", falling back to the headshot.
	const modalPhoto = $derived(current?.bioPhoto?.asset ? current.bioPhoto : current?.photo);
	const photoUrl = $derived(
		modalPhoto?.asset ? urlFor(modalPhoto).width(900).quality(85).auto('format').url() : undefined
	);

	const details = $derived(
		current
			? [
					...(current.basedIn ? [{ label: 'BASED IN', value: current.basedIn }] : []),
					...(current.yearsInTrades ? [{ label: 'IN THE TRADES', value: current.yearsInTrades }] : []),
					{ label: 'ROLE', value: current.role },
					...(current.builds ? [{ label: 'BUILDS', value: current.builds }] : [])
				]
			: []
	);

	function prev() {
		index = (index - 1 + leaders.length) % leaders.length;
	}

	function next() {
		index = (index + 1) % leaders.length;
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!hasMultiple) return;
		if (e.key === 'ArrowLeft') prev();
		if (e.key === 'ArrowRight') next();
	}
</script>

{#snippet arrowIcon(direction: 'prev' | 'next')}
	<svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0">
		{#if direction === 'prev'}
			<path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" />
		{:else}
			<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" />
		{/if}
	</svg>
{/snippet}

{#snippet corners()}
	<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -top-5 -left-5 shrink-0">
		<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
	</svg>
	<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -top-5 -right-5 shrink-0">
		<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
	</svg>
	<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -bottom-5 -left-5 shrink-0">
		<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
	</svg>
	<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -right-5 -bottom-5 shrink-0">
		<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
	</svg>
{/snippet}

{#if current}
	<Dialog.Root bind:open>
		<Dialog.Content
			showCloseButton={false}
			onkeydown={handleKeydown}
			class="m-0 inset-0 top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-graphite p-0 outline-none data-closed:zoom-out-100 data-open:zoom-in-100"
		>
			<Dialog.Title class="sr-only">{current.name} — {current.role}</Dialog.Title>

			<!-- Top bar: desktop leaves the left side empty (name lives in the bio
			     panel instead); mobile shows the counter there since the bio panel
			     scrolls out of view. -->
			<div class="flex h-16 shrink-0 border-b border-[#EFEFE424] text-xs leading-[16px] antialiased max-[970px]:h-14">
				<div class="hidden grow basis-0 items-center gap-2.5 px-6 max-[970px]:flex">
					<span class="size-[7px] shrink-0 bg-signal"></span>
					<!-- The "01 / 03" counter only means something with more than one bio. -->
					{#if hasMultiple}
						<span class="text-sm leading-[18px] font-medium tracking-wide text-ground font-mono">
							{String(index + 1).padStart(2, '0')} / {String(leaders.length).padStart(2, '0')}
						</span>
					{/if}
					<span class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
						{hasMultiple ? '· ' : ''}LEADERSHIP
					</span>
				</div>
				<div class="grow basis-0 max-[970px]:hidden"></div>
				<Dialog.Close
					class="fx-roll flex shrink-0 cursor-pointer items-center gap-3.5 border-l border-[#EFEFE424] px-6 transition-colors duration-300 ease-in-out hover:bg-white/5 motion-reduce:transition-none"
				>
					<span class="text-2xs leading-[14px] font-medium tracking-wider text-ground font-mono max-[970px]:hidden">
						<span class="btn-fx-text"><span data-text="CLOSE">CLOSE</span></span>
					</span>
					<svg width="14" height="14" viewBox="0 0 14 14" class="shrink-0">
						<path d="M1 1l12 12M13 1L1 13" fill="none" stroke="#EFEFE4" stroke-width="1.4" />
					</svg>
				</Dialog.Close>
			</div>

			<!-- Desktop/tablet: fixed, centered stage with flanking prev/next zones. -->
			<div class="flex min-h-0 grow justify-between py-8 max-[970px]:hidden">
				<div class="flex h-full w-[120px] shrink-0 items-center justify-center">
					{#if hasMultiple}
						<button
							type="button"
							onclick={prev}
							aria-label="Previous person"
							class="btn-fx flex size-14 shrink-0 cursor-pointer border border-[#EFEFE43D]"
						>
							<span class="btn-fx-arrow btn-fx-arrow--light btn-fx-arrow--reverse size-full">
								<span class="btn-fx-arrow-cur">{@render arrowIcon('prev')}</span>
								<span class="btn-fx-arrow-next" aria-hidden="true">{@render arrowIcon('prev')}</span>
							</span>
						</button>
					{/if}
				</div>

				<div class="flex max-h-full max-w-[1200px] min-h-0 min-w-0 grow items-center justify-center gap-18 overflow-hidden px-6">
					<div
						class="relative h-[700px] max-h-full w-[540px] min-w-0 shrink bg-[#2A2A28] bg-cover bg-[50%_30%]"
						style={photoUrl ? `background-image: url('${photoUrl}')` : undefined}
					>
						{@render corners()}
					</div>

					<div class="flex h-[700px] max-h-full w-[588px] min-w-0 shrink flex-col justify-between gap-6 overflow-y-auto py-2">
						<div class="flex flex-col gap-7">
							<div class="flex items-center gap-2.5">
								<div class="size-2 shrink-0 bg-ground"></div>
								<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-ground font-mono">
									LEADERSHIP
								</div>
							</div>
							<div class="flex flex-col gap-3.5">
								<!-- Keyed so the reveal replays on prev/next, not just on open. -->
								{#key current._key}
									<div use:highlightMarkerReveal={{ active: true }} class="text-6xl leading-[60px] font-semibold tracking-[-0.045em] text-ground">
										{current.name}
									</div>
								{/key}
								<div class="w-max text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
									{current.role.toUpperCase()}
								</div>
							</div>
							<div class="flex flex-col gap-4">
								<div class="text-lg leading-7 font-medium tracking-tight text-ground">
									{current.bio}
								</div>
								{#if current.bioSecondary}
									<div class="text-base leading-26 font-regular text-[#C8C8BE]">
										{current.bioSecondary}
									</div>
								{/if}
							</div>
						</div>

						{#if details.length > 0}
							<div class="flex flex-col border-t border-[#EFEFE424]">
								{#each details as detail (detail.label)}
									<div class="flex gap-4 border-b border-[#EFEFE424] py-3">
										<div class="w-[120px] shrink-0 text-3xs leading-14 font-medium tracking-[0.16em] text-[#6B6B66] font-mono">
											{detail.label}
										</div>
										<div class="grow basis-0 text-sm leading-18 font-medium text-ground">
											{detail.value}
										</div>
									</div>
								{/each}
							</div>
						{/if}
					</div>
				</div>

				<div class="flex h-full w-[120px] shrink-0 items-center justify-center">
					{#if hasMultiple}
						<button
							type="button"
							onclick={next}
							aria-label="Next person"
							class="btn-fx flex size-14 shrink-0 cursor-pointer border border-[#EFEFE43D]"
						>
							<span class="btn-fx-arrow btn-fx-arrow--light size-full">
								<span class="btn-fx-arrow-cur">{@render arrowIcon('next')}</span>
								<span class="btn-fx-arrow-next" aria-hidden="true">{@render arrowIcon('next')}</span>
							</span>
						</button>
					{/if}
				</div>
			</div>

			<!-- Mobile: stacked, scrollable (bio content can run taller than the
			     viewport), nav moves into the bottom bar instead of flanking zones. -->
			<div class="hidden min-h-0 grow flex-col overflow-y-auto max-[970px]:flex">
				<div
					class="h-[420px] shrink-0 bg-[#2A2A28] bg-cover bg-[50%_25%]"
					style={photoUrl ? `background-image: url('${photoUrl}')` : undefined}
				></div>

				<div class="flex flex-col gap-6 px-5 py-6">
					<div class="flex flex-col gap-2">
						{#key current._key}
							<div use:highlightMarkerReveal={{ active: true }} class="text-4xl leading-9 font-semibold tracking-[-0.035em] text-ground">
								{current.name}
							</div>
						{/key}
						<div class="w-max text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
							{current.role.toUpperCase()}
						</div>
					</div>
					<div class="flex flex-col gap-4">
						<div class="text-base leading-6 font-medium tracking-tight text-ground">
							{current.bio}
						</div>
						{#if current.bioSecondary}
							<div class="text-sm leading-5 font-regular text-[#C8C8BE]">
								{current.bioSecondary}
							</div>
						{/if}
					</div>
					{#if details.length > 0}
						<div class="flex flex-col border-t border-[#EFEFE424]">
							{#each details as detail (detail.label)}
								<div class="flex gap-4 border-b border-[#EFEFE424] py-3">
									<div class="w-[120px] shrink-0 text-3xs leading-14 font-medium tracking-[0.16em] text-[#6B6B66] font-mono">
										{detail.label}
									</div>
									<div class="grow basis-0 text-sm leading-18 font-medium text-ground">
										{detail.value}
									</div>
								</div>
							{/each}
						</div>
					{/if}
				</div>
			</div>

			<!-- Bottom bar: desktop shows a counter + the keyboard hint; mobile
			     swaps in prev/next controls with a preview of who's next. -->
			<div class="flex h-[72px] shrink-0 border-t border-[#EFEFE424] text-xs leading-[16px] antialiased max-[970px]:hidden">
				<div class="flex w-60 shrink-0 items-center gap-2.5 px-6">
					<div class="size-[7px] shrink-0 bg-signal"></div>
					{#if hasMultiple}
						<div class="text-sm leading-[18px] font-medium tracking-wide text-ground font-mono">
							{String(index + 1).padStart(2, '0')}
							<span class="text-muted">/ {String(leaders.length).padStart(2, '0')}</span>
						</div>
					{:else}
						<div class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">LEADERSHIP</div>
					{/if}
				</div>
				<div class="grow basis-0"></div>
				<div class="flex w-60 shrink-0 items-center justify-end px-6">
					<div class="flex items-center gap-2.5 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
						{#if hasMultiple}
							<span class="sr-only">Arrow keys</span><span class="flex items-center gap-1.5" aria-hidden="true"><svg width="15" height="10" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="currentColor" stroke-width="1.8" /></svg><svg width="15" height="10" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" /></svg></span>
							TO BROWSE · ESC
						{:else}
							ESC TO CLOSE
						{/if}
					</div>
				</div>
			</div>

			<div class="hidden h-16 shrink-0 border-t border-[#EFEFE424] text-xs leading-[16px] antialiased max-[970px]:flex">
				{#if hasMultiple}
					<button
						type="button"
						onclick={prev}
						aria-label="Previous person"
						class="flex w-16 shrink-0 items-center justify-center border-r border-[#EFEFE424] hover:bg-white/5"
					>
						{@render arrowIcon('prev')}
					</button>
					<button
						type="button"
						onclick={next}
						class="flex grow basis-0 flex-col items-center justify-center gap-0.5 hover:bg-white/5"
					>
						<span class="text-3xs leading-[14px] font-medium tracking-wider text-subtle font-mono">NEXT</span>
						<span class="text-sm leading-[18px] font-medium text-ground">{nextLeader.name}</span>
					</button>
					<button
						type="button"
						onclick={next}
						aria-label="Next person"
						class="flex w-16 shrink-0 items-center justify-center border-l border-[#EFEFE424] hover:bg-white/5"
					>
						{@render arrowIcon('next')}
					</button>
				{:else}
					<div class="flex grow basis-0 items-center justify-center text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
						ESC TO CLOSE
					</div>
				{/if}
			</div>
		</Dialog.Content>
	</Dialog.Root>
{/if}
