<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Drawer from '$lib/components/ui/drawer';

	let { trigger }: { trigger: Snippet<[Record<string, unknown>]> } = $props();

	const rows = [
		{ label: 'PHONE', value: '(831) 566-8014', href: 'tel:+18315668014' },
		{ label: 'EMAIL', value: 'adam@adamfisherconstruction.com', href: 'mailto:adam@adamfisherconstruction.com' },
		{ label: 'OFFICE', value: 'Aptos, California', href: undefined },
		{ label: 'HOURS', value: 'Mon–Fri · 7am–4pm', href: undefined }
	];
</script>

<Drawer.Root direction="right">
	<Drawer.Trigger>
		{#snippet child({ props }: { props: Record<string, unknown> })}
			{@render trigger(props)}
		{/snippet}
	</Drawer.Trigger>
	<Drawer.Content class="w-drawer max-w-full text-xs leading-[16px] antialiased">
		<div class="flex items-center justify-between border-b border-line px-8 py-7">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					CONTACT
				</div>
			</div>
			<Drawer.Close
				class="flex size-10 shrink-0 items-center justify-center border border-line hover:bg-surface-hover"
				aria-label="Close"
			>
				<svg width="14" height="14" viewBox="0 0 14 14" class="shrink-0">
					<path d="M1 1l12 12M13 1L1 13" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
				</svg>
			</Drawer.Close>
		</div>

		<div class="flex flex-col gap-9 px-8 pt-9 pb-8">
			<div class="flex flex-col gap-3">
				<Drawer.Title class="text-4xl leading-[40px] font-semibold tracking-tighter text-ink">
					Let's talk about your project
				</Drawer.Title>
				<Drawer.Description class="text-base leading-[22px] text-body">
					Reach out directly, or visit our <a href="/contact" class="text-signal underline">contact page</a> for the full project form.
				</Drawer.Description>
			</div>

			<div class="flex flex-col border-t border-graphite">
				{#each rows as row (row.label)}
					<div class="flex items-center justify-between border-b border-line py-5">
						<div class="text-2xs leading-[14px] font-medium tracking-[0.15em] text-muted font-mono">
							{row.label}
						</div>
						{#if row.href}
							<a href={row.href} class="text-md leading-[18px] font-medium text-ink hover:text-signal">
								{row.value}
							</a>
						{:else}
							<div class="text-md leading-[18px] font-medium text-ink">
								{row.value}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</Drawer.Content>
</Drawer.Root>
