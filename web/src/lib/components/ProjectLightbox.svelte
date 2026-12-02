<script lang="ts">
	import * as Dialog from '$lib/components/ui/dialog';

	let {
		open = $bindable(false),
		images,
		thumbs,
		ratios,
		name,
		room,
		index = $bindable(0)
	}: {
		open?: boolean;
		images: string[];
		/** Smaller versions of `images` for the thumbnail strip (falls back to `images`). */
		thumbs?: string[];
		/** Width ÷ height of each photo, so the frame takes the photo's own shape
		 *  (portraits aren't cropped to landscape). Falls back to 3:2. */
		ratios?: (number | undefined)[];
		name: string;
		room: string;
		/** The photo showing. Set it before opening; bind it to follow browsing. */
		index?: number;
	} = $props();

	// Keep the active thumbnail in view when the strip overflows (long galleries,
	// e.g. every photo on the Projects page).
	let thumbEls: HTMLElement[] = $state([]);
	$effect(() => {
		thumbEls[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
	});

	const current = $derived(images[index]);
	const ratio = $derived(ratios?.[index] || 1.5);

	// Warm the photos either side of the current one, so arrowing or swiping
	// to them shows the photo immediately instead of an empty frame.
	$effect(() => {
		if (!open || images.length < 2) return;
		for (const i of [index + 1, index - 1]) {
			const url = images[(i + images.length) % images.length];
			if (url) new Image().src = url;
		}
	});
	const hasMultiple = $derived(images.length > 1);

	function prev() {
		index = (index - 1 + images.length) % images.length;
	}

	function next() {
		index = (index + 1) % images.length;
	}

	// Swipe on the photo (touch): a mostly-horizontal drag of 40px+ browses.
	let touchStart: { x: number; y: number } | null = null;
	function onTouchStart(e: TouchEvent) {
		const t = e.touches[0];
		touchStart = t ? { x: t.clientX, y: t.clientY } : null;
	}
	function onTouchEnd(e: TouchEvent) {
		const t = e.changedTouches[0];
		if (!touchStart || !t || !hasMultiple) return;
		const dx = t.clientX - touchStart.x;
		const dy = t.clientY - touchStart.y;
		touchStart = null;
		if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
		if (dx < 0) next();
		else prev();
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!hasMultiple) return;
		if (e.key === 'ArrowLeft') prev();
		if (e.key === 'ArrowRight') next();
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Content
		showCloseButton={false}
		onkeydown={handleKeydown}
		class="m-0 inset-0 top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-graphite p-0 outline-none data-closed:zoom-out-100 data-open:zoom-in-100"
	>
		<Dialog.Title class="sr-only">{name} — {room}</Dialog.Title>

		<!-- Below 640px this follows "Projects — Lightbox · Mobile" in Paper: a 60px
		     top bar with an icon-only close, a full-width photo with a swipe hint,
		     and a 64px bottom bar holding the counter and prev/next. -->
		<div class="flex h-16 shrink-0 border-b border-[#EFEFE424] text-xs leading-[16px] antialiased max-[640px]:h-nav-mobile">
			<div class="flex min-w-0 grow basis-0 items-center gap-3.5 px-6 max-[640px]:gap-2.5 max-[640px]:px-3">
				<div class="size-2 shrink-0 bg-ground max-[640px]:size-[7px]"></div>
				<div class="min-w-0 truncate text-lg leading-[22px] font-medium tracking-tight text-ground max-[640px]:text-base max-[640px]:leading-20">{name}</div>
				<div class="shrink-0 text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono max-[640px]:hidden">
					{room}
				</div>
			</div>
			<Dialog.Close
				class="fx-roll flex shrink-0 cursor-pointer items-center gap-3.5 border-l border-[#EFEFE424] px-6 transition-colors duration-300 ease-in-out hover:bg-white/5 motion-reduce:transition-none max-[640px]:w-nav-mobile max-[640px]:justify-center max-[640px]:px-0"
				aria-label="Close"
			>
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-ground font-mono max-[640px]:hidden">
					<span class="btn-fx-text"><span data-text="CLOSE">CLOSE</span></span>
				</span>
				<svg width="14" height="14" viewBox="0 0 14 14" class="shrink-0 max-[640px]:size-4">
					<path d="M1 1l12 12M13 1L1 13" fill="none" stroke="#EFEFE4" stroke-width="1.4" />
				</svg>
			</Dialog.Close>
		</div>

		<div class="flex min-h-0 grow items-center justify-between py-8 max-[640px]:flex-col max-[640px]:justify-center max-[640px]:gap-4 max-[640px]:py-0">
			<div class="flex h-full w-[120px] shrink-0 items-center justify-center max-[640px]:hidden">
				{#if hasMultiple}
					<button
						type="button"
						onclick={prev}
						aria-label="Previous photo"
						class="btn-fx flex size-14 shrink-0 cursor-pointer border border-[#EFEFE43D]"
					>
						<span class="btn-fx-arrow btn-fx-arrow--light btn-fx-arrow--reverse size-full">
							<span class="btn-fx-arrow-cur"><svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" /></svg></span>
							<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" /></svg></span>
						</span>
					</button>
				{/if}
			</div>

			<!-- Stage: the space between the arrows. It's a size container so the frame
			     can be "as big as fits" in both directions: width is the smaller of the
			     stage's width and its height × the photo's ratio (capped at 1050px), and
			     the frame takes the photo's own shape -- portraits stand tall instead of
			     being cropped to landscape. -->
			<div class="flex min-h-0 min-w-0 grow items-center justify-center self-stretch [container-type:size] max-[640px]:w-full">
				<!-- On phones the swipe hint hangs just below the frame, so the frame
				     leaves room for it (--hint) and shifts up by half to keep the pair centred. -->
				<div
					class="relative bg-[#2A2A28] max-[640px]:-translate-y-5 max-[640px]:touch-pan-y max-[640px]:[--hint:40px]"
					style="aspect-ratio: {ratio}; width: min(100cqw, (100cqh - var(--hint, 0px)) * {ratio}, 1050px)"
					role="img"
					aria-label="{name} — {room}, photo {index + 1} of {images.length}"
					ontouchstart={onTouchStart}
					ontouchend={onTouchEnd}
				>
					{#if current}
						<!-- contain, not cover: if a Sanity crop changes the shape slightly,
						     the photo still never gets cut off. -->
						<img src={current} alt="" class="absolute inset-0 size-full object-contain" />
					{/if}
					{#if hasMultiple}
						<div class="absolute top-full left-1/2 mt-4 hidden -translate-x-1/2 text-3xs leading-[12px] font-medium tracking-[0.16em] whitespace-nowrap text-muted font-mono max-[640px]:block">
							SWIPE TO BROWSE
						</div>
					{/if}
					<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -top-5 -left-5 shrink-0 max-[640px]:hidden">
						<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
					</svg>
					<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -top-5 -right-5 shrink-0 max-[640px]:hidden">
						<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
					</svg>
					<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -bottom-5 -left-5 shrink-0 max-[640px]:hidden">
						<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
					</svg>
					<svg width="13" height="13" viewBox="0 0 13 13" class="absolute -right-5 -bottom-5 shrink-0 max-[640px]:hidden">
						<path d="M6.5 0v13M0 6.5h13" fill="none" stroke="#A3A39D" stroke-width="1.2" />
					</svg>
				</div>
			</div>


			<div class="flex h-full w-[120px] shrink-0 items-center justify-center max-[640px]:hidden">
				{#if hasMultiple}
					<button
						type="button"
						onclick={next}
						aria-label="Next photo"
						class="btn-fx flex size-14 shrink-0 cursor-pointer border border-[#EFEFE43D]"
					>
						<span class="btn-fx-arrow btn-fx-arrow--light size-full">
							<span class="btn-fx-arrow-cur"><svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" /></svg></span>
							<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" /></svg></span>
						</span>
					</button>
				{/if}
			</div>
		</div>

		<div class="flex h-[72px] shrink-0 border-t border-[#EFEFE424] text-xs leading-[16px] antialiased max-[640px]:h-16">
			<div class="flex w-60 shrink-0 items-center gap-2.5 px-6 max-[640px]:w-auto max-[640px]:grow max-[640px]:px-3">
				<div class="size-[7px] shrink-0 bg-signal"></div>
				<div class="text-sm leading-[18px] font-medium tracking-wide text-ground font-mono">
					{String(index + 1).padStart(2, '0')}
					<span class="text-muted">/ {String(images.length).padStart(2, '0')}</span>
				</div>
			</div>

			{#if hasMultiple}
				<div class="flex min-w-0 grow basis-0 items-center justify-center-safe gap-2 overflow-x-auto [scrollbar-width:none] max-[640px]:hidden">
					{#each thumbs ?? images as img, i (i)}
						<button
							bind:this={thumbEls[i]}
							type="button"
							onclick={() => (index = i)}
							aria-label="View photo {i + 1}"
							class="h-10 w-[52px] shrink-0 border bg-cover bg-center"
							class:opacity-50={i !== index}
							class:border-transparent={i !== index}
							class:border-ground={i === index}
							style="background-image: url('{img}')"
						></button>
					{/each}
				</div>
			{:else}
				<div class="grow max-[640px]:hidden"></div>
			{/if}

			<div class="flex w-60 shrink-0 items-center justify-end px-6 max-[640px]:hidden">
				<div class="flex items-center gap-2.5 text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
					{#if hasMultiple}
						<span class="sr-only">Arrow keys</span><span class="flex items-center gap-1.5" aria-hidden="true"><svg width="15" height="10" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="currentColor" stroke-width="1.8" /></svg><svg width="15" height="10" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" /></svg></span>
						TO BROWSE · ESC
					{:else}
						ESC TO CLOSE
					{/if}
				</div>
			</div>

			{#if hasMultiple}
				<button
					type="button"
					onclick={prev}
					aria-label="Previous photo"
					class="hidden w-16 shrink-0 cursor-pointer items-center justify-center border-l border-[#EFEFE424] active:bg-white/5 max-[640px]:flex"
				>
					<svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true"><path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" /></svg>
				</button>
				<button
					type="button"
					onclick={next}
					aria-label="Next photo"
					class="hidden w-16 shrink-0 cursor-pointer items-center justify-center border-l border-[#EFEFE424] active:bg-white/5 max-[640px]:flex"
				>
					<svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0" aria-hidden="true"><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" /></svg>
				</button>
			{/if}
		</div>
	</Dialog.Content>
</Dialog.Root>
