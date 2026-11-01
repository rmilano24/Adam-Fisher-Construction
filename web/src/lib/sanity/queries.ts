import { groq } from '@sanity/sveltekit';

export const homePageQuery = groq`{
  "homePage": *[_id == "homePage"][0]{
    hero,
    companySection{
      eyebrow,
      statement,
      portraitImage,
      portraitCaption,
      points[]{_key, title, body},
      cta
    },
    approachSection{
      eyebrow,
      headline,
      description,
      backgroundImage,
      cta,
      steps[]{_key, label, title, body, highlighted}
    },
    expertiseSection{
      eyebrow,
      headline,
      description,
      services[]{_key, serviceKey, tabLabel, description, scopeItems, cta, expanded}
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
    eyebrow,
    headline,
    description,
    cta,
    photo,
    overview{eyebrow, body},
    services[]{_key, serviceKey, category, navLabel, title, description, bullets}
  }
}`;

export const projectsPageQuery = groq`{
  "projectsPage": *[_id == "projectsPage"][0]{
    eyebrow,
    headline,
    description,
    galleryPhotos[]{_key, photo{..., "aspectRatio": asset->metadata.dimensions.aspectRatio}, caption, category}
  },
  "projects": *[_type == "project"] | order(featured desc, _createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    category,
    scopeLabel,
    status,
    summary,
    featured,
    location,
    heroPhoto
  }
}`;

export const projectQuery = groq`{
  "project": *[_type == "project" && slug.current == $slug][0]{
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
    heroPhoto,
    challenge,
    solution,
    servicesProvided,
    gallery[]{_key, room, photo{..., "aspectRatio": asset->metadata.dimensions.aspectRatio}},
    beforePhoto,
    afterPhoto,
    testimonial
  }
}`;

export interface SanityImage {
	asset?: { _ref: string; _type: 'reference' };
	hotspot?: { x: number; y: number; height: number; width: number };
	crop?: { top: number; bottom: number; left: number; right: number };
	alt?: string;
}

export interface CtaButton {
	label: string;
	actionType: 'link' | 'drawer';
	href?: string;
}

export interface HeroSection {
	headline: string;
	subheadline: string;
	backgroundImage: SanityImage;
	cta: CtaButton;
	featuredProject: { eyebrow: string; title: string; href: string };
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
	expanded?: boolean;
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
	hero: HeroSection;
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
	eyebrow: string;
	headline: string;
	description: string;
	cta: CtaButton;
	photo: SanityImage;
	overview: { eyebrow: string; body: string };
	services: ExpertiseServiceTile[];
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
	featured?: boolean;
	location: string;
	heroPhoto: SanityImage;
}

export interface Project extends ProjectSummary {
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
	photo: SanityImage & { aspectRatio?: number };
	caption?: string;
	category: ProjectCategory;
}

export interface ProjectsPage {
	eyebrow: string;
	headline: string;
	description: string;
	galleryPhotos: GridPhoto[];
}

export interface ProjectsPageQueryResult {
	projectsPage: ProjectsPage | null;
	projects: ProjectSummary[];
}

export interface ProjectQueryResult {
	project: Project | null;
}
