<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { useQuery } from '@sanity/sveltekit';
	import BlueprintFrame from '$lib/components/BlueprintFrame.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ApproachStage from '$lib/components/approach/ApproachStage.svelte';
	import type { ApproachPageQueryResult } from '$lib/sanity/queries';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const query = $derived(useQuery<ApproachPageQueryResult>(data));
	const result = $derived($query.data);
	const approachPage = $derived(result?.approachPage);
	const steps = $derived(approachPage?.steps ?? []);
</script>

<Seo
	seo={approachPage?.seo}
	title={approachPage?.headline}
	description={approachPage?.description}
	image={approachPage?.backgroundImage}
/>

<BlueprintFrame>
	{#if approachPage}
		<ApproachStage {steps}>
			{#snippet header()}
				<Nav current="approach" />
			{/snippet}
		</ApproachStage>
	{:else}
		<Nav current="approach" />
	{/if}

	<Footer />
</BlueprintFrame>
