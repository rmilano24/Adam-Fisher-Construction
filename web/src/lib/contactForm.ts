// Submits the project inquiry forms (the "Let's talk" drawer and the /contact
// page) to Netlify Forms. The form is registered by static/__forms.html —
// keep its field names in sync with this file.
//
// Two things matter here:
// - POST to /__forms.html, not to a page route. A POST to a page goes to the
//   SvelteKit function instead of Netlify Forms and the submission is lost.
// - Send multipart/form-data (a FormData body, no Content-Type header) so the
//   attachment survives. URL-encoding would silently drop the file.
//
// Submissions only work on Netlify (live site or deploy previews), not in
// `vite dev`.

export const FORM_NAME = 'contact';
const ENDPOINT = '/__forms.html';

/** Netlify Forms rejects uploads over 8 MB. */
export const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024;

export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface ContactSubmission {
	name: string;
	phone?: string;
	email?: string;
	location?: string;
	projectType?: string;
	message?: string;
	attachment?: File;
	/** Which form sent it, e.g. "drawer" or "contact-page". */
	source: string;
	/** Honeypot value — real visitors never fill it in. */
	botField?: string;
}

export function attachmentTooLarge(file: File | undefined): boolean {
	return !!file && file.size > MAX_ATTACHMENT_BYTES;
}

/** Resolves true on success, false on any failure. */
export async function submitContactForm(submission: ContactSubmission): Promise<boolean> {
	// A filled honeypot means a bot: report success without sending anything.
	if (submission.botField) return true;

	const body = new FormData();
	body.append('form-name', FORM_NAME);
	body.append('name', submission.name);
	body.append('phone', submission.phone ?? '');
	body.append('email', submission.email ?? '');
	body.append('location', submission.location ?? '');
	body.append('project-type', submission.projectType ?? '');
	body.append('message', submission.message ?? '');
	body.append('source', submission.source);
	if (submission.attachment) body.append('attachment', submission.attachment);

	try {
		const res = await fetch(ENDPOINT, { method: 'POST', body });
		return res.ok;
	} catch {
		return false;
	}
}
