/**
 * Site photography that is not tied to a single project (homepage hero, service pages).
 *
 * Only the company's own photos, with permission from the client where a home is recognisable.
 * Never stock or generated images. Put files in public/foto/ and set `status: 'approved'`.
 *
 * While a slot is `null`:
 *  - `npm run dev` shows a neutral "Foto da inserire" placeholder so the layout can be reviewed;
 *  - the production build shows a clean, photo-free design (no placeholder ever reaches the public site).
 *
 * If a slot is empty, the homepage hero falls back to the "dopo" photo of the first approved project.
 */
import type { Status } from '../lib/publish.ts';

export interface SitePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  status: Status;
}

export const media: {
  hero: SitePhoto | null;
  services: Record<string, SitePhoto | null>;
} = {
  /** Wide landscape photo, at least 2000 px wide. Text sits on the left, so keep the subject centre/right. */
  hero: null,
  /** Keyed by service slug (see src/content/services.ts). Landscape, at least 1200 px wide. */
  services: {
    'posa-di-mattoni-e-laterizi': null,
    'murature-interne-ed-esterne': null,
    'impresa-edile-e-lavori-generali': null,
  },
};
