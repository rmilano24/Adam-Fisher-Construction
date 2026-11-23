<script lang="ts">
	import './layout.css';
	import 'lenis/dist/lenis.css';
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import gsap from 'gsap';
	import ScrollTrigger from 'gsap/ScrollTrigger';
	import { smoothScroll } from '$lib/smoothScroll';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();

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
	<!-- Fallback only -- every route sets its own <title>/description once its
	     Sanity data loads, which (being later in the head) wins in the browser. -->
	<title>Adam Fisher Construction</title>
	<meta
		name="description"
		content="Adam Fisher Construction is a residential general contractor building and remodeling homes on the Central Coast."
	/>
	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="shortcut icon" href="/favicon.ico" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<meta name="apple-mobile-web-app-title" content="Adam Fisher" />
	<link rel="manifest" href="/site.webmanifest" />
</svelte:head>

{@render children()}
