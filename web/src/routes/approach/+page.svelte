<script lang="ts">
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

<svelte:head>
	{#if approachPage}
		<title>{approachPage.headline} | Adam Fisher Construction</title>
		<meta name="description" content={approachPage.description} />
	{/if}
</svelte:head>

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
