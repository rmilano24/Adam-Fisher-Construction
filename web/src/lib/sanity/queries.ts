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
