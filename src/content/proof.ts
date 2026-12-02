/**
 * Reviews and credentials.
 *
 * Reviews: only real reviews the client agreed to publish, linked to the project they describe.
 * Credentials: only verified items (insurance, registrations, certifications, guarantees),
 * each tied to the work it applies to. No badges or logos without permission from the issuer.
 *
 * The `draft` entries are SAMPLES for `npm run dev` only and never reach a build.
 */
import type { Status } from '../lib/publish.ts';

export interface Review {
  id: string;
  status: Status;
  /** Name as approved by the client, e.g. "Maria R." */
  author: string;
  text: string;
  /** Slug of the project this review refers to. */
  projectSlug: string;
  /** Where the review was originally given, if anywhere (e.g. "Recensione Google"). */
  source?: string;
}

export interface Credential {
  id: string;
  status: Status;
  title: string;
  /** Which work it applies to, in plain Italian. */
  appliesTo: string;
  detail: string;
}

export const reviews: Review[] = [
  {
    id: 'esempio-recensione-1',
    status: 'draft',
    author: 'Cliente di esempio',
    text: 'RECENSIONE DI ESEMPIO. Sostituire con una recensione reale, approvata dal cliente.',
    projectSlug: 'esempio-muro-di-cinta',
  },
];

export const credentials: Credential[] = [
  {
    id: 'esempio-assicurazione',
    status: 'draft',
    title: 'Assicurazione di esempio',
    appliesTo: 'Indicare a quali lavori si applica.',
    detail: 'CREDENZIALE DI ESEMPIO. Inserire solo coperture verificate, con compagnia e massimale se il titolare vuole pubblicarli.',
  },
];
