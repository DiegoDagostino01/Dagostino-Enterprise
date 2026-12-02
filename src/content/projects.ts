/**
 * Completed projects.
 *
 * Only add a project with `status: 'approved'` when:
 *  - it is a real job completed by the company,
 *  - the client agreed to publication (and to the locality shown),
 *  - every photo is the company's own photo of THAT job (never stock or generated images).
 *
 * The `draft` entries below are SAMPLES to exercise the layout in `npm run dev`.
 * They are excluded from every build. Delete them once real projects exist.
 *
 * Photos: put files in public/lavori/<slug>/ and reference them as "/lavori/<slug>/file.jpg".
 */
import type { Status, ProjectCategory } from '../lib/publish.ts';

export interface ProjectImage {
  /** Omit only on samples: a labelled placeholder is drawn instead. */
  src?: string;
  alt: string;
  stage: 'prima' | 'durante' | 'dopo';
  width?: number;
  height?: number;
}

export interface Project {
  slug: string;
  status: Status;
  title: string;
  category: ProjectCategory;
  /** Locality approved by the client, e.g. "Anzio" or "Nettuno, zona centro". */
  locality: string;
  /** One sentence: what changed for the client. Shown on the card. */
  result: string;
  brief: string;
  challenge: string;
  work: string[];
  outcome: string;
  images: ProjectImage[];
  /** Optional: year or period of the work. */
  period?: string;
}

export const projects: Project[] = [
  {
    slug: 'esempio-muro-di-cinta',
    status: 'draft',
    title: 'Muro di cinta in mattoni',
    category: 'murature-esterne',
    locality: 'Località di esempio',
    result: 'Il giardino ora è chiuso verso la strada con un muro rifinito e giunti regolari.',
    brief: 'TESTO DI ESEMPIO. Il cliente voleva chiudere il lato del giardino verso la strada.',
    challenge: 'TESTO DI ESEMPIO. Terreno in leggera pendenza e accesso stretto per i materiali.',
    work: [
      'TESTO DI ESEMPIO. Tracciamento e scavo per la fondazione.',
      'TESTO DI ESEMPIO. Posa dei mattoni con giunti regolari.',
      'TESTO DI ESEMPIO. Copertina di finitura sulla sommità.',
    ],
    outcome: 'TESTO DI ESEMPIO. Un confine chiaro e un muro coerente con la casa.',
    images: [
      { alt: 'Segnaposto: foto prima dei lavori', stage: 'prima' },
      { alt: 'Segnaposto: foto durante i lavori', stage: 'durante' },
      { alt: 'Segnaposto: foto a lavoro finito', stage: 'dopo' },
    ],
  },
  {
    slug: 'esempio-tramezzo-soggiorno',
    status: 'draft',
    title: 'Nuovo tramezzo in soggiorno',
    category: 'murature-interne',
    locality: 'Località di esempio',
    result: 'Dal soggiorno è stata ricavata una stanza in più, pronta per intonaco e tinteggiatura.',
    brief: 'TESTO DI ESEMPIO. Dividere un soggiorno ampio per ricavare una camera.',
    challenge: 'TESTO DI ESEMPIO. Casa abitata durante i lavori: polvere e orari da contenere.',
    work: [
      'TESTO DI ESEMPIO. Protezione di pavimenti e arredi.',
      'TESTO DI ESEMPIO. Posa della parete in blocchi di laterizio.',
    ],
    outcome: 'TESTO DI ESEMPIO. Una stanza in più senza interventi sulla struttura.',
    images: [
      { alt: 'Segnaposto: foto prima dei lavori', stage: 'prima' },
      { alt: 'Segnaposto: foto a lavoro finito', stage: 'dopo' },
    ],
  },
  {
    slug: 'esempio-faccia-a-vista',
    status: 'draft',
    title: 'Parete in mattoni faccia a vista',
    category: 'posa-mattoni',
    locality: 'Località di esempio',
    result: 'Una parete in mattoni a vista che si abbina alla muratura originale della casa.',
    brief: 'TESTO DI ESEMPIO. Realizzare una parete a vista accanto a una muratura esistente.',
    challenge: 'TESTO DI ESEMPIO. Trovare mattoni e malta simili a quelli originali.',
    work: ['TESTO DI ESEMPIO. Scelta dei mattoni e prove di colore della malta.', 'TESTO DI ESEMPIO. Posa e stuccatura dei giunti.'],
    outcome: 'TESTO DI ESEMPIO. La parte nuova si distingue appena da quella vecchia.',
    images: [{ alt: 'Segnaposto: foto a lavoro finito', stage: 'dopo' }],
  },
];

export const projectPath = (p: Project) => `/lavori-realizzati/${p.slug}/`;
