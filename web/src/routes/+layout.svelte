<script lang="ts">
	import './layout.css';
	import 'lenis/dist/lenis.css';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import Lenis from 'lenis';
	import gsap from 'gsap';
	import ScrollTrigger from 'gsap/ScrollTrigger';
	import { smoothScroll } from '$lib/smoothScroll';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();

	// SvelteKit scrolls the window to the top on a new page, but Lenis keeps its
	// own scroll position and puts it straight back -- so following a link from
	// far down one page landed you just as far down the next (e.g. /approach
	// opening on step 2). Reset Lenis to match after each navigation:
	// - back/forward: sync to wherever the browser restored the scroll
	// - links to an element on the page (#id): leave SvelteKit's scroll alone
	// - everything else: top of the new page. Pages with their own deep links
	//   (/approach#step) jump after this, a frame later.
	afterNavigate(({ type, to }) => {
		const lenis = smoothScroll.lenis;
		if (!lenis || type === 'enter') return;
		if (type === 'popstate') {
			lenis.scrollTo(window.scrollY, { immediate: true, force: true });
			return;
		}
		const id = to?.url.hash.slice(1);
		if (id && document.getElementById(decodeURIComponent(id))) return;
		lenis.scrollTo(0, { immediate: true, force: true });
	});

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		// Lenis owns the actual scroll; every ScrollTrigger on the site (parallax
		// cards, highlight-marker reveals, the approach ruler, etc.) needs to hear
		// about it on every smoothed tick, not just native scroll events.
		const lenis = new Lenis();
		lenis.on('scroll', ScrollTrigger.update);
		smoothScroll.lenis = lenis;

		function raf(time: number) {
			lenis.raf(time * 1000);
		}
		gsap.ticker.add(raf);
		// Lenis already smooths motion -- GSAP's own lag-smoothing on top of that
		// fights it after a stalled frame (e.g. a tab coming back into focus).
		gsap.ticker.lagSmoothing(0);

		return () => {
			gsap.ticker.remove(raf);
			lenis.destroy();
			smoothScroll.lenis = null;
		};
	});
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="shortcut icon" href="/favicon.ico" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<meta name="apple-mobile-web-app-title" content="Adam Fisher" />
	<link rel="manifest" href="/site.webmanifest" />
</svelte:head>

{@render children()}
