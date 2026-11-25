<script module lang="ts">
	export const projectTypes = [
		'New home',
		'Remodel',
		'Addition / ADU',
		'Deck / Outdoor',
		'Windows / Siding',
		'Other'
	] as const;

	export type ProjectType = (typeof projectTypes)[number];
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Drawer from '$lib/components/ui/drawer';
	import { smoothScroll } from '$lib/smoothScroll';
	import { attachmentTooLarge, submitContactForm, type ContactFormStatus } from '$lib/contactForm';

	let {
		trigger,
		initialProjectType
	}: { trigger: Snippet<[Record<string, unknown>]>; initialProjectType?: ProjectType } =
		$props();

	let name = $state('');
	let phone = $state('');
	let email = $state('');
	let city = $state('');
	let description = $state('');
	let projectType = $state<ProjectType | undefined>(initialProjectType);
	let file = $state<File | undefined>(undefined);
	let fileInput: HTMLInputElement;
	let open = $state(false);
	let botField = $state('');
	let status = $state<ContactFormStatus>('idle');
	let errorMessage = $state('');

	const vTicks =
		'bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-y bg-left';
	const hTicks =
		'bg-[repeating-linear-gradient(to_right,transparent_0,transparent_7.8px,var(--color-tick)_7.8px,var(--color-tick)_9px)] bg-[length:9px_9px] bg-repeat-x bg-bottom';

	// Lenis drives page scrolling itself, so it keeps scrolling the page behind
	// the overlay unless paused. The form body opts out of Lenis
	// (data-lenis-prevent) so it scrolls natively between the sticky header and
	// footer.
	$effect(() => {
		if (!open) return;
		const { style } = document.documentElement;
		const previous = { overflow: style.overflow, overscrollBehavior: style.overscrollBehavior };
		Object.assign(style, { overflow: 'hidden', overscrollBehavior: 'none' });
		smoothScroll.lenis?.stop();
		return () => {
			Object.assign(style, previous);
			smoothScroll.lenis?.start();
		};
	});

	function handleFileChange(e: Event) {
		file = (e.target as HTMLInputElement).files?.[0];
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (status === 'submitting') return;
		if (attachmentTooLarge(file)) {
			status = 'error';
			errorMessage = 'That file is over 8 MB. Please attach a smaller one, or email it to us.';
			return;
		}
		status = 'submitting';
		const ok = await submitContactForm({
			name,
			phone,
			email,
			location: city,
			projectType,
			message: description,
			attachment: file,
			source: 'drawer',
			botField
		});
		if (ok) {
			status = 'success';
			name = phone = email = city = description = '';
			projectType = initialProjectType;
			file = undefined;
			if (fileInput) fileInput.value = '';
		} else {
			status = 'error';
			errorMessage = 'Something went wrong sending your message. Please try again, or call us.';
		}
	}

	// Let a reopened drawer start fresh after a successful send.
	$effect(() => {
		if (!open && status === 'success') status = 'idle';
	});
</script>

