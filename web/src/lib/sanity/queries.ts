import { groq } from '@sanity/sveltekit';

// Image projection: the image plus Sanity's tiny blurred preview (a ~1KB
// base64 data URL), which <Photo> paints while the real file loads.
const IMG = `..., "lqip": asset->metadata.lqip`;

export const homePageQuery = groq`{
  "homePage": *[_id == "homePage"][0]{
    seo{title, description, image, noIndex},
    hero{..., photo{${IMG}}},
    featuredProject->{name, "slug": slug.current, heroPhoto{${IMG}}},
    companySection{
      eyebrow,
      statement,
      portraitImage{${IMG}},
      portraitCaption,
      points[]{_key, title, body},
      cta
    },
    approachSection{
      eyebrow,
      headline,
      description,
      backgroundImage{${IMG}},
      cta,
      steps[]{_key, label, title, body, highlighted}
    },
    expertiseSection{
      eyebrow,
      headline,
      description,
      services[]{_key, serviceKey, tabLabel, description, scopeItems, cta}
    },
    testimonials[]->{
      _id,
      quote,
      clientName,
      clientLocation,
      projectSummary,
      rating
    }
  },
  "siteSettings": *[_id == "siteSettings"][0]{
    phone,
    email,
    officeLocation,
    hours,
    licenseNumber,
    foundedYear,
    socialLinks[]{_key, platform, url}
  }
}`;

export const expertisePageQuery = groq`{
  "expertisePage": *[_id == "expertisePage"][0]{
    seo{title, description, image, noIndex},
    eyebrow,
    headline,
    description,
    cta,
    photo{${IMG}},
    overview{eyebrow, body},
    services[]{_key, serviceKey, category, navLabel, title, description, bullets},
    testimonials[]->{
      _id,
      quote,
      clientName,
      clientLocation,
      projectSummary,
      rating
    }
  }
}`;

export const projectsPageQuery = groq`{
  "projectsPage": *[_id == "projectsPage"][0]{
    seo{title, description, image, noIndex},
    eyebrow,
    headline,
    description,
    galleryPhotos[]{_key, photo{..., "aspectRatio": asset->metadata.dimensions.aspectRatio, "color": asset->metadata.palette.dominant.background}, caption, room, category}
  },
  "projects": *[_type == "project"] | order(_createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    category,
    scopeLabel,
    status,
    summary,
    location,
    heroPhoto{${IMG}}
  },
  "featuredProjectSlug": *[_id == "homePage"][0].featuredProject->slug.current
}`;

export const approachPageQuery = groq`{
  "approachPage": *[_id == "approachPage"][0]{
    seo{title, description, image, noIndex},
    eyebrow,
    headline,
    description,
    statement,
    backgroundImage{${IMG}},
    steps[]{_key, title, tagline, body, active},
    testimonials[]->{
      _id,
      quote,
      clientName,
      clientLocation,
      projectSummary,
      rating
    }
  },
  "siteSettings": *[_id == "siteSettings"][0]{foundedYear}
}`;

export const companyPageQuery = groq`{
  "companyPage": *[_id == "companyPage"][0]{
    seo{title, description, image, noIndex},
    eyebrow,
    headline,
    locationLabel,
    aboutStatement,
    aboutParagraphs,
    principles[]{_key, title, body},
    leaders[]{_key, name, role, showBio, bio, bioSecondary, basedIn, yearsInTrades, builds, photo{${IMG}}, bioPhoto{${IMG}}},
    teamHeadline,
    teamDescription,
    teamPhotos[]{_key, photo{${IMG}}, caption},
    values[]{_key, title, body}
  }
}`;

export const contactPageQuery = groq`{
  "contactPage": *[_id == "contactPage"][0]{
    seo{title, description, image, noIndex},
    eyebrow,
    headline,
    description,
    projectTypes,
    nextSteps[]{_key, title, body},
    contactPersonIntro
  },
  "siteSettings": *[_id == "siteSettings"][0]{
    phone,
    email,
    officeLocation,
    hours,
    serviceAreaLabel,
    licenseNumber
  },
  "contactPerson": *[_id == "companyPage"][0].leaders[0]{name, role, photo{${IMG}}}
}`;

export const projectQuery = groq`{
  "project": *[_type == "project" && slug.current == $slug][0]{
    seo{title, description, image, noIndex},
    _id,
    name,
    "slug": slug.current,
    category,
    scopeLabel,
    status,
    summary,
    location,
    size,
    duration,
    heroPhoto{${IMG}},
    challenge,
    solution,
    servicesProvided,
    gallery[]{_key, room, photo{${IMG}, "aspectRatio": asset->metadata.dimensions.aspectRatio}},
    beforePhoto,
    afterPhoto,
    testimonial
  }
}`;

