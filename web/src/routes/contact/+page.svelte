<script lang="ts">
	import Photo from '$lib/components/Photo.svelte';
	import { page } from '$app/state';
	import { siteInfo } from '$lib/contactInfo';

	// Contact details from Sanity → Site Settings (with fallbacks).
	const site = $derived(siteInfo(page.data.siteSeo));

	import Seo from '$lib/components/Seo.svelte';
	import { useQuery } from '@sanity/sveltekit';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import ContactFooter from '$lib/components/ContactFooter.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';
	import type { ContactPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';
	import { attachmentTooLarge, submitContactForm, type ContactFormStatus } from '$lib/contactForm';
	import { smoothScroll } from '$lib/smoothScroll';
	import { tick } from 'svelte';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ContactPageQueryResult>(data));
	const result = $derived($query.data);
	const contactPage = $derived(result?.contactPage);
	const siteSettings = $derived(result?.siteSettings);
	const contactPerson = $derived(result?.contactPerson);


	const phoneHref = $derived(
		siteSettings?.phone ? `tel:+1${siteSettings.phone.replace(/\D/g, '')}` : undefined
	);

	let name = $state('');
	let phone = $state('');
	// Unique per instance (the drawer can appear several times on a page).
	const uid = $props.id();
	let email = $state('');
	let city = $state('');
	let description = $state('');
	let projectType = $state<string | undefined>(undefined);
	let file = $state<File | undefined>(undefined);
	let fileInput = $state<HTMLInputElement>();
	let botField = $state('');
	let status = $state<ContactFormStatus>('idle');
	let errorMessage = $state('');
	let submittedName = $state('');
	let successEl = $state<HTMLElement>();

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
			source: 'contact-page',
			botField
		});
		if (ok) {
			submittedName = name.trim().split(/\s+/)[0] ?? '';
			status = 'success';
			name = phone = email = city = description = '';
			projectType = undefined;
			file = undefined;
			if (fileInput) fileInput.value = '';
			// The success panel is much shorter than the form, so bring it into view.
			await tick();
			if (successEl) {
				if (smoothScroll.lenis) smoothScroll.lenis.scrollTo(successEl, { offset: -120 });
				else successEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		} else {
			status = 'error';
			errorMessage = 'Something went wrong sending your message. Please try again, or call us.';
		}
	}
</script>

<Seo
	seo={contactPage?.seo}
	title={contactPage?.headline}
	description={contactPage?.description}
	localBusiness
/>

