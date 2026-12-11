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
	import { page } from '$app/state';
	import { siteInfo } from '$lib/contactInfo';
	import Photo from '$lib/components/Photo.svelte';

	// Contact details from Sanity → Site Settings (with fallbacks).
	const site = $derived(siteInfo(page.data.siteSeo));
	// Unique per instance (the drawer can appear several times on a page).
	const uid = $props.id();
	const contactPerson = $derived(page.data.siteSeo?.contactPerson);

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
	let fileInput = $state<HTMLInputElement>();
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

	// Whether the form body has more content below the visible area.
	let scrollEl = $state<HTMLElement>();
	let moreBelow = $state(false);

	function updateMoreBelow() {
		if (!scrollEl) return;
		moreBelow = scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight > 4;
	}

	// Re-check when the drawer or its content changes size (window resize,
	// success state swap, error message appearing).
	$effect(() => {
		const el = scrollEl;
		// Re-run when the body content swaps (form ↔ success, error shown).
		void status;
		if (!el) return;
		updateMoreBelow();
		const ro = new ResizeObserver(updateMoreBelow);
		ro.observe(el);
		for (const child of el.children) ro.observe(child);
		return () => ro.disconnect();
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

	// Let a reopened drawer start fresh after a successful send. Wait for the
	// close animation so the form doesn't flash back in as the drawer slides out.
	$effect(() => {
		if (open || status !== 'success') return;
		const t = setTimeout(() => (status = 'idle'), 600);
		return () => clearTimeout(t);
	});
</script>

{#snippet corner()}
	<svg viewBox="0 0 12 12" class="size-3 shrink-0 max-[515px]:size-2">
		<path d="M6 0v12M0 6h12" fill="none" stroke="var(--color-subtle)" stroke-width="1.5" />
	</svg>
{/snippet}

<!-- Vaul's own iOS scroll lock is switched off; the $effect above locks the page
     (overflow:hidden + Lenis paused) without moving it. Vaul's version:
     - noBodyStyles: it pins <body> with position:fixed, then on close unpins it
       and scrolls back -- the page visibly jumps to the top and back down.
     - disablePreventScroll={false} (the name reads backwards: false turns it
       off): it scrolls the window to 0 on open and on every scroll while open,
       then back on close. Opened from the footer, that yanked the page around
       behind the drawer and broke the close button on iPhone. -->
<Drawer.Root direction="right" bind:open noBodyStyles disablePreventScroll={false}>
	<Drawer.Trigger>
		{#snippet child({ props }: { props: Record<string, unknown> })}
			{@render trigger(props)}
		{/snippet}
	</Drawer.Trigger>
	<Drawer.Content class="w-[720px] max-w-full overflow-hidden">
		<form class="flex h-full text-xs leading-[16px] antialiased" onsubmit={handleSubmit}>
			<!-- Rail + rulers shrink below 515px to match the site frame (BlueprintFrame/BlueprintRuler). -->
			<div class="flex w-6 shrink-0 flex-col border-r border-line max-[515px]:w-[13px]">
				<div class="flex h-16 shrink-0 items-center justify-center border-b border-line">
					{@render corner()}
				</div>
				<div class="grow {vTicks}"></div>
				<div class="flex h-6 shrink-0 items-center justify-center border-t border-line max-[515px]:h-4">
					{@render corner()}
				</div>
			</div>

			<div class="flex min-w-0 grow flex-col">
				<div class="flex h-16 shrink-0 border-b border-line">
					<Drawer.Title
						class="flex grow basis-0 items-center px-8 text-4xl leading-[32px] font-semibold tracking-[-0.035em] text-ink"
					>
						{status === 'success' ? 'Message sent' : "Let's talk"}
					</Drawer.Title>
					<Drawer.Close
						type="button"
						class="group flex w-16 shrink-0 cursor-pointer items-center justify-center border-l border-line transition-colors duration-300 ease-in-out hover:bg-surface-hover motion-reduce:transition-none"
						aria-label="Close"
					>
						<!-- The X makes a quarter-turn on hover; it lands looking the same. -->
						<svg width="18" height="18" viewBox="0 0 16 16" class="shrink-0 transition-transform duration-500 ease-in-out group-hover:rotate-90 group-focus-visible:rotate-90 motion-reduce:transition-none">
							<path d="M1 1l14 14M15 1L1 15" fill="none" stroke="#1C1C1C" stroke-width="1.4" />
						</svg>
					</Drawer.Close>
				</div>

				<div class="relative flex min-h-0 grow flex-col">
				<div
					bind:this={scrollEl}
					onscroll={updateMoreBelow}
					data-lenis-prevent
					class="flex min-h-0 grow flex-col gap-6 overflow-y-auto overscroll-contain px-8 pt-8 pb-8"
				>
					{#if status === 'success'}
						<div class="flex size-14 shrink-0 items-center justify-center border border-graphite bg-surface-raised">
							<svg width="22" height="16" viewBox="0 0 22 16" class="shrink-0" aria-hidden="true">
								<path d="M1 8l6 6L21 1" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
							</svg>
						</div>

						<div class="flex shrink-0 flex-col gap-3.5" role="status">
							<div class="flex items-center gap-2.5">
								<div class="size-2 shrink-0 bg-signal"></div>
								<div class="font-mono text-2xs leading-14 font-medium tracking-[0.2em] text-signal uppercase">
									Sent
								</div>
							</div>
							<div class="text-4xl leading-36 font-semibold tracking-[-0.035em] text-ink">
								Thanks — we've got it.
							</div>
							<div class="flex items-center gap-4">
								<div class="relative isolate size-[72px] shrink-0 overflow-hidden bg-placeholder">
									{#if contactPerson?.photo?.asset}
										<Photo
											image={contactPerson.photo}
											alt={contactPerson.name ?? 'Adam Fisher'}
											position="50% 22%"
											sizes="72px"
											widths={[144, 216]}
										/>
									{/if}
								</div>
								<p class="max-w-copy flex-1 text-base leading-26 text-body">
									Adam personally reviews each inquiry and will be in touch soon. If it's urgent, call or text
									<a href={site.phoneHref} class="text-ink hover:text-signal">{site.phone}</a>.
								</p>
							</div>
						</div>

						<div class="flex shrink-0 flex-col border-t border-line">
							<div class="flex gap-4 border-b border-line py-4">
								<div class="w-6 shrink-0 pt-px font-mono text-3xs leading-[12px] font-medium tracking-wider text-muted">
									01
								</div>
								<div class="flex flex-col gap-1">
									<div class="text-md leading-20 font-medium text-ink">We'll follow up within 1–2 business days</div>
									<div class="text-[13px] leading-[19px] text-body">
										Usually faster — Adam will call or email to set up a time to talk through the project.
									</div>
								</div>
							</div>
							<div class="flex gap-4 py-4">
								<div class="w-6 shrink-0 pt-px font-mono text-3xs leading-[12px] font-medium tracking-wider text-muted">
									02
								</div>
								<div class="flex flex-col gap-1">
									<div class="text-md leading-20 font-medium text-ink">Can't wait? Call the office</div>
									<div class="text-[13px] leading-[19px] text-body">
										{site.hours}.
										<a href={site.phoneHref} class="font-medium text-ink hover:text-signal">{site.phone}</a>
									</div>
								</div>
							</div>
						</div>

						<button
							type="button"
							onclick={() => (open = false)}
							class="flex h-[52px] shrink-0 items-center border border-graphite px-5 text-left text-md leading-18 font-medium tracking-wide text-ink transition-colors hover:bg-graphite hover:text-surface-raised"
						>
							Close
						</button>
					{:else}
					<div class="flex h-19 shrink-0 flex-col justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
						<div class="flex gap-5">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								01
							</div>
							<label for={`${uid}-name`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Name
							</label>
						</div>
						<div class="pl-[38px]">
							<input
								type="text"
								required
								id={`${uid}-name`}
								name="name"
								autocomplete="name"
								bind:value={name}
								placeholder="Jordan Reyes"
								class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
							/>
						</div>
					</div>

					<div class="flex shrink-0 gap-6 max-[960px]:flex-col">
						<div class="flex h-19 grow basis-0 flex-col max-[960px]:basis-auto justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
							<div class="flex gap-5">
								<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
									02
								</div>
								<label for={`${uid}-phone`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
									Phone
								</label>
							</div>
							<div class="pl-[38px]">
								<input
									type="tel"
									required
									autocomplete="tel"
									pattern={'[^0-9]*([0-9][^0-9]*){10,}'}
									title="Please enter a phone number with area code, e.g. (831) 555-0100"
									id={`${uid}-phone`}
									name="phone"
									bind:value={phone}
									placeholder="(831) 000-0000"
									class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
								/>
							</div>
						</div>
						<div class="flex h-19 grow basis-0 flex-col max-[960px]:basis-auto justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
							<div class="flex gap-5">
								<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
									03
								</div>
								<label for={`${uid}-email`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
									Email
								</label>
							</div>
							<div class="pl-[38px]">
								<input
									type="email"
									required
									id={`${uid}-email`}
									name="email"
									autocomplete="email"
									bind:value={email}
									placeholder="you@email.com"
									class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
								/>
							</div>
						</div>
					</div>

					<div class="flex h-19 shrink-0 flex-col justify-between border-b border-line py-3 transition-colors focus-within:border-graphite group">
						<div class="flex gap-5">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								04
							</div>
							<label for={`${uid}-city`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Project city or neighborhood
							</label>
						</div>
						<div class="pl-[38px]">
							<input
								type="text"
								id={`${uid}-city`}
								name="city"
								autocomplete="address-level2"
								bind:value={city}
								placeholder="Aptos, Soquel, Capitola…"
								class="w-full text-lg leading-[22px] font-regular text-ink outline-none placeholder:text-subtle"
							/>
						</div>
					</div>

					<div class="flex h-40 shrink-0 flex-col gap-4 border-b border-line py-3 transition-colors focus-within:border-graphite group">
						<div class="flex gap-5">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								05
							</div>
							<label for={`${uid}-description`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Brief project description
							</label>
						</div>
						<div class="grow pl-[38px]">
							<textarea
								id={`${uid}-description`}
								name="description"
								bind:value={description}
								placeholder="Tell us about the space, the goals and the timing…"
								class="h-full w-full resize-none text-base leading-[24px] font-regular text-ink outline-none placeholder:text-subtle"
							></textarea>
						</div>
					</div>

					<div class="flex shrink-0 flex-col gap-4 pt-1">
						<div class="flex gap-5">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								06
							</div>
							<div id={`${uid}-type`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Project type
							</div>
						</div>
						<div role="group" aria-labelledby={`${uid}-type`} class="flex flex-wrap gap-2 pl-[38px]">
							{#each projectTypes as type (type)}
								<button
									type="button"
									aria-pressed={projectType === type}
									onclick={() => (projectType = projectType === type ? undefined : type)}
									class="cursor-pointer border px-3 py-2 text-sm leading-[18px] font-regular fx-roll transition-colors duration-300 ease-in-out hover:border-graphite motion-reduce:transition-none"
									class:border-graphite={projectType === type}
									class:bg-graphite={projectType === type}
									class:text-surface={projectType === type}
									class:border-line={projectType !== type}
									class:text-ink={projectType !== type}
								>
									<span class="btn-fx-text"><span data-text={type}>{type}</span></span>
								</button>
							{/each}
						</div>
					</div>

					<label
						class="fx-roll group flex h-16 shrink-0 cursor-pointer items-center gap-3 border border-dashed border-subtle bg-surface-raised px-4 transition-colors duration-300 ease-in-out motion-reduce:transition-none hover:border-graphite hover:bg-white focus-within:border-graphite focus-within:bg-white"
					>
						<svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0" aria-hidden="true">
							<path d="M8 11V2M4 6l4-4 4 4" fill="none" stroke="#1C1C1C" stroke-width="1.4" class="transition-transform duration-300 ease-in-out motion-reduce:transition-none group-hover:-translate-y-[2px] group-focus-within:-translate-y-[2px]" />
							<path d="M2 14h12" fill="none" stroke="#1C1C1C" stroke-width="1.4" />
						</svg>
						<span class="min-w-0 truncate text-sm leading-[18px] font-medium text-ink max-[640px]:whitespace-nowrap">
							<span class="btn-fx-text"><span data-text={file ? file.name : 'Attach plans or photos'}>{file ? file.name : 'Attach plans or photos'}</span></span>
						</span>
						<span class="text-3xs leading-[12px] font-medium tracking-wider text-muted font-mono">
							PDF · JPG <span class="max-[640px]:hidden">· DWG — 8 MB</span>
						</span>
						<input
							bind:this={fileInput}
							type="file"
							accept=".pdf,.jpg,.jpeg,.png,.dwg"
							onchange={handleFileChange}
							name="attachment"
							class="sr-only"
						/>
					</label>

					<!-- Honeypot: hidden from people, filled in by bots. -->
					<p hidden>
						<label>Don't fill this out: <input name="bot-field" bind:value={botField} tabindex="-1" autocomplete="off" /></label>
					</p>

					<button
						type="submit"
						disabled={status === 'submitting'}
						class="btn-fx group flex h-14 shrink-0 bg-signal disabled:cursor-wait disabled:opacity-70"
					>
						<span class="btn-fx-label flex grow basis-0 items-center px-5 text-md leading-[18px] font-medium tracking-wide text-on-signal">
							<span class="btn-fx-text"><span data-text={status === 'submitting' ? 'SENDING…' : 'SEND PROJECT DETAILS'}>{status === 'submitting' ? 'SENDING…' : 'SEND PROJECT DETAILS'}</span></span>
						</span>
						<span class="btn-fx-arrow flex w-15 shrink-0 items-center justify-center border-l border-on-signal/40">
							<span class="btn-fx-arrow-cur"><svg aria-hidden="true" width="20" height="14" viewBox="0 0 20 14" class="shrink-0">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
							</svg></span>
							<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="20" height="14" viewBox="0 0 20 14" class="shrink-0">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
							</svg></span>
						</span>
					</button>

					{#if status === 'error'}
						<p role="alert" class="shrink-0 text-sm leading-[18px] font-medium text-signal">{errorMessage}</p>
					{/if}
					{/if}
				</div>
				<!-- Fade at the bottom edge while there's more to scroll, so it's clear the
				     form continues behind the contact footer. Hidden once you reach the end. -->
				<div
					aria-hidden="true"
					class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-surface-raised/0 via-surface-raised/85 via-60% to-surface-raised transition-opacity duration-200"
					class:opacity-0={!moreBelow}
				></div>
				</div>

				<div class="flex shrink-0 border-t border-graphite">
					<div class="flex grow basis-0 flex-col gap-[5px] py-3 pr-4 pl-8 max-[480px]:grow-0 max-[480px]:basis-auto">
						<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
							PHONE
						</div>
						<a href={site.phoneHref} class="text-sm leading-[18px] font-regular whitespace-nowrap text-ink hover:text-signal">
							{site.phone}
						</a>
					</div>
					<div
						class="flex min-w-0 grow-[1.6] basis-0 flex-col gap-[5px] border-l border-line px-4 py-3"
					>
						<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
							EMAIL
						</div>
						<a
							href="mailto:{site.email}"
							class="text-sm leading-[18px] font-regular wrap-anywhere text-ink hover:text-signal max-[480px]:text-xs max-[480px]:leading-[16px]"
						>
							{site.email.split('@')[0]}@<wbr />{site.email.split('@')[1] ?? ''}
						</a>
					</div>
				</div>

				<div class="h-6 shrink-0 border-t border-line max-[515px]:h-4 {hTicks}"></div>
			</div>
		</form>
	</Drawer.Content>
</Drawer.Root>
