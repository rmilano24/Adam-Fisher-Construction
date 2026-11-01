<script lang="ts">
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import ContactFooter from '$lib/components/ContactFooter.svelte';

	const projectTypes = [
		'New home',
		'Remodel',
		'Addition / ADU',
		'Deck',
		'Windows / Siding',
		'Other'
	] as const;

	let name = $state('');
	let phone = $state('');
	let email = $state('');
	let city = $state('');
	let description = $state('');
	let projectType = $state<(typeof projectTypes)[number] | undefined>(undefined);
	let file = $state<File | undefined>(undefined);
	let fileInput: HTMLInputElement;

	function handleFileChange(e: Event) {
		file = (e.target as HTMLInputElement).files?.[0];
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const subject = `New project inquiry from ${name}`;
		const lines = [
			`Name: ${name}`,
			phone ? `Phone: ${phone}` : null,
			email ? `Email: ${email}` : null,
			city ? `Project location: ${city}` : null,
			projectType ? `Project type: ${projectType}` : null,
			file
				? `Attachment: ${file.name} (please attach this manually — it can't travel through email links)`
				: null,
			description ? `\nProject description:\n${description}` : null
		].filter(Boolean);
		window.location.href = `mailto:adam@adamfisherconstruction.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
	}
</script>

<BlueprintFrame>
	<Nav />

	<section class="flex items-end justify-between gap-10 border-b border-line px-6 pt-9 pb-10 text-xs leading-[16px] antialiased">
		<div class="flex flex-col gap-[22px]">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					CONTACT
				</div>
			</div>
			<div class="text-[88px] leading-[82px] font-semibold tracking-[-0.05em] text-ink">
				Let's build.
			</div>
		</div>
		<div class="w-[470px] shrink-0 pb-1.5 text-base leading-[24px] text-body">
			Planning a remodel, addition, ADU, deck or new home? Share a few details and Adam will
			follow up to talk through the scope, timing and next steps. It's a conversation, not a bid.
		</div>
	</section>

	<section class="flex text-xs leading-[16px] antialiased">
		<form onsubmit={handleSubmit} class="flex min-w-0 grow basis-0 flex-col pt-8 pr-10 pb-12 pl-6">
			<div class="flex flex-col gap-6">
				<div class="flex h-19 shrink-0 flex-col justify-between border-b border-graphite pt-3.5 pb-2.5">
					<div class="flex gap-4">
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-signal font-mono">
							01
						</div>
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							NAME
						</div>
					</div>
					<div class="pl-[34px]">
						<input
							type="text"
							required
							bind:value={name}
							placeholder="Jordan Reyes"
							class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle"
						/>
					</div>
				</div>

				<div class="flex gap-8">
					<div class="flex h-19 grow basis-0 flex-col justify-between border-b border-line pt-3.5 pb-2.5">
						<div class="flex gap-4">
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								02
							</div>
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								PHONE
							</div>
						</div>
						<div class="pl-[34px]">
							<input
								type="tel"
								bind:value={phone}
								placeholder="(831) 000-0000"
								class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle"
							/>
						</div>
					</div>
					<div class="flex h-19 grow basis-0 flex-col justify-between border-b border-line pt-3.5 pb-2.5">
						<div class="flex gap-4">
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								03
							</div>
							<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
								EMAIL
							</div>
						</div>
						<div class="pl-[34px]">
							<input
								type="email"
								bind:value={email}
								placeholder="you@email.com"
								class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle"
							/>
						</div>
					</div>
				</div>

				<div class="flex h-19 shrink-0 flex-col justify-between border-b border-line pt-3.5 pb-2.5">
					<div class="flex gap-4">
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							04
						</div>
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							PROJECT CITY OR NEIGHBORHOOD
						</div>
					</div>
					<div class="pl-[34px]">
						<input
							type="text"
							bind:value={city}
							placeholder="Aptos, Soquel, Capitola…"
							class="w-full text-lg leading-6 font-regular text-ink outline-none placeholder:text-subtle"
						/>
					</div>
				</div>

				<div class="flex min-h-[160px] shrink-0 flex-col gap-4 border-b border-line pt-3.5 pb-2.5">
					<div class="flex gap-4">
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							05
						</div>
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							BRIEF PROJECT DESCRIPTION
						</div>
					</div>
					<div class="pl-[34px]">
						<textarea
							bind:value={description}
							placeholder="The space, the goals, the timing…"
							rows="4"
							class="w-full resize-none text-base leading-6 font-regular text-ink outline-none placeholder:text-subtle"
						></textarea>
					</div>
				</div>

				<div class="flex flex-col gap-4 pt-1">
					<div class="flex gap-4">
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							06
						</div>
						<div class="text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
							PROJECT TYPE
						</div>
					</div>
					<div class="flex flex-wrap gap-2 pl-[34px]">
						{#each projectTypes as type (type)}
							<button
								type="button"
								onclick={() => (projectType = projectType === type ? undefined : type)}
								class="cursor-pointer border px-3.5 py-2.5 text-sm leading-[18px] font-regular"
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
			</div>

			<div class="flex flex-col gap-6 pt-6">
				<label
					class="flex h-14 shrink-0 cursor-pointer items-center gap-3 border border-dashed border-subtle bg-surface-raised px-4"
				>
					<svg width="15" height="15" viewBox="0 0 16 16" class="shrink-0">
						<path d="M8 11V2M4 6l4-4 4 4M2 14h12" fill="none" stroke="#1C1C1C" stroke-width="1.4" />
					</svg>
					<span class="text-sm leading-[18px] font-medium text-ink">
						{file ? file.name : 'Attach plans or photos'}
					</span>
					<span class="text-3xs leading-[12px] font-medium tracking-wider text-muted font-mono">
						PDF · JPG · DWG
					</span>
					<input
						bind:this={fileInput}
						type="file"
						accept=".pdf,.jpg,.jpeg,.png,.dwg"
						onchange={handleFileChange}
						class="hidden"
					/>
				</label>

				<div class="flex items-center gap-6">
					<button type="submit" class="flex h-16 w-[360px] shrink-0 cursor-pointer bg-signal">
						<span class="flex grow basis-0 items-center px-5 text-md leading-[18px] font-medium tracking-wide text-on-signal">
							SEND PROJECT DETAILS
						</span>
						<span class="flex w-16 shrink-0 items-center justify-center border-l border-dashed border-white/40">
							<svg width="18" height="13" viewBox="0 0 20 14" class="shrink-0">
								<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
							</svg>
						</span>
					</button>
					<div class="text-3xs leading-[12px] font-medium tracking-[0.14em] text-muted font-mono">
						REQUIRED: NAME + PHONE OR EMAIL
					</div>
				</div>
			</div>
		</form>

		<div class="flex w-col shrink-0 flex-col border-l border-line">
			<div class="flex h-12 shrink-0 items-center justify-between border-b border-line px-6">
				<div class="flex items-center gap-2.5">
					<div class="size-2 shrink-0 bg-graphite"></div>
					<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
						OFFICE
					</div>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					PHONE
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<a href="tel:+18315668014" class="text-md leading-5 font-medium text-ink hover:text-signal">
						(831) 566-8014
					</a>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					EMAIL
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<a
						href="mailto:adam@adamfisherconstruction.com"
						class="text-md leading-5 font-medium text-ink hover:text-signal"
					>
						adam@adamfisherconstruction.com
					</a>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					BASED IN
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<div class="text-md leading-5 font-medium text-ink">Aptos, California</div>
					<div class="text-xs leading-4 font-regular text-muted">
						Serving Aptos, Santa Cruz and surrounding communities
					</div>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					HOURS
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<div class="text-md leading-5 font-medium text-ink">Mon–Fri · 7am–4pm</div>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					LICENSE
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<div class="text-md leading-5 font-medium text-ink">CA #839308</div>
				</div>
			</div>

			<div class="h-8 shrink-0"></div>

			<div class="border-t border-line">
				<div class="flex h-12 items-center justify-between border-b border-line px-6">
					<div class="flex items-center gap-2.5">
						<div class="size-2 shrink-0 bg-graphite"></div>
						<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
							WHAT HAPPENS NEXT
						</div>
					</div>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					01
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<div class="text-md leading-5 font-medium text-ink">We review your request</div>
					<div class="text-sm leading-5 font-regular text-body">Sent straight to Adam.</div>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					02
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<div class="text-md leading-5 font-medium text-ink">Adam calls to talk scope</div>
					<div class="text-sm leading-5 font-regular text-body">Usually within 1–2 business days.</div>
				</div>
			</div>

			<div class="flex gap-4 border-b border-line px-6 py-4">
				<div class="w-24 shrink-0 pt-1 text-3xs leading-[12px] font-medium tracking-widest text-muted font-mono">
					03
				</div>
				<div class="flex min-w-0 grow basis-0 flex-col gap-1">
					<div class="text-md leading-5 font-medium text-ink">Site walk + proposal</div>
					<div class="text-sm leading-5 font-regular text-body">
						Adam visits the site, then sends a written proposal.
					</div>
				</div>
			</div>

			<div class="flex items-center gap-4 px-6 py-5">
				<div
					class="size-[72px] shrink-0 bg-placeholder bg-cover"
					style="background-image: url('/images/adam-portrait.jpg'); background-position: 50% 22%"
				></div>
				<div class="flex flex-col gap-1.5">
					<div class="text-md leading-5 font-medium text-ink">You'll be talking with Adam.</div>
					<div class="text-3xs leading-[12px] font-medium tracking-[0.12em] text-muted font-mono">
						OWNER + PRIMARY CONTRACTOR
					</div>
				</div>
			</div>
		</div>
	</section>

	<ContactFooter />
</BlueprintFrame>