// Site-wide SEO defaults + business details, loaded once in the root layout
// and read by the <Seo> component on every page.
export const siteSeoQuery = groq`*[_id == "siteSettings"][0]{
  seo{siteName, description, image},
  serviceAreas,
  phone,
  email,
  officeLocation,
  hours,
  licenseNumber,
  foundedYear,
  "socialLinks": socialLinks[]{platform, url},
  "socialUrls": socialLinks[].url,
  "fallbackImage": coalesce(*[_id == "homePage"][0].hero.photo, *[_id == "homePage"][0].featuredProject->heroPhoto),
  // Same person/photo as the Contact page (first leader) — used in the drawer's sent state.
  "contactPerson": *[_id == "companyPage"][0].leaders[0]{name, photo{..., "lqip": asset->metadata.lqip}}
}`;

export interface SanityImage {
	asset?: { _ref: string; _type: 'reference' };
	hotspot?: { x: number; y: number; height: number; width: number };
	crop?: { top: number; bottom: number; left: number; right: number };
	alt?: string;
	/** Tiny blurred preview (base64 data URL), when the query asks for it. */
	lqip?: string;
}

export interface SeoFields {
	title?: string;
	description?: string;
	image?: SanityImage;
	noIndex?: boolean;
}

export interface SiteSeo {
	seo?: { siteName?: string; description?: string; image?: SanityImage };
	serviceAreas?: string[];
	phone?: string;
	email?: string;
	officeLocation?: string;
	hours?: string;
	licenseNumber?: string;
	foundedYear?: number;
	socialLinks?: { platform?: string; url?: string }[];
	socialUrls?: string[];
	fallbackImage?: SanityImage;
	contactPerson?: { name?: string; photo?: SanityImage };
}

export interface CtaButton {
	label: string;
	actionType: 'link' | 'drawer';
	href?: string;
}

export interface HeroSection {
	headline: string;
	subheadline: string;
	cta: CtaButton;
	/** Optional; the hero falls back to the featured project's photo. */
	photo?: SanityImage & { lqip?: string };
}

export interface FeaturedProject {
	name: string;
	slug: string;
	/** `lqip` is Sanity's tiny blurred preview (a base64 data URL, ~1KB). */
	heroPhoto: SanityImage & { lqip?: string };
}

export interface CompanyPoint {
	_key: string;
	title: string;
	body: string;
}

export interface CompanyTeaserSection {
	eyebrow: string;
	statement: string;
	portraitImage: SanityImage;
	portraitCaption: { name: string; role: string };
	points: CompanyPoint[];
	cta: CtaButton;
}

export interface ApproachStep {
	_key: string;
	label: string;
	title: string;
	body: string;
	highlighted?: boolean;
}

export interface ApproachTeaserSection {
	eyebrow: string;
	headline: string;
	description: string;
	backgroundImage: SanityImage;
	cta: CtaButton;
	steps: ApproachStep[];
}

export type ServiceKey =
	| 'new-construction'
	| 'additions-adus'
	| 'renovations-remodels'
	| 'windows-siding'
	| 'decks-outdoor-living'
	| 'general-contracting';

export interface ExpertiseTab {
	_key: string;
	serviceKey: ServiceKey;
	tabLabel: string;
	description?: string;
	scopeItems?: string[];
	cta?: CtaButton;
}

export interface ExpertiseTeaserSection {
	eyebrow: string;
	headline: string;
	description: string;
	services: ExpertiseTab[];
}

export interface Testimonial {
	_id: string;
	quote: string;
	clientName: string;
	clientLocation?: string;
	projectSummary?: string;
	rating: number;
}

export interface HomePage {
	seo?: SeoFields;
	hero: HeroSection;
	featuredProject: FeaturedProject | null;
	companySection: CompanyTeaserSection;
	approachSection: ApproachTeaserSection;
	expertiseSection: ExpertiseTeaserSection;
	testimonials: Testimonial[];
}

export interface SocialLink {
	_key: string;
	platform: string;
	url: string;
}

export interface SiteSettings {
	phone: string;
	email: string;
	officeLocation: string;
	hours?: string;
	serviceAreaLabel?: string;
	licenseNumber: string;
	foundedYear: number;
	socialLinks?: SocialLink[];
}

export interface HomePageQueryResult {
	homePage: HomePage | null;
	siteSettings: SiteSettings | null;
}

export interface ExpertiseServiceTile {
	_key: string;
	serviceKey: ServiceKey;
	category: string;
	navLabel?: string;
	title: string;
	description: string;
	bullets: string[];
}

export interface ExpertisePage {
	seo?: SeoFields;
	eyebrow: string;
	headline: string;
	description: string;
	cta: CtaButton;
	photo: SanityImage;
	overview: { eyebrow: string; body: string };
	services: ExpertiseServiceTile[];
	/** "Trusted by local homeowners" slider above the footer (empty hides it). */
	testimonials?: Testimonial[];
}

export interface ExpertisePageQueryResult {
	expertisePage: ExpertisePage | null;
}

