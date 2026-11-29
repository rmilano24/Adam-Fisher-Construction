<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { useQuery } from '@sanity/sveltekit';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Company from '$lib/components/Company.svelte';
	import Approach from '$lib/components/Approach.svelte';
	import Expertise from '$lib/components/Expertise.svelte';
	import Testimonial from '$lib/components/Testimonial.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import type { HomePageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<HomePageQueryResult>(data));
	const result = $derived($query.data);
	const homePage = $derived(result?.homePage);
	const siteSettings = $derived(result?.siteSettings);
	const featuredProject = $derived(homePage?.featuredProject);
</script>

<Seo
	seo={homePage?.seo}
	description={homePage ? `${homePage.hero.headline} — ${homePage.hero.subheadline}` : undefined}
	localBusiness
/>

<BlueprintFrame>
	<Nav />
	{#if homePage}
		<Hero hero={homePage.hero} {siteSettings} {featuredProject} />
		<Company section={homePage.companySection} />
		<Approach section={homePage.approachSection} />
		<Expertise section={homePage.expertiseSection} />
		<Testimonial testimonials={homePage.testimonials} />
	{/if}
	<Footer />
</BlueprintFrame>
