import { stegaClean } from '@sanity/client/stega';
import type { SiteSeo } from '$lib/sanity/queries';

// Contact details come from Sanity → Site Settings (loaded once in the root
// layout as `page.data.siteSeo`). These are only fallbacks for a field left
// empty. Use siteInfo() rather than hard-coding a number or address anywhere.
export const OFFICE_PHONE = '(831) 566-8014';
export const OFFICE_EMAIL = 'adamfisherconstruction@gmail.com';
export const OFFICE_HOURS = 'Mon–Fri · 7am–4pm';
export const OFFICE_LOCATION = 'Aptos, California';
export const LICENSE_NUMBER = 'CA #839308';
export const FOUNDED_YEAR = 2003;

const PLATFORM_LABELS: Record<string, string> = {
	instagram: 'Instagram',
	facebook: 'Facebook',
	linkedin: 'LinkedIn',
	youtube: 'YouTube',
	tiktok: 'TikTok'
};

const clean = (value?: string | null) => (value ? stegaClean(value).trim() : '');

/** "tel:" link for a US number in any format, e.g. "831 566 8014" → tel:+18315668014. */
export function telHref(phone: string) {
	const digits = phone.replace(/\D/g, '');
	if (digits.length === 10) return `tel:+1${digits}`;
	if (digits.length === 11 && digits.startsWith('1')) return `tel:+${digits}`;
	return `tel:${digits}`;
}

/** Display a US number consistently: "8315668014" / "831 566 8014" → "(831) 566-8014". */
export function formatPhone(phone: string) {
	const digits = phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
	return digits.length === 10 ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}` : phone;
}

/** Shorten a spelled-out US state for tight spots: "Aptos, California" → "Aptos, CA". */
const STATE_ABBREVIATIONS: Record<string, string> = { california: 'CA', oregon: 'OR', nevada: 'NV', arizona: 'AZ', washington: 'WA' };
export function abbreviateState(location: string) {
	return location.replace(/,\s*([A-Za-z ]+)$/, (match, state: string) => {
		const code = STATE_ABBREVIATIONS[state.trim().toLowerCase()];
		return code ? `, ${code}` : match;
	});
}

export function siteInfo(site?: SiteSeo | null) {
	const phone = formatPhone(clean(site?.phone) || OFFICE_PHONE);
	const socials = (site?.socialLinks ?? [])
		.map((s) => ({ url: clean(s.url), label: PLATFORM_LABELS[clean(s.platform)] ?? 'Link' }))
		.filter((s) => s.url);
	return {
		phone,
		phoneHref: telHref(phone),
		email: clean(site?.email) || OFFICE_EMAIL,
		hours: clean(site?.hours) || OFFICE_HOURS,
		office: clean(site?.officeLocation) || OFFICE_LOCATION,
		license: clean(site?.licenseNumber) || LICENSE_NUMBER,
		founded: site?.foundedYear || FOUNDED_YEAR,
		socials
	};
}
