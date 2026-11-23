<script lang="ts">
	import { page } from '$app/state';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import ContactFooter from '$lib/components/ContactFooter.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';

	// Paper "404 · A — Blueprint missing room": the missing page is drawn as an
	// empty dashed room on the plan. Other errors (500 etc.) reuse the layout
	// with their own status code and plainer copy.
	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Something went wrong'} | Adam Fisher Construction</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<BlueprintFrame>
	<Nav />

	<section
		class="flex flex-col items-center gap-10 px-6 pt-[140px] pb-[160px] text-center antialiased max-[640px]:gap-7 max-[640px]:pt-[72px] max-[640px]:pb-[88px]"
	>
		<div class="hidden text-3xs leading-[12px] font-medium tracking-[0.14em] text-subtle font-mono max-[640px]:block">
			RM {page.status} · NOT ON THE PLAN
		</div>

		<!-- The missing room -->
		<div
			class="flex h-[220px] w-[420px] max-w-full shrink-0 items-center justify-center border-[1.5px] border-dashed border-line max-[640px]:h-40 max-[640px]:w-full"
		>
			<div class="text-[88px] leading-[80px] font-semibold tracking-tightest text-ink max-[640px]:text-7xl max-[640px]:leading-[58px]">
				{page.status}
			</div>
		</div>

		<div class="flex max-w-[520px] flex-col items-center gap-4 max-[640px]:gap-3.5">
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-signal"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-signal uppercase font-mono">
					{notFound ? 'Page not found' : 'Error'}
				</div>
			</div>
			<h1
				use:highlightMarkerReveal
				class="text-4xl leading-9 font-semibold tracking-[-0.035em] text-ink max-[640px]:text-3xl max-[640px]:leading-8"
			>
				{notFound ? "This room isn't on the plan." : 'Something went wrong on our end.'}
			</h1>
			<p class="text-base leading-26 text-body max-[640px]:text-md max-[640px]:leading-[23px]">
				{notFound
					? "The page you're looking for doesn't exist — it may have moved, or the address has a typo."
					: 'Please try again in a moment, or head back to the homepage.'}
			</p>
		</div>

		<div class="flex items-center gap-4 max-[640px]:w-full max-[640px]:flex-col max-[640px]:gap-3">
			<a
				href="/"
				class="flex h-14 shrink-0 items-center justify-center bg-signal px-7 text-md leading-18 font-medium tracking-wide text-on-signal max-[640px]:h-[52px] max-[640px]:w-full"
			>
				Back to homepage
			</a>
			<a
				href="/projects"
				class="flex h-14 shrink-0 items-center justify-center border border-graphite px-7 text-md leading-18 font-medium tracking-wide text-ink hover:bg-surface-hover max-[640px]:h-[52px] max-[640px]:w-full"
			>
				Browse projects
			</a>
		</div>
	</section>

	<ContactFooter />
</BlueprintFrame>
