/** Drafts and sample content are visible only in the local dev server, never in a build. */
export const SHOW_DRAFTS: boolean = import.meta.env.DEV;

/** Third-party/self-hosted endpoint that accepts enquiries (POST, JSON). Unset = no live form. */
export const ENQUIRY_ENDPOINT: string | null = import.meta.env.PUBLIC_ENQUIRY_ENDPOINT || null;

/** Local mock served by src/integrations/dev-enquiry.ts during `astro dev` only. */
export const DEV_ENQUIRY_ENDPOINT = '/__dev/richiesta';
