<script lang="ts">
	import { page } from '$app/state';
	import { stegaClean } from '@sanity/client/stega';
	import { urlFor } from '$lib/sanity/image';
	import type { SanityImage, SeoFields, SiteSeo } from '$lib/sanity/queries';
	import { siteInfo } from '$lib/contactInfo';

	/**
	 * Search + social tags for a page. Each value resolves, first match wins:
	 *   1. the page's SEO tab in Sanity (`seo`)
	 *   2. the page's own content (`title`, `description`, `image` props)
	 *   3. Site Settings → SEO defaults (loaded once in the root layout)
	 *
	 * `localBusiness` adds GeneralContractor structured data (who Adam is,
	 * where he works, how to reach him) -- used on the homepage and contact page.
	 */
	let {
		seo,
		title,
		description,
		image,
		type = 'website',
		localBusiness = false
	}: {
		seo?: SeoFields | null;
		/** The page's short name, e.g. "Projects" -- becomes "Projects | <site name>". */
		title?: string;
		description?: string;
		image?: SanityImage | null;
		type?: 'website' | 'article';
		localBusiness?: boolean;
	} = $props();

	const site = $derived((page.data.siteSeo ?? {}) as SiteSeo);
	const contact = $derived(siteInfo(site));
	const siteUrl = $derived((page.data.siteUrl as string | undefined) ?? page.url.origin);
	const siteName = $derived(clean(site.seo?.siteName) || 'Adam Fisher Construction');

	// Visual Editing hides invisible markers in strings during preview; they
	// must never reach <title> or <meta>.
	function clean(value: string | null | undefined) {
		return value ? stegaClean(value).trim() : '';
	}

	const fullTitle = $derived(
		clean(seo?.title) || (clean(title) ? `${clean(title)} | ${siteName}` : siteName)
	);
	const metaDescription = $derived(
		clean(seo?.description) || clean(description) || clean(site.seo?.description)
	);
	const canonical = $derived(`${siteUrl}${page.url.pathname === '/' ? '/' : page.url.pathname}`);

	const shareImage = $derived.by(() => {
		const source = [seo?.image, image, site.seo?.image, site.fallbackImage].find((img) => img?.asset);
		if (!source) return null;
		return {
			url: urlFor(source).width(1200).height(630).fit('crop').format('jpg').quality(80).url(),
			alt: clean(source.alt) || fullTitle
		};
	});

	const noIndex = $derived(!!seo?.noIndex);

	const structuredData = $derived.by(() => {
		if (!localBusiness) return null;
		const areas = (site.serviceAreas ?? []).map(clean).filter(Boolean);
		const license = clean(site.licenseNumber).replace(/^CA\s*#?\s*/i, '');
		return [
			{
				'@context': 'https://schema.org',
				'@type': 'GeneralContractor',
				'@id': `${siteUrl}/#business`,
				name: siteName,
				url: `${siteUrl}/`,
				description: clean(site.seo?.description) || metaDescription,
				telephone: `+1-${contact.phone.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`,
				email: contact.email,
				...(shareImage ? { image: shareImage.url } : {}),
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Aptos',
					addressRegion: 'CA',
					postalCode: '95003',
					addressCountry: 'US'
				},
				geo: { '@type': 'GeoCoordinates', latitude: 36.9772, longitude: -121.8994 },
				...(areas.length
					? { areaServed: areas.map((name) => ({ '@type': 'Place', name: `${name}, CA` })) }
					: {}),
				openingHoursSpecification: {
					'@type': 'OpeningHoursSpecification',
					dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
					opens: '07:00',
					closes: '16:00'
				},
				...(site.foundedYear ? { foundingDate: String(site.foundedYear) } : {}),
				founder: { '@type': 'Person', name: 'Adam Fisher', jobTitle: 'Owner & General Contractor' },
				...(license
					? {
							hasCredential: {
								'@type': 'EducationalOccupationalCredential',
								credentialCategory: 'license',
								name: `California Contractor License #${license}`,
								recognizedBy: {
									'@type': 'GovernmentOrganization',
									name: 'Contractors State License Board'
								}
							}
						}
					: {}),
				knowsAbout: [
					'Custom home building',
					'Home remodeling',
					'Kitchen and bathroom remodels',
					'Home additions',
					'Accessory dwelling units (ADUs)',
					'Decks and outdoor living',
					'Window and siding replacement',
					'General contracting'
				],
				...(site.socialUrls?.length ? { sameAs: site.socialUrls } : {})
			},
			{
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				'@id': `${siteUrl}/#website`,
				name: siteName,
				url: `${siteUrl}/`,
				publisher: { '@id': `${siteUrl}/#business` }
			}
		];
	});

	// JSON-LD goes in via {@html}; escape "<" so content can't close the tag.
	const jsonLd = $derived(
		structuredData ? JSON.stringify(structuredData).replace(/</g, '\\u003c') : null
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	{#if metaDescription}
		<meta name="description" content={metaDescription} />
	{/if}
	<link rel="canonical" href={canonical} />
	{#if noIndex}
		<meta name="robots" content="noindex, follow" />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={fullTitle} />
	{#if metaDescription}
		<meta property="og:description" content={metaDescription} />
	{/if}
	{#if shareImage}
		<meta property="og:image" content={shareImage.url} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content={shareImage.alt} />
	{/if}

	<meta name="twitter:card" content={shareImage ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={fullTitle} />
	{#if metaDescription}
		<meta name="twitter:description" content={metaDescription} />
	{/if}
	{#if shareImage}
		<meta name="twitter:image" content={shareImage.url} />
		<meta name="twitter:image:alt" content={shareImage.alt} />
	{/if}

	{#if jsonLd}
		{@html `<script type="application/ld+json">${jsonLd}</script>`}
	{/if}
</svelte:head>