<BlueprintFrame>
	<Nav />

	{#if contactPage}
		<section class="flex items-end justify-between gap-10 border-b border-line px-6 pt-9 pb-10 text-xs leading-[16px] antialiased max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-5">
			<div class="flex flex-col gap-[22px]">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						{contactPage.eyebrow}
					</div>
				</div>
				<h1 use:highlightMarkerReveal class="text-[88px] leading-[82px] font-semibold tracking-[-0.05em] text-ink max-[640px]:text-[56px] max-[640px]:leading-[54px]">
					{contactPage.headline}
				</h1>
			</div>
			<div class="w-[470px] shrink-0 pb-1.5 text-base leading-[24px] text-body max-[960px]:w-full">
				{contactPage.description}
			</div>
		</section>

		<!-- Below 1140px the form takes the full width and the sidebar drops under it,
		     with Office and What happens next side by side (stacked again at 880px and below). -->
		<section class="flex text-xs leading-[16px] antialiased max-[1140px]:flex-col">
			{#if status === 'success'}
				<div
					bind:this={successEl}
					class="flex min-w-0 grow basis-0 flex-col pt-8 pr-10 pb-12 pl-6 text-xs leading-[16px] antialiased max-[640px]:pr-6"
				>
					<div class="flex size-16 shrink-0 items-center justify-center border border-graphite bg-surface-raised">
						<svg width="26" height="19" viewBox="0 0 22 16" class="shrink-0" aria-hidden="true">
							<path d="M1 8l6 6L21 1" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg>
					</div>

					<div class="flex flex-col gap-4 pt-6" role="status">
						<div class="flex items-center gap-2.5">
							<div class="size-2 shrink-0 bg-signal"></div>
							<div class="font-mono text-2xs leading-14 font-medium tracking-[0.2em] text-signal uppercase">
								Request received
							</div>
						</div>
						<h2 class="text-5xl leading-44 font-semibold tracking-tightest text-ink max-[640px]:text-3xl max-[640px]:leading-36">
							{submittedName ? `Thanks, ${submittedName} — we got your request.` : 'Thanks — we got your request.'}
						</h2>
						<p class="text-base leading-26 text-body">
							Adam personally reviews each inquiry and will be in touch soon. If it's urgent, call or text
							<a href={site.phoneHref} class="text-ink underline-offset-2 hover:text-signal hover:underline">{site.phone}</a>.
						</p>
					</div>

					{#snippet step(
						num: string,
						title: string,
						body: string,
						state: 'done' | 'next' | 'later'
					)}
						<div
							class="flex min-w-0 grow basis-0 flex-col gap-3 border border-t-[3px] px-6 pt-5 pb-6"
							class:bg-ground={state !== 'next'}
							class:bg-surface-raised={state === 'next'}
							class:border-graphite={state === 'next'}
							class:border-line={state !== 'next'}
							class:border-t-graphite={state === 'done'}
							class:border-t-tick={state === 'later'}
						>
							<div class="flex h-[22px] shrink-0 items-center justify-between">
								<div
									class="font-mono text-2xs leading-14 font-medium tracking-[0.16em]"
									class:text-muted={state !== 'later'}
									class:text-subtle={state === 'later'}
								>
									{num}
								</div>
								{#if state === 'done'}
									<div class="flex items-center gap-1.5">
										<svg width="12" height="9" viewBox="0 0 22 16" class="shrink-0" aria-hidden="true">
											<path d="M1 8l6 6L21 1" fill="none" stroke="#1C1C1C" stroke-width="2.4" />
										</svg>
										<div class="font-mono text-2xs leading-14 font-medium tracking-[0.16em] text-graphite">DONE</div>
									</div>
								{:else if state === 'next'}
									<div class="flex items-center gap-1.5 bg-graphite px-2 py-1">
										<div class="size-1.5 shrink-0 bg-signal"></div>
										<div class="font-mono text-2xs leading-14 font-medium tracking-[0.16em] text-surface-raised">
											UP NEXT
										</div>
									</div>
								{:else}
									<div class="font-mono text-2xs leading-14 font-medium tracking-[0.16em] text-subtle">THEN</div>
								{/if}
							</div>
							<div
								class="text-xl leading-26 font-medium tracking-tight"
								class:text-ink={state !== 'later'}
								class:text-muted={state === 'later'}
							>
								{title}
							</div>
							<div
								class="text-md leading-[23px]"
								class:text-body={state !== 'later'}
								class:text-subtle={state === 'later'}
							>
								{body}
							</div>
						</div>
					{/snippet}

					<div class="flex flex-col gap-4 pt-8">
						<div class="flex gap-4 max-[640px]:flex-col">
							{@render step('01', 'Request sent', "We've got your details and any plans you uploaded.", 'done')}
							{@render step('02', 'Adam reviews it', 'Within 1–2 business days.', 'next')}
						</div>
						<div class="flex gap-4 max-[640px]:flex-col">
							{@render step('03', 'Adam calls you', 'To talk through scope, budget and timing.', 'later')}
							{@render step('04', 'Site walk + proposal', "A written proposal after we've walked the site together.", 'later')}
						</div>
					</div>

					<div class="flex items-center gap-6 pt-6">
						<a
							href="/"
							class="flex h-14 shrink-0 items-center border border-graphite px-6 text-md leading-18 font-medium tracking-wide text-ink transition-colors hover:bg-graphite hover:text-surface-raised"
						>
							Back to homepage
						</a>
					</div>
				</div>
			{:else}
			<form onsubmit={handleSubmit} class="flex min-w-0 grow basis-0 flex-col pt-8 pr-10 pb-12 pl-6 max-[640px]:pr-6">
				<div class="flex flex-col gap-6">
					<div class="flex h-19 shrink-0 flex-col justify-between group border-b border-line pt-3.5 pb-2.5 transition-colors focus-within:border-graphite">
						<div class="flex gap-4">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								01
							</div>
							<label for={`${uid}-name`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Name
							</label>
						</div>
						<div class="pl-[34px]">
							<input
								type="text"
								required
								id={`${uid}-name`}
								name="name"
								autocomplete="name"
								bind:value={name}
								placeholder="Jordan Reyes"
								class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle max-[640px]:text-base max-[640px]:leading-20"
							/>
						</div>
					</div>

					<div class="flex gap-8 max-[960px]:flex-col max-[960px]:gap-6">
						<div class="flex h-19 grow basis-0 flex-col max-[960px]:basis-auto justify-between group border-b border-line pt-3.5 pb-2.5 transition-colors focus-within:border-graphite">
							<div class="flex gap-4">
								<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
									02
								</div>
								<label for={`${uid}-phone`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
									Phone
								</label>
							</div>
							<div class="pl-[34px]">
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
									class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle max-[640px]:text-base max-[640px]:leading-20"
								/>
							</div>
						</div>
						<div class="flex h-19 grow basis-0 flex-col max-[960px]:basis-auto justify-between group border-b border-line pt-3.5 pb-2.5 transition-colors focus-within:border-graphite">
							<div class="flex gap-4">
								<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
									03
								</div>
								<label for={`${uid}-email`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
									Email
								</label>
							</div>
							<div class="pl-[34px]">
								<input
									type="email"
									id={`${uid}-email`}
									name="email"
									autocomplete="email"
									bind:value={email}
									placeholder="you@email.com"
									class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle max-[640px]:text-base max-[640px]:leading-20"
								/>
							</div>
						</div>
					</div>

					<div class="flex h-19 shrink-0 flex-col justify-between group border-b border-line pt-3.5 pb-2.5 transition-colors focus-within:border-graphite">
						<div class="flex gap-4">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								04
							</div>
							<label for={`${uid}-city`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Project city or neighborhood
							</label>
						</div>
						<div class="pl-[34px]">
							<input
								type="text"
								id={`${uid}-city`}
								name="city"
								autocomplete="address-level2"
								bind:value={city}
								placeholder="Aptos, Soquel, Capitola…"
								class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle max-[640px]:text-base max-[640px]:leading-20"
							/>
						</div>
					</div>

					<div class="flex min-h-[160px] shrink-0 flex-col gap-4 group border-b border-line pt-3.5 pb-2.5 transition-colors focus-within:border-graphite">
						<div class="flex gap-4">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono transition-colors group-focus-within:text-signal">
								05
							</div>
							<label for={`${uid}-description`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Brief project description
							</label>
						</div>
						<div class="pl-[34px]">
							<textarea
								id={`${uid}-description`}
								name="description"
								bind:value={description}
								placeholder="The space, the goals, the timing…"
								rows="4"
								class="w-full resize-none text-base leading-6 font-regular text-ink outline-none placeholder:text-subtle max-[640px]:text-sm max-[640px]:leading-20"
							></textarea>
						</div>
					</div>

					<div class="flex flex-col gap-4 pt-1">
						<div class="flex gap-4">
							<div aria-hidden="true" class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								06
							</div>
							<div id={`${uid}-type`} class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono uppercase">
								Project type
							</div>
						</div>
						<div role="group" aria-labelledby={`${uid}-type`} class="flex flex-wrap gap-2 pl-[34px]">
							{#each contactPage.projectTypes as type (type)}
								<button
									type="button"
									aria-pressed={projectType === type}
									onclick={() => (projectType = projectType === type ? undefined : type)}
									class="cursor-pointer border px-3.5 py-2.5 text-sm leading-[18px] font-regular fx-roll transition-colors duration-300 ease-in-out hover:border-graphite motion-reduce:transition-none"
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
				</div>

				<div class="flex flex-col gap-6 pt-6">
					<label
						class="fx-roll group flex h-14 shrink-0 cursor-pointer items-center gap-3 border border-dashed border-subtle bg-surface-raised px-4 transition-colors duration-300 ease-in-out motion-reduce:transition-none hover:border-graphite hover:bg-white focus-within:border-graphite focus-within:bg-white"
					>
						<svg width="15" height="15" viewBox="0 0 16 16" class="shrink-0" aria-hidden="true">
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

					<div class="flex items-center gap-6 max-[640px]:flex-col max-[640px]:items-start">
						<button
							type="submit"
							disabled={status === 'submitting'}
							class="btn-fx group flex h-16 w-[360px] shrink-0 cursor-pointer bg-signal disabled:cursor-wait disabled:opacity-70 max-[640px]:w-full max-[640px]:shrink"
						>
							<span class="btn-fx-label flex grow basis-0 items-center px-5 text-md leading-[18px] font-medium tracking-wide text-on-signal">
								<span class="btn-fx-text"><span data-text={status === 'submitting' ? 'SENDING…' : 'SEND PROJECT DETAILS'}>{status === 'submitting' ? 'SENDING…' : 'SEND PROJECT DETAILS'}</span></span>
							</span>
							<span class="btn-fx-arrow flex w-16 shrink-0 items-center justify-center border-l border-white/40">
								<span class="btn-fx-arrow-cur"><svg aria-hidden="true" width="18" height="13" viewBox="0 0 20 14" class="shrink-0">
									<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
								</svg></span>
								<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0">
									<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
								</svg></span>
							</span>
						</button>

						{#if status === 'error'}
							<p role="alert" class="text-sm leading-[18px] font-medium text-signal">{errorMessage}</p>
						{/if}
					</div>
				</div>
			</form>
			{/if}

			<div class="flex w-col shrink-0 flex-col border-l border-line max-[1140px]:w-full max-[1140px]:flex-row max-[1140px]:border-t max-[1140px]:border-l-0 max-[881px]:flex-col">
				<div class="flex min-w-0 grow basis-0 flex-col {status === 'success' ? 'min-[1141px]:flex-none' : ''}">
				<div class="flex h-12 shrink-0 items-center justify-between border-b border-line px-6">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							OFFICE
						</div>
					</div>
				</div>

				{#if siteSettings}
					<div class="flex gap-4 border-b border-line px-6 py-4 max-[640px]:gap-3">
						<div class="w-24 shrink-0 pt-1 max-[640px]:w-[68px] text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							PHONE
						</div>
						<div class="flex min-w-0 grow basis-0 flex-col gap-1">
							<a href={phoneHref} class="text-md leading-5 font-medium text-ink hover:text-signal">
								{siteSettings.phone}
							</a>
						</div>
					</div>

					<div class="flex gap-4 border-b border-line px-6 py-4 max-[640px]:gap-3">
						<div class="w-24 shrink-0 pt-1 max-[640px]:w-[68px] text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							EMAIL
						</div>
						<div class="flex min-w-0 grow basis-0 flex-col gap-1">
							<a
								href="mailto:{siteSettings.email}"
								class="text-md leading-5 font-medium text-ink [overflow-wrap:anywhere] hover:text-signal"
							>
								<!-- Long addresses break after the @ on narrow phones rather than
								     running off the edge (or splitting mid-domain). -->
								{#if siteSettings.email?.includes('@')}{siteSettings.email.split('@')[0]}@<wbr />{siteSettings.email.split('@')[1]}{:else}{siteSettings.email}{/if}
							</a>
						</div>
					</div>

					<div class="flex gap-4 border-b border-line px-6 py-4 max-[640px]:gap-3">
						<div class="w-24 shrink-0 pt-1 max-[640px]:w-[68px] text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							BASED IN
						</div>
						<div class="flex min-w-0 grow basis-0 flex-col gap-1">
							<div class="text-md leading-5 font-medium text-ink">{siteSettings.officeLocation}</div>
							{#if siteSettings.serviceAreaLabel}
								<div class="text-xs leading-4 font-regular text-muted">
									{siteSettings.serviceAreaLabel}
								</div>
							{/if}
						</div>
					</div>

					{#if siteSettings.hours}
						<div class="flex gap-4 border-b border-line px-6 py-4 max-[640px]:gap-3">
							<div class="w-24 shrink-0 pt-1 max-[640px]:w-[68px] text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								HOURS
							</div>
							<div class="flex min-w-0 grow basis-0 flex-col gap-1">
								<div class="text-md leading-5 font-medium text-ink">{siteSettings.hours}</div>
							</div>
						</div>
					{/if}

					<div class="flex gap-4 border-b border-line px-6 py-4 max-[640px]:gap-3">
						<div class="w-24 shrink-0 pt-1 max-[640px]:w-[68px] text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							LICENSE
						</div>
						<div class="flex min-w-0 grow basis-0 flex-col gap-1">
							<div class="text-md leading-5 font-medium text-ink">{siteSettings.licenseNumber}</div>
						</div>
					</div>
				{/if}
				</div>

				<div class="flex min-w-0 grow basis-0 flex-col max-[1140px]:border-l max-[1140px]:border-line max-[881px]:border-l-0">
				<!-- The success panel shows its own next steps, so don't repeat them here. -->
				{#if status !== 'success'}
				<div class="h-8 shrink-0 max-[1140px]:hidden max-[881px]:block"></div>

				<div class="border-t border-line max-[1140px]:border-t-0 max-[881px]:border-t">
					<div class="flex h-12 items-center justify-between border-b border-line px-6">
						<div class="flex items-center gap-2.5">
							<div class="size-2 shrink-0 bg-graphite"></div>
							<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
								WHAT HAPPENS NEXT
							</div>
						</div>
					</div>
				</div>

				{#each contactPage.nextSteps as step, i (step._key)}
					<div class="flex gap-4 border-b border-line px-6 py-4 max-[640px]:gap-3">
						<div class="w-24 shrink-0 pt-1 max-[640px]:w-[68px] text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							{String(i + 1).padStart(2, '0')}
						</div>
						<div class="flex min-w-0 grow basis-0 flex-col gap-1">
							<div class="text-md leading-5 font-medium text-ink">{step.title}</div>
							<div class="text-sm leading-5 font-regular text-body">{step.body}</div>
						</div>
					</div>
				{/each}
				{/if}

				{#if contactPerson}
					<div class="flex items-center gap-4 px-6 py-5">
						<div class="relative isolate size-[72px] shrink-0 overflow-hidden bg-placeholder">
							<Photo
								image={contactPerson.photo}
								alt={contactPerson.name ?? ''}
								position="50% 22%"
								sizes="72px"
								widths={[144, 216]}
							/>
						</div>
						<div class="flex flex-col gap-1.5">
							<div class="text-md leading-5 font-medium text-ink">{contactPage.contactPersonIntro}</div>
							<div class="text-3xs leading-[12px] font-medium tracking-[0.12em] text-muted font-mono">
								{contactPerson.role}
							</div>
						</div>
					</div>
				{/if}
				</div>
			</div>
		</section>
	{/if}

	<ContactFooter />
</BlueprintFrame>
