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
import type { Status, ProjectCategory } from '../lib/publish.ts';

export interface SitePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  status: Status;
}

/** `src` may be omitted only on draft samples: a labelled placeholder is drawn instead. */
export interface Photo {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
}

/** A before/after pair shown as a draggable slider. Shoot both from the same spot with the same framing. */
export interface Comparison {
  status: Status;
  caption: string;
  before: Photo;
  after: Photo;
}

export interface GalleryPhoto extends Photo {
  status: Status;
  category: ProjectCategory;
  caption?: string;
}

const sample = (what: string): Photo => ({ alt: `Segnaposto: ${what}` });
const samplePair = (caption: string): Comparison => ({
  status: 'draft',
  caption: `TESTO DI ESEMPIO. ${caption}`,
  before: sample('foto prima dei lavori'),
  after: sample('foto a lavoro finito'),
});
const sampleGallery = (category: ProjectCategory, n: number): GalleryPhoto[] =>
  Array.from({ length: n }, () => ({ ...sample('foto di cantiere'), status: 'draft', category }));

export const media: {
  hero: SitePhoto | null;
  services: Record<string, SitePhoto | null>;
  comparisons: Record<string, Comparison[]>;
  gallery: GalleryPhoto[];
} = {
  /** Wide landscape photo, at least 2000 px wide. Text sits on the left, so keep the subject centre/right. */
  hero: null,
  /** Keyed by service slug (see src/content/services.ts). Landscape, at least 1200 px wide. */
  services: {
    'posa-di-mattoni-e-laterizi': null,
    'murature-interne-ed-esterne': null,
    'impresa-edile-e-lavori-generali': null,
  },
  /**
   * Before/after sliders on each service page, keyed by service slug. Two or three pairs per service work best.
   * Real entry: { status: 'approved', caption: 'Muro di cinta, Anzio',
   *   before: { src: '/foto/confronti/muro-prima.jpg', alt: '…', width: 1600, height: 1200 },
   *   after:  { src: '/foto/confronti/muro-dopo.jpg',  alt: '…', width: 1600, height: 1200 } }
   */
  comparisons: {
    'posa-di-mattoni-e-laterizi': [samplePair('Parete in mattoni faccia a vista.'), samplePair('Ripresa di muratura in mattoni pieni.')],
    'murature-interne-ed-esterne': [samplePair('Nuovo tramezzo in soggiorno.'), samplePair('Muro di cinta verso strada.')],
    'impresa-edile-e-lavori-generali': [samplePair('Ristrutturazione di un ambiente.'), samplePair('Ripristino di una facciata.')],
  },
  /**
   * Photo gallery (/galleria/), grouped by type of work. The page exists only when at least one photo is approved.
   * Real entry: { status: 'approved', category: 'posa-mattoni', src: '/foto/galleria/arco.jpg', alt: '…',
   *   width: 1600, height: 1200, caption: 'Arco in mattoni pieni, Nettuno' }
   */
  gallery: [
    ...sampleGallery('posa-mattoni', 5),
    ...sampleGallery('murature-interne', 4),
    ...sampleGallery('murature-esterne', 4),
    ...sampleGallery('lavori-edili', 3),
  ],
};
