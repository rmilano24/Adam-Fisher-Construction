<script lang="ts">
	import * as Dialog from '$lib/components/ui/dialog';

	let {
		open = $bindable(false),
		images,
		name,
		room,
		startIndex = 0
	}: {
		open?: boolean;
		images: string[];
		name: string;
		room: string;
		startIndex?: number;
	} = $props();

	let index = $state(0);

	$effect(() => {
		if (open) index = startIndex;
	});

	const current = $derived(images[index]);
	const hasMultiple = $derived(images.length > 1);

	function prev() {
		index = (index - 1 + images.length) % images.length;
	}

	function next() {
		index = (index + 1) % images.length;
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
		class="m-0 inset-0 top-0 left-0 flex h-screen w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-graphite p-0 outline-none data-closed:zoom-out-100 data-open:zoom-in-100"
	>
		<Dialog.Title class="sr-only">{name} — {room}</Dialog.Title>

		<div class="flex h-16 shrink-0 border-b border-[#EFEFE424] text-xs leading-[16px] antialiased">
			<div class="flex grow basis-0 items-center gap-3.5 px-6">
				<div class="size-2 shrink-0 bg-ground"></div>
				<div class="text-lg leading-[22px] font-medium tracking-tight text-ground">{name}</div>
				<div class="text-2xs leading-[14px] font-medium tracking-wider text-subtle font-mono">
					{room}
				</div>
			</div>
			<Dialog.Close
				class="flex shrink-0 items-center gap-3.5 border-l border-[#EFEFE424] px-6 hover:bg-white/5"
			>
				<span class="text-2xs leading-[14px] font-medium tracking-wider text-ground font-mono">
					CLOSE
				</span>
				<svg width="14" height="14" viewBox="0 0 14 14" class="shrink-0">
					<path d="M1 1l12 12M13 1L1 13" fill="none" stroke="#EFEFE4" stroke-width="1.4" />
				</svg>
			</Dialog.Close>
		</div>

		<div class="flex min-h-0 grow items-center justify-between py-8">
			<div class="flex h-full w-[120px] shrink-0 items-center justify-center">
				{#if hasMultiple}
					<button
						type="button"
						onclick={prev}
						aria-label="Previous photo"
						class="flex size-14 shrink-0 items-center justify-center border border-[#EFEFE43D] hover:bg-white/5"
					>
						<svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0">
							<path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" />
						</svg>
					</button>
				{/if}
			</div>

			<div
				class="relative aspect-[3/2] w-full max-h-full max-w-[1050px] min-h-0 min-w-0 bg-[#2A2A28] bg-cover bg-center"
				style={current ? `background-image: url('${current}')` : undefined}
			>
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
			</div>

			<div class="flex h-full w-[120px] shrink-0 items-center justify-center">
				{#if hasMultiple}
					<button
						type="button"
						onclick={next}
						aria-label="Next photo"
						class="flex size-14 shrink-0 items-center justify-center border border-[#EFEFE43D] hover:bg-white/5"
					>
						<svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#EFEFE4" stroke-width="1.6" />
						</svg>
					</button>
				{/if}
			</div>
		</div>

		<div class="flex h-[72px] shrink-0 border-t border-[#EFEFE424] text-xs leading-[16px] antialiased">
			<div class="flex w-60 shrink-0 items-center gap-2.5 border-r border-[#EFEFE424] px-6">
				<div class="size-[7px] shrink-0 bg-signal"></div>
				<div class="text-sm leading-[18px] font-medium tracking-wide text-ground font-mono">
					{String(index + 1).padStart(2, '0')}
					<span class="text-muted">/ {String(images.length).padStart(2, '0')}</span>
				</div>
			</div>

			{#if hasMultiple}
				<div class="flex grow basis-0 items-center justify-center gap-2">
					{#each images as img, i (i)}
						<button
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
				<div class="grow"></div>
			{/if}

			<div class="flex w-60 shrink-0 items-center justify-end border-l border-[#EFEFE424] px-6">
				<div class="text-2xs leading-[14px] font-medium tracking-wider text-muted font-mono">
					{hasMultiple ? '← → TO BROWSE · ESC' : 'ESC TO CLOSE'}
				</div>
			</div>
		</div>
	</Dialog.Content>
</Dialog.Root>
