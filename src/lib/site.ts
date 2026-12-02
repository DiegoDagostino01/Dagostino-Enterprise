/** Navigation built from content, so pages without publishable content never appear in menus. */
import { services, servicePath } from '../content/services.ts';
import { projects } from '../content/projects.ts';
import { media } from '../content/media.ts';
import { visible } from './publish.ts';
import { SHOW_DRAFTS } from './env.ts';
import { business } from '../config/business.ts';

export const publicProjects = visible(projects, SHOW_DRAFTS);
export const hasGallery = publicProjects.length > 0;
export const publicPhotos = visible(media.gallery, SHOW_DRAFTS);
export const hasPhotos = publicPhotos.length > 0;
export const GALLERY_HREF = '/galleria/';

export const serviceLinks = services.map((s) => ({ href: servicePath(s), label: s.title, short: s.navLabel }));

/** Links after "Servizi" (which is rendered as a dropdown with the three services). */
export const pageLinks = [
  ...(hasGallery ? [{ href: '/lavori-realizzati/', label: 'Lavori realizzati' }] : []),
  ...(hasPhotos ? [{ href: GALLERY_HREF, label: 'Galleria' }] : []),
  { href: '/come-lavoriamo/', label: 'Come lavoriamo' },
  { href: '/zona-di-intervento/', label: 'Zona di intervento' },
  { href: '/contatti/', label: 'Contatti' },
];

export const QUOTE_HREF = '/contatti/#preventivo';
export const QUOTE_LABEL = 'Richieda un preventivo';

export interface ContactChannel {
  kind: 'telefono' | 'email' | 'whatsapp';
  label: string;
  display: string;
  href: string;
}

/** Only channels the owner has confirmed in src/config/business.ts. */
export const contactChannels: ContactChannel[] = [
  ...(business.contact.phoneE164 && business.contact.phoneDisplay
    ? [{ kind: 'telefono' as const, label: 'Telefono', display: business.contact.phoneDisplay, href: `tel:${business.contact.phoneE164}` }]
    : []),
  ...(business.contact.whatsappNumber
    ? [{ kind: 'whatsapp' as const, label: 'Messaggio', display: 'WhatsApp', href: `https://wa.me/${business.contact.whatsappNumber}` }]
    : []),
  ...(business.contact.email
    ? [{ kind: 'email' as const, label: 'Email', display: business.contact.email, href: `mailto:${business.contact.email}` }]
    : []),
];
