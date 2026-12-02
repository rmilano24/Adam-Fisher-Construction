<script lang="ts">
	import { urlFor } from '$lib/sanity/image';
	import type { SanityImage } from '$lib/sanity/queries';

	/**
	 * A Sanity photo that fills its parent like a `background-size: cover` image,
	 * but loads like a proper <img>:
	 *  - sized files via srcset/sizes, served as WebP/AVIF where supported
	 *  - Sanity's tiny blurred preview (`lqip`, ~1KB, part of the query) painted
	 *    underneath from the server HTML, so the slot is never an empty box
	 *  - visible straight from the server HTML; it only fades in if it's still
	 *    downloading once the page is interactive (e.g. lazy photos further down)
	 *  - `priority` for a page's main above-the-fold photo: eager, high fetch
	 *    priority and a preload hint in <head>; everything else lazy-loads
	 *
	 * It's an absolutely positioned layer behind the parent's content, so the
	 * parent needs `relative isolate` (isolate keeps the -z-10 layer above the
	 * parent's own background). Extra classes (e.g. a hover zoom) go on the layer.
	 */
	let {
		image,
		alt = '',
		sizes = '100vw',
		widths = [480, 800, 960, 1200, 1600],
		quality = 80,
		priority = false,
		position,
		class: className = '',
		imgClass = ''
	}: {
		image: (SanityImage & { lqip?: string }) | null | undefined;
		alt?: string;
		/** Rendered width of the slot, as in <img sizes>. */
		sizes?: string;
		widths?: number[];
		quality?: number;
		priority?: boolean;
		/** CSS object-position. Defaults to the image's hotspot, else centre. Pass
		 *  `null` to leave it to a class (e.g. responsive `object-[50%_38%]`). */
		position?: string | null;
		class?: string;
		/** Classes for the <img> itself (e.g. responsive object-position). */
		imgClass?: string;
	} = $props();

	// Most phones are 3x screens, so a full-width photo would pull a ~1200px file
	// for a 390px slot. Claiming 75vw there picks the next size down -- roughly
	// a third of the bytes and no visible difference on a photo. Fixed-pixel
	// slots (e.g. an avatar) and sizes that already set a phone rule are left as-is.
	const effectiveSizes = $derived.by(() => {
		const value = sizes.trim();
		if (/^\d+px$/.test(value)) return value;
		if (value.startsWith('(max-width: 640px) 100vw')) return value.replace('100vw', '75vw');
		if (value.startsWith('(max-width: 640px)')) return value;
		return `(max-width: 640px) 75vw, ${value}`;
	});
	const hasImage = $derived(Boolean(image?.asset));
	const src = (width: number) => urlFor(image).width(width).quality(quality).auto('format').url();
	const srcset = $derived(hasImage ? widths.map((w) => `${src(w)} ${w}w`).join(', ') : undefined);
	const fallbackSrc = $derived(hasImage ? src(widths[Math.min(2, widths.length - 1)]) : undefined);
	const objectPosition = $derived(
		position === null
			? undefined
			: (position ??
					(image?.hotspot ? `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%` : '50% 50%'))
	);

	let img = $state<HTMLImageElement>();
	let pending = $state(false);

	$effect(() => {
		const el = img;
		if (!el || !srcset) return;
		if (el.complete && el.naturalWidth > 0) {
			pending = false;
			return;
		}
		pending = true;
		const reveal = () => (pending = false);
		el.addEventListener('load', reveal);
		el.addEventListener('error', reveal);
		return () => {
			el.removeEventListener('load', reveal);
			el.removeEventListener('error', reveal);
		};
	});
</script>

<svelte:head>
	{#if priority && srcset}
		<!-- Same srcset/sizes as the <img>, so the browser reuses this fetch. -->
		<link rel="preload" as="image" imagesrcset={srcset} imagesizes={effectiveSizes} fetchpriority="high" />
	{/if}
</svelte:head>

{#if hasImage}
	<div
		class="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-cover {className}"
		style:background-image={image?.lqip ? `url('${image.lqip}')` : undefined}
		style:background-position={objectPosition}
	>
		<img
			bind:this={img}
			src={fallbackSrc}
			{srcset}
			sizes={effectiveSizes}
			{alt}
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : 'auto'}
			decoding="async"
			class="size-full object-cover {imgClass} transition-opacity duration-700 ease-out motion-reduce:transition-none"
			class:opacity-0={pending}
			style:object-position={objectPosition}
		/>
	</div>
{/if}
