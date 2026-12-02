/**
 * Service copy. Edit freely.
 * `offer` items are claims about the work the company takes on: keep them `draft` until the
 * owner confirms each one. Drafts appear only in `npm run dev` with a "Da confermare" badge.
 * `notes` and `knowledge` are general, factual explanations (not claims about the company).
 */
import type { Status, ProjectCategory } from '../lib/publish.ts';
import type { JobType } from '../lib/enquiry.ts';

export interface OfferItem {
  text: string;
  status: Status;
}

export interface ServiceSection {
  id: string;
  title: string;
  intro: string;
  offer: OfferItem[];
  note?: string;
}

export interface Service {
  slug: string;
  jobType: JobType;
  navLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  cardSummary: string;
  intro: string[];
  /** Explains how this page differs from a related one. */
  distinction?: { title: string; text: string };
  sections: ServiceSection[];
  knowledge: { title: string; items: { term: string; text: string }[] };
  whatToSend: string[];
  projectCategories: ProjectCategory[];
}

/** Shown on a service section in production when none of its offer items is confirmed yet. */
export const OFFER_FALLBACK =
  'Ogni lavoro è diverso: descrivici il tuo e ti diremo se rientra in quello che facciamo.';

export const services: Service[] = [
  {
    slug: 'posa-di-mattoni-e-laterizi',
    jobType: 'posa-mattoni',
    navLabel: 'Posa di mattoni',
    title: 'Posa di mattoni e laterizi',
    metaTitle: 'Posa di mattoni e laterizi ad Anzio',
    metaDescription:
      "Posa di mattoni e blocchi in laterizio ad Anzio e nelle località entro 40 km. Cosa inviare per un preventivo e come procediamo.",
    cardSummary:
      'Murature in mattoni e blocchi di laterizio: materiale, malta, allineamenti e giunti scelti per il lavoro da fare.',
    intro: [
      'Posare mattoni è un mestiere a sé, con tecniche e attenzioni proprie. Per questo ha una pagina dedicata.',
      'Qui trovi i lavori di posa che seguiamo, cosa conviene sapere sui materiali e cosa mandarci per iniziare.',
    ],
    sections: [
      {
        id: 'lavori',
        title: 'Lavori di posa che seguiamo',
        intro: 'Alcuni esempi del tipo di posa che prendiamo in carico.',
        offer: [
          { text: 'Muri in mattoni pieni o semipieni', status: 'draft' },
          { text: 'Murature in mattoni faccia a vista', status: 'draft' },
          { text: 'Murature in blocchi di laterizio forato o porizzato', status: 'draft' },
          { text: 'Pilastri, archi e piccoli elementi in mattoni', status: 'draft' },
          { text: 'Sostituzione di mattoni danneggiati e riprese di muratura', status: 'draft' },
          { text: 'Stuccatura e rifacimento dei giunti', status: 'draft' },
        ],
      },
    ],
    knowledge: {
      title: 'Materiali e tecniche, in breve',
      items: [
        {
          term: 'Mattoni pieni e semipieni',
          text: 'Pesanti e resistenti, si usano per muri portanti, pilastri e murature a vista. Ogni corso resta visibile, quindi la posa deve essere precisa.',
        },
        {
          term: 'Blocchi in laterizio forato',
          text: 'Più leggeri e rapidi da posare. Quelli porizzati isolano meglio dal caldo e dal freddo. Si usano spesso per tamponamenti e pareti divisorie.',
        },
        {
          term: 'Faccia a vista',
          text: 'Il mattone resta senza intonaco: contano la scelta dei mattoni, la regolarità dei giunti e la pulizia durante la posa.',
        },
        {
          term: 'La malta',
          text: 'Malte di calce, bastarde (calce e cemento) o cementizie hanno resistenze e comportamenti diversi. Su un muro esistente, soprattutto se vecchio, la malta nuova deve essere compatibile con quella originale.',
        },
        {
          term: 'Apparecchiatura e giunti',
          text: 'È lo schema con cui i mattoni si sfalsano tra un corso e l’altro. Insieme alla finitura dei giunti, incide sulla tenuta e sull’aspetto del muro.',
        },
        {
          term: 'Tempo e meteo',
          text: 'La malta ha bisogno di tempo per fare presa. Con caldo forte, vento o pioggia la posa va protetta o spostata.',
        },
      ],
    },
    whatToSend: [
      'Foto della zona di lavoro e, se c’è, del muro esistente: una d’insieme e una da vicino.',
      'Misure indicative: lunghezza, altezza e spessore del muro.',
      'Il tipo di mattone che hai in mente, anche solo una foto di riferimento.',
      'Disegni o progetto, se il lavoro ne ha uno.',
      'Come si arriva al punto di lavoro: scale, cortile, spazio per i materiali.',
    ],
    projectCategories: ['posa-mattoni'],
  },
  {
    slug: 'murature-interne-ed-esterne',
    jobType: 'murature',
    navLabel: 'Murature',
    title: 'Murature interne ed esterne',
    metaTitle: 'Murature interne ed esterne ad Anzio',
    metaDescription:
      'Pareti, tramezzi e muri esterni ad Anzio e nelle località entro 40 km: lavori nuovi e riparazioni. Cosa inviare per un preventivo.',
    cardSummary:
      'Pareti e tramezzi dentro casa, muri e recinzioni all’esterno: costruzione e riparazione, con il materiale adatto all’uso.',
    intro: [
      'Murature nuove e riparazioni, dentro e fuori casa. Il punto di partenza è lo spazio da dividere, chiudere o sistemare.',
    ],
    distinction: {
      title: 'Che differenza c’è con la posa di mattoni?',
      text: 'La pagina sulla posa di mattoni parla del mestiere e dei materiali. Questa parte dal risultato: una parete che divide una stanza, un muro di cinta, una muratura da riparare. Il materiale si sceglie poi in base all’uso, ai carichi e alla finitura.',
    },
    sections: [
      {
        id: 'interne',
        title: 'Murature interne',
        intro: 'Pareti e tramezzi all’interno di case e appartamenti.',
        offer: [
          { text: 'Tramezzi per dividere o ridistribuire gli ambienti', status: 'draft' },
          { text: 'Chiusura di vani porta o finestre non più utilizzati', status: 'draft' },
          { text: 'Riparazione di murature interne lesionate', status: 'draft' },
          { text: 'Preparazione delle pareti per intonaco e finiture', status: 'draft' },
        ],
        note: 'Se il muro è portante o il lavoro riguarda parti comuni dell’edificio, servono le verifiche di un tecnico abilitato e, spesso, una pratica edilizia.',
      },
      {
        id: 'esterne',
        title: 'Murature esterne',
        intro: 'Muri all’aperto, esposti a sole, pioggia e salsedine.',
        offer: [
          { text: 'Muri di cinta e recinzioni in muratura', status: 'draft' },
          { text: 'Muretti da giardino', status: 'draft' },
          { text: 'Riparazione di muri esterni rovinati', status: 'draft' },
          { text: 'Ripristino di giunti e parti di muratura degradate', status: 'draft' },
        ],
        note: 'Vicino al mare umidità e sale mettono alla prova malte e mattoni. Per i muri che trattengono terra, in base all’altezza e al terreno, può servire un calcolo strutturale.',
      },
    ],
    knowledge: {
      title: 'Prima di iniziare, è utile sapere',
      items: [
        {
          term: 'Tramezzo o muro portante',
          text: 'Il tramezzo divide gli spazi e non sostiene la struttura; il muro portante sì. Modificarli richiede attenzioni e autorizzazioni molto diverse.',
        },
        {
          term: 'Riparare o rifare',
          text: 'Una crepa superficiale si può sistemare; una lesione che si allarga va prima capita. A volte conviene rifare un tratto di muro invece di ripararlo più volte.',
        },
        {
          term: 'Umidità',
          text: 'Macchie e intonaco che si stacca alla base del muro possono indicare umidità di risalita. Va affrontata la causa, non solo la finitura.',
        },
      ],
    },
    whatToSend: [
      'Foto della parete o del muro: una d’insieme e i dettagli dei danni.',
      'Misure indicative: lunghezza, altezza e spessore.',
      'Per i lavori interni, una piantina o uno schizzo con la posizione della nuova parete.',
      'Per i muri esterni, dove passa il confine, eventuali dislivelli e come si accede dalla strada.',
      'Se abiti in condominio, le eventuali indicazioni dell’amministratore.',
    ],
    projectCategories: ['murature-interne', 'murature-esterne'],
  },
  {
    slug: 'impresa-edile-e-lavori-generali',
    jobType: 'lavori-edili',
    navLabel: 'Lavori edili',
    title: 'Impresa edile e lavori generali',
    metaTitle: 'Impresa edile e lavori generali ad Anzio',
    metaDescription:
      'Lavori edili ad Anzio e nelle località entro 40 km: cosa seguiamo, come organizziamo il lavoro e cosa inviare per un preventivo.',
    cardSummary:
      'Per i lavori più ampi valutiamo l’intervento nel suo insieme e chiariamo fin da subito quali parti seguiamo noi.',
    intro: [
      'Non tutti i lavori si fermano a un muro. Per gli interventi più ampi guardiamo il lavoro nel suo insieme e ti diciamo con chiarezza quali parti seguiamo direttamente.',
    ],
    sections: [
      {
        id: 'lavori',
        title: 'Lavori edili che seguiamo',
        intro: 'Interventi in cui le opere murarie sono una parte di un lavoro più ampio.',
        offer: [
          { text: 'Piccole ristrutturazioni con opere murarie', status: 'draft' },
          { text: 'Demolizione e ricostruzione di parti in muratura', status: 'draft' },
          { text: 'Intonaci e rasature', status: 'draft' },
          { text: 'Massetti e sottofondi', status: 'draft' },
        ],
      },
      {
        id: 'organizzazione',
        title: 'Organizzazione del lavoro',
        intro: 'In un cantiere lavorano spesso più figure: muratori, idraulici, elettricisti, tecnici. Prima di iniziare va chiarito chi fa cosa.',
        offer: [
          { text: 'Coordinamento delle altre ditte coinvolte', status: 'draft' },
          { text: 'Gestione del cantiere: programma dei lavori, consegne dei materiali, pulizia', status: 'draft' },
          { text: 'Rapporti con il tecnico incaricato per le pratiche edilizie', status: 'draft' },
        ],
      },
    ],
    knowledge: {
      title: 'Prima di iniziare, è utile sapere',
      items: [
        {
          term: 'Pratiche edilizie',
          text: 'Molti interventi richiedono una comunicazione o un titolo edilizio (per esempio CILA o SCIA) presentato da un tecnico abilitato. Conviene chiarirlo prima di fissare i tempi.',
        },
        {
          term: 'Casa abitata',
          text: 'Se durante i lavori in casa si continua a vivere, vanno previsti percorsi, protezioni e orari. Incide su tempi e costi.',
        },
      ],
    },
    whatToSend: [
      'Una descrizione del lavoro complessivo, anche per punti.',
      'Foto degli ambienti o delle parti interessate.',
      'Progetto, planimetria o computo metrico, se esistono.',
      'Pratiche edilizie già avviate e il nome del tecnico di riferimento, se c’è.',
      'Tempi desiderati e vincoli: casa abitata, accesso limitato, condominio.',
    ],
    projectCategories: ['lavori-edili'],
  },
];

export function serviceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceForCategory(category: ProjectCategory): Service | undefined {
  return services.find((s) => s.projectCategories.includes(category));
}

export const servicePath = (s: Service) => `/servizi/${s.slug}/`;
