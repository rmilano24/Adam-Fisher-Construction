import { env } from '$env/dynamic/public';
import { groq } from '@sanity/sveltekit';
import { client } from '$lib/sanity/client';
import { APPROACH_STEP_SLUGS } from '$lib/approachSteps';
import { siteInfo } from '$lib/contactInfo';
import type { RequestHandler } from './$types';

// /llms.txt (https://llmstxt.org): a plain-markdown summary of the business for
// AI assistants and answer engines. Built from Sanity on request (cached an
// hour) so new projects and copy edits flow through. Only states facts the
// site itself states -- placeholder bios and unfinished fields are skipped.

const llmsQuery = groq`{
  "site": *[_id == "siteSettings"][0]{licenseNumber, foundedYear, serviceAreas, phone, email, hours, officeLocation, "description": seo.description},
  "home": *[_id == "homePage"][0]{"testimonials": testimonials[]->{quote, clientName, clientLocation, projectSummary}},
  "expertise": *[_id == "expertisePage"][0]{"services": services[]{serviceKey, title, description, bullets}},
  "approach": *[_id == "approachPage"][0]{description, "steps": steps[]{title, tagline, body}},
  "company": *[_id == "companyPage"][0]{aboutStatement, aboutParagraphs, "leaders": leaders[showBio != false]{name, role, bio}, "values": values[]{title, body}},
  "contact": *[_id == "contactPage"][0]{description},
  "projects": *[_type == "project" && defined(slug.current) && seo.noIndex != true] | order(_createdAt desc){
    name, "slug": slug.current, location, scopeLabel, status, summary, size, servicesProvided
  }
}`;

type Data = {
	site?: {
		licenseNumber?: string;
		foundedYear?: number;
		serviceAreas?: string[];
		phone?: string;
		email?: string;
		hours?: string;
		officeLocation?: string;
		description?: string;
	};
	home?: { testimonials?: { quote?: string; clientName?: string; clientLocation?: string; projectSummary?: string }[] };
	expertise?: { services?: { serviceKey: string; title: string; description?: string; bullets?: string[] }[] };
	approach?: { description?: string; steps?: { title: string; tagline?: string; body?: string }[] };
	company?: {
		aboutStatement?: string;
		aboutParagraphs?: string[];
		leaders?: { name: string; role?: string; bio?: string }[];
		values?: { title: string; body?: string }[];
	};
	contact?: { description?: string };
	projects?: {
		name: string;
		slug: string;
		location?: string;
		scopeLabel?: string;
		status?: string;
		summary?: string;
		size?: string;
		servicesProvided?: string[];
	}[];
};

// Skip unfinished CMS text: empty, bracketed placeholders, "bio goes here", "test".
const isReal = (text?: string | null): text is string =>
	!!text && text.trim().length > 3 && !/^\[.*\]$/.test(text.trim()) && !/goes here|lorem ipsum|^test$/i.test(text.trim());

// Tidy stray trailing junk seen in CMS copy (e.g. "communities.f", "County. Test").
const tidy = (text: string) => text.trim().replace(/\.\s*(test|[a-z])$/i, '.');

// "SECOND-STORY ADDITIONS" → "Second-story additions"; keeps ADU/ADUs.
const sentenceCase = (text: string) => {
	const lower = text.toLowerCase().replace(/\badus\b/g, 'ADUs').replace(/\badu\b/g, 'ADU');
	return lower.charAt(0).toUpperCase() + lower.slice(1);
};

const titleCase = (text: string) =>
	text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\+/g, '+');