{#snippet corner()}
	<svg width="12" height="12" viewBox="0 0 12 12" class="shrink-0">
		<path d="M6 0v12M0 6h12" fill="none" stroke="var(--color-subtle)" stroke-width="1.5" />
	</svg>
{/snippet}

<Drawer.Root direction="right" bind:open>
	<Drawer.Trigger>
		{#snippet child({ props }: { props: Record<string, unknown> })}
			{@render trigger(props)}
		{/snippet}
	</Drawer.Trigger>
	<Drawer.Content class="w-[720px] max-w-full overflow-hidden">
		<form class="flex h-full text-xs leading-[16px] antialiased" onsubmit={handleSubmit}>
			<div class="flex w-6 shrink-0 flex-col border-r border-line">
				<div class="flex h-16 shrink-0 items-center justify-center border-b border-line">
					{@render corner()}
				</div>
				<div class="grow {vTicks}"></div>
				<div class="flex h-6 shrink-0 items-center justify-center border-t border-line">
					{@render corner()}
				</div>
			</div>

			<div class="flex min-w-0 grow flex-col">
				<div class="flex h-16 shrink-0 border-b border-line">
					<Drawer.Title
						class="flex grow basis-0 items-center px-8 text-4xl leading-[32px] font-semibold tracking-[-0.035em] text-ink"
					>
						Let's talk
					</Drawer.Title>
					<Drawer.Close
						type="button"
						class="flex w-16 shrink-0 items-center justify-center border-l border-line hover:bg-surface-hover"
						aria-label="Close"
					>
						<svg width="18" height="18" viewBox="0 0 16 16" class="shrink-0">
							<path d="M1 1l14 14M15 1L1 15" fill="none" stroke="#1C1C1C" stroke-width="1.4" />
						</svg>
					</Drawer.Close>
				</div>

				<div
					data-lenis-prevent
					class="flex min-h-0 grow flex-col gap-6 overflow-y-auto overscroll-contain px-8 pt-8 pb-8"
				>
					<div class="flex h-19 shrink-0 flex-col justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
						<div class="flex gap-5">
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								01
							</div>
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								NAME
							</div>
						</div>
						<div class="pl-[38px]">
							<input
								type="text"
								required
								bind:value={name}
								placeholder="Jordan Reyes"
								class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
							/>
						</div>
					</div>

					<div class="flex shrink-0 gap-6">
						<div class="flex h-19 grow basis-0 flex-col justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
							<div class="flex gap-5">
								<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
									02
								</div>
								<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
									PHONE
								</div>
							</div>
							<div class="pl-[38px]">
								<input
									type="tel"
									bind:value={phone}
									placeholder="(831) 000-0000"
									class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
								/>
							</div>
						</div>
						<div class="flex h-19 grow basis-0 flex-col justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
							<div class="flex gap-5">
								<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
									03
								</div>
								<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
									EMAIL
								</div>
							</div>
							<div class="pl-[38px]">
								<input
									type="email"
									required
									bind:value={email}
									placeholder="you@email.com"
									class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
								/>
							</div>
						</div>
					</div>

					<div class="flex h-19 shrink-0 flex-col justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
						<div class="flex gap-5">
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								04
							</div>
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								PROJECT CITY OR NEIGHBORHOOD
							</div>
						</div>
						<div class="pl-[38px]">
							<input
								type="text"
								bind:value={city}
								placeholder="Aptos, Soquel, Capitola…"
								class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
							/>
						</div>
					</div>

					<div class="flex h-40 shrink-0 flex-col gap-4 border-b border-line py-3 transition-colors focus-within:border-graphite group">
						<div class="flex gap-5">
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								05
							</div>
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								BRIEF PROJECT DESCRIPTION
							</div>
						</div>
						<div class="grow pl-[38px]">
							<textarea
								bind:value={description}
								placeholder="Tell us about the space, the goals and the timing…"
								class="h-full w-full resize-none text-base leading-[24px] font-regular text-ink outline-none placeholder:text-subtle"
							></textarea>
						</div>
					</div>

					<div class="flex shrink-0 flex-col gap-4 pt-1">
						<div class="flex gap-5">
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								06
							</div>
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								PROJECT TYPE
							</div>
						</div>
						<div class="flex flex-wrap gap-2 pl-[38px]">
							{#each projectTypes as type (type)}
								<button
									type="button"
									onclick={() => (projectType = projectType === type ? undefined : type)}
									class="border px-3 py-2 text-sm leading-[18px] font-regular"
									class:border-graphite={projectType === type}
									class:bg-graphite={projectType === type}
									class:text-surface={projectType === type}
									class:border-line={projectType !== type}
									class:text-ink={projectType !== type}
								>
									{type}
								</button>
							{/each}
						</div>
					</div>

					<label
						class="flex h-16 shrink-0 cursor-pointer items-center gap-3 border border-dashed border-subtle bg-surface-raised px-4"
					>
						<svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0">
							<path d="M8 11V2M4 6l4-4 4 4M2 14h12" fill="none" stroke="#1C1C1C" stroke-width="1.4" />
						</svg>
						<span class="text-sm leading-[18px] font-medium text-ink">
							{file ? file.name : 'Attach plans or photos'}
						</span>
						<span class="text-3xs leading-[12px] font-medium tracking-wider text-muted font-mono">
							PDF · JPG · DWG — 8 MB
						</span>
						<input
							bind:this={fileInput}
							type="file"
							accept=".pdf,.jpg,.jpeg,.png,.dwg"
							onchange={handleFileChange}
							class="hidden"
						/>
					</label>

					<!-- Honeypot: hidden from people, filled in by bots. -->
					<p hidden>
						<label>Don't fill this out: <input name="bot-field" bind:value={botField} tabindex="-1" autocomplete="off" /></label>
					</p>

					<button
						type="submit"
						disabled={status === 'submitting'}
						class="group flex h-14 shrink-0 bg-signal disabled:cursor-wait disabled:opacity-70"
					>
						<span class="flex grow basis-0 items-center px-5 text-md leading-[18px] font-medium tracking-wide text-on-signal">
							{status === 'submitting' ? 'SENDING…' : 'SEND PROJECT DETAILS'}
						</span>
						<span
							class="flex w-15 shrink-0 items-center justify-center border-l border-dashed border-on-signal/dashed"
						>
							<svg width="20" height="14" viewBox="0 0 20 14" class="shrink-0 transition-transform group-hover:translate-x-1">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
							</svg>
						</span>
					</button>

					<div aria-live="polite" class="shrink-0">
						{#if status === 'success'}
							<p class="flex items-center gap-2.5 text-sm leading-[18px] font-medium text-ink">
								<span class="size-2 shrink-0 bg-signal"></span>
								Thanks — your project details are in. We'll be in touch soon.
							</p>
						{:else if status === 'error'}
							<p class="text-sm leading-[18px] font-medium text-signal">{errorMessage}</p>
						{/if}
					</div>
				</div>

				<div class="flex shrink-0 border-t border-graphite">
					<div class="flex grow basis-0 flex-col gap-[5px] py-3 pr-4 pl-8">
						<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
							PHONE
						</div>
						<a href="tel:+18315668014" class="text-sm leading-[18px] font-regular text-ink hover:text-signal">
							(831) 566-8014
						</a>
					</div>
					<div
						class="flex grow-[1.6] basis-0 flex-col gap-[5px] border-l border-line px-4 py-3"
					>
						<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
							EMAIL
						</div>
						<a
							href="mailto:adam@adamfisherconstruction.com"
							class="text-sm leading-[18px] font-regular text-ink hover:text-signal"
						>
							adam@adamfisherconstruction.com
						</a>
					</div>
					<div class="flex grow-[0.8] basis-0 flex-col gap-[5px] border-l border-line px-4 py-3">
						<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
							OFFICE
						</div>
						<div class="text-sm leading-[18px] font-regular text-ink">Aptos, CA</div>
					</div>
				</div>

				<div class="h-6 shrink-0 border-t border-line {hTicks}"></div>
			</div>
		</form>
	</Drawer.Content>
</Drawer.Root>