export type ProjectCategory =
	| 'new-construction'
	| 'additions-adus'
	| 'remodels'
	| 'structural-exterior'
	| 'decks-outdoor'
	| 'interiors';

export const PROJECT_CATEGORIES: { label: string; value: ProjectCategory }[] = [
	{ label: 'New construction', value: 'new-construction' },
	{ label: 'Additions + ADUs', value: 'additions-adus' },
	{ label: 'Remodels', value: 'remodels' },
	{ label: 'Structural + exterior', value: 'structural-exterior' },
	{ label: 'Decks + outdoor', value: 'decks-outdoor' },
	{ label: 'Interiors', value: 'interiors' }
];

/** Status filters, the only tabs on the /projects grid for now. */
export type ProjectStatus = 'in-progress' | 'completed';

export const PROJECT_STATUSES: { label: string; value: ProjectStatus }[] = [
	{ label: 'Completed', value: 'completed' },
	{ label: 'In progress', value: 'in-progress' }
];

export interface GalleryPhoto {
	_key: string;
	room: string;
	photo?: SanityImage & { aspectRatio?: number };
}

export interface ProjectTestimonial {
	quote: string;
	homeownerName: string;
	locationLine: string;
}

export interface ProjectSummary {
	_id: string;
	name: string;
	slug: string;
	category: ProjectCategory;
	scopeLabel: string;
	status: string;
	summary: string;
	location: string;
	heroPhoto: SanityImage;
}

export interface Project extends ProjectSummary {
	seo?: SeoFields;
	size?: string;
	duration?: string;
	challenge?: string;
	solution?: string;
	servicesProvided?: string[];
	gallery: GalleryPhoto[];
	beforePhoto?: SanityImage;
	afterPhoto?: SanityImage;
	testimonial?: ProjectTestimonial;
}

export interface GridPhoto {
	_key: string;
	/** `color` is the photo's dominant colour, painted while it loads (cheaper
	 *  than a blurred `lqip` preview across hundreds of grid photos). */
	photo: SanityImage & { aspectRatio?: number; color?: string };
	caption?: string;
	/** Short tag shown next to the caption, e.g. "Bath". */
	room?: string;
	category: ProjectCategory | ProjectStatus;
}

export interface ProjectsPage {
	seo?: SeoFields;
	eyebrow: string;
	headline: string;
	description: string;
	galleryPhotos: GridPhoto[];
}

export interface ProjectsPageQueryResult {
	projectsPage: ProjectsPage | null;
	projects: ProjectSummary[];
	featuredProjectSlug: string | null;
}

export interface ProjectQueryResult {
	project: Project | null;
}

export interface ApproachPageStep {
	_key: string;
	title: string;
	tagline: string;
	body: string;
	active?: boolean;
}

export interface ApproachPage {
	seo?: SeoFields;
	eyebrow: string;
	headline: string;
	description: string;
	statement: string;
	backgroundImage: SanityImage;
	steps: ApproachPageStep[];
	testimonials: Testimonial[];
}

export interface ApproachPageQueryResult {
	approachPage: ApproachPage | null;
	siteSettings: Pick<SiteSettings, 'foundedYear'> | null;
}

export interface CompanyPrinciple {
	_key: string;
	title: string;
	body: string;
}

export interface CompanyLeader {
	_key: string;
	name: string;
	role: string;
	/** `false` hides the bio text and "Read bio" (missing counts as shown). */
	showBio?: boolean;
	bio?: string;
	bioSecondary?: string;
	basedIn?: string;
	yearsInTrades?: string;
	builds?: string;
	photo?: SanityImage;
	/** Casual photo for the bio popup; falls back to `photo`. */
	bioPhoto?: SanityImage;
}

export interface CompanyTeamPhoto {
	_key: string;
	photo: SanityImage;
	caption?: string;
}

export interface CompanyValue {
	_key: string;
	title: string;
	body: string;
}

export interface CompanyPage {
	seo?: SeoFields;
	eyebrow: string;
	headline: string;
	locationLabel: string;
	aboutStatement: string;
	aboutParagraphs: string[];
	principles: CompanyPrinciple[];
	leaders: CompanyLeader[];
	teamHeadline: string;
	teamDescription: string;
	teamPhotos: CompanyTeamPhoto[];
	values: CompanyValue[];
}

export interface CompanyPageQueryResult {
	companyPage: CompanyPage | null;
}

export interface ContactNextStep {
	_key: string;
	title: string;
	body: string;
}

export interface ContactPage {
	seo?: SeoFields;
	eyebrow: string;
	headline: string;
	description: string;
	projectTypes: string[];
	nextSteps: ContactNextStep[];
	contactPersonIntro: string;
}

export interface ContactPerson {
	name: string;
	role: string;
	photo?: SanityImage;
}

export interface ContactPageQueryResult {
	contactPage: ContactPage | null;
	siteSettings: Omit<SiteSettings, 'foundedYear' | 'socialLinks'> | null;
	contactPerson: ContactPerson | null;
}