export const GET: RequestHandler = async ({ url, setHeaders }) => {
	const siteUrl = (env.PUBLIC_SITE_URL || url.origin).replace(/\/$/, '');
	const d = await client.withConfig({ stega: false }).fetch<Data>(llmsQuery);

	const contact = siteInfo(d.site);
	const OFFICE_PHONE = contact.phone;
	const OFFICE_EMAIL = contact.email;
	const OFFICE_HOURS = contact.hours;
	const license = (d.site?.licenseNumber ?? '').replace(/^CA\s*#?\s*/i, '');
	const founded = d.site?.foundedYear;
	// Rounded down to the nearest 5 so it matches the site's own "more than 20 years".
	const years = founded ? Math.floor((new Date().getFullYear() - founded) / 5) * 5 : undefined;
	const areas = (d.site?.serviceAreas ?? []).filter(isReal);
	const townList = areas.filter((a) => !/county/i.test(a) && !/^aptos$/i.test(a));
	const services = (d.expertise?.services ?? []).filter((s) => isReal(s.title));
	const steps = (d.approach?.steps ?? []).filter((s) => isReal(s.title));
	const leaders = (d.company?.leaders ?? []).filter((l) => isReal(l.name) && isReal(l.bio));
	const owner = leaders[0];
	const projects = d.projects ?? [];
	const testimonials = (d.home?.testimonials ?? []).filter((t) => isReal(t.quote) && isReal(t.clientName));
	const summary = isReal(d.site?.description)
		? tidy(d.site.description)
		: 'Licensed residential general contractor in Aptos, California, serving Santa Cruz County.';

	const lines: string[] = [];
	const push = (...l: string[]) => lines.push(...l);

	push(`# Adam Fisher Construction`, '', `> ${summary}`, '');
	if (isReal(d.company?.aboutStatement)) push(tidy(d.company.aboutStatement), '');

	push(`## Key facts`, '');
	push(`- **Business:** Residential general contractor (custom homes, remodels, additions, ADUs, decks, windows and siding)`);
	push(`- **Based in:** Aptos, California 95003 (Santa Cruz County)`);
	if (owner) push(`- **Owner:** ${owner.name}, owner and primary contractor — personally involved on every project`);
	if (license) push(`- **License:** California Contractor License #${license} (Contractors State License Board)`);
	if (founded) push(`- **In business since:** ${founded}${years && years > 1 ? ` (${years}+ years)` : ''}`);
	if (areas.length) push(`- **Service area:** ${areas.join(', ')}`);
	push(`- **Phone:** ${OFFICE_PHONE}`);
	push(`- **Email:** ${OFFICE_EMAIL}`);
	push(`- **Hours:** ${OFFICE_HOURS.replace(' · ', ', ')}`);
	push(`- **Website:** ${siteUrl}/`, '');

	if (services.length) {
		push(`## Services`, '');
		for (const s of services) {
			const specifics = (s.bullets ?? []).filter(isReal).map(sentenceCase);
			push(`### [${s.title}](${siteUrl}/expertise#${s.serviceKey})`, '');
			if (isReal(s.description)) push(tidy(s.description), '');
			if (specifics.length) push(...specifics.map((b) => `- ${b}`), '');
		}
	}

	if (steps.length) {
		push(`## How a project works`, '');
		if (isReal(d.approach?.description)) push(tidy(d.approach.description), '');
		steps.forEach((step, i) => {
			const slug = APPROACH_STEP_SLUGS[i];
			const href = `${siteUrl}/approach${i > 0 && slug ? `#${slug}` : ''}`;
			const detail = isReal(step.body) ? tidy(step.body) : isReal(step.tagline) ? tidy(step.tagline) : '';
			push(`${i + 1}. [${step.title}](${href})${detail ? `: ${detail}` : ''}`);
		});
		push('');
	}

	if (projects.length) {
		push(`## Projects`, '');
		for (const p of projects) {
			const meta = [p.location, p.scopeLabel, p.size, p.status].filter(isReal).join(' · ');
			push(`- [${p.name}](${siteUrl}/projects/${p.slug})${meta ? ` — ${meta}` : ''}${isReal(p.summary) ? `. ${tidy(p.summary)}` : ''}`);
		}
		push('', `See all projects: ${siteUrl}/projects`, '');
	}

	const about = (d.company?.aboutParagraphs ?? []).filter(isReal);
	const values = (d.company?.values ?? []).filter((v) => isReal(v.title) && isReal(v.body));
	if (about.length || values.length || leaders.length) {
		push(`## About`, '');
		about.forEach((p) => push(tidy(p), ''));
		if (leaders.length) push(...leaders.map((l) => `- **${l.name}**${isReal(l.role) ? ` (${sentenceCase(l.role)})` : ''}: ${tidy(l.bio!)}`), '');
		if (values.length) push(`Values:`, '', ...values.map((v) => `- **${v.title}:** ${tidy(v.body!)}`), '');
	}

	if (testimonials.length) {
		push(`## What clients say`, '');
		for (const t of testimonials) {
			const who = [t.clientName, t.clientLocation].filter(Boolean).join(', ');
			const what = isReal(t.projectSummary) ? ` (${t.projectSummary!.toLowerCase()})` : '';
			push(`> "${t.quote!.trim()}" — ${who}${what}`, '');
		}
	}

	// Direct answers to common questions -- each built only from the facts above.
	const has = (key: string) => services.some((s) => s.serviceKey === key);
	push(`## Frequently asked questions`, '');
	const faq: [string, string][] = [];
	faq.push([
		'Who is a licensed general contractor in Aptos, CA?',
		`Adam Fisher Construction is an Aptos-based residential general contractor${license ? ` (California License #${license})` : ''}${founded ? `, in business since ${founded}` : ''}. Call ${OFFICE_PHONE} or visit ${siteUrl}/contact.`
	]);
	if (areas.length)
		faq.push([
			'What areas does Adam Fisher Construction serve?',
			`Aptos and nearby Santa Cruz County communities, including ${townList.slice(0, -1).join(', ')}${townList.length > 1 ? ` and ${townList.at(-1)}` : townList[0] ?? ''}.`
		]);
	if (services.length)
		faq.push([
			'What kinds of projects does Adam Fisher Construction take on?',
			`${services.map((s) => s.title).join('; ')}. Projects range from a single deck or room remodel to a complete custom home.`
		]);
	if (has('additions-adus'))
		faq.push([
			'Does Adam Fisher Construction build ADUs in Santa Cruz County?',
			'Yes — detached ADUs, in-law suites and second-story additions, designed to match the existing home.'
		]);
	if (steps.some((s) => /permit/i.test(s.title)))
		faq.push([
			'Do they handle permits?',
			'Yes. Permitting is part of every project: submittals, corrections and inspections are handled for the homeowner.'
		]);
	if (owner)
		faq.push([
			'Who will I work with?',
			`${owner.name} — the owner and primary contractor — is personally involved from the first site walk to the final walkthrough.`
		]);
	faq.push([
		'How do I start a project or get an estimate?',
		`${isReal(d.contact?.description) ? tidy(d.contact.description) + ' ' : ''}Call ${OFFICE_PHONE}, email ${OFFICE_EMAIL}, or send project details at ${siteUrl}/contact.`
	]);
	for (const [q, a] of faq) push(`### ${q}`, '', a, '');

	push(`## Pages`, '');
	push(
		`- [Home](${siteUrl}/): Overview of services, approach and featured work`,
		`- [Expertise](${siteUrl}/expertise): All services in detail`,
		`- [Projects](${siteUrl}/projects): Portfolio of completed and in-progress work`,
		`- [Approach](${siteUrl}/approach): The six-step process from vision to walkthrough`,
		`- [Company](${siteUrl}/company): About Adam Fisher and the team`,
		`- [Contact](${siteUrl}/contact): Start a project`,
		'',
		`## Optional`,
		'',
		`- [Sitemap](${siteUrl}/sitemap.xml): Every page and project`,
		''
	);

	setHeaders({ 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
	return new Response(lines.join('\n'));
};
