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
  'Ogni lavoro ha le sue specificità: ce lo descriva e Le diremo se rientra tra gli interventi che eseguiamo.';

export const services: Service[] = [
  {
    slug: 'posa-di-mattoni-e-laterizi',
    jobType: 'posa-mattoni',
    navLabel: 'Posa di mattoni',
    title: 'Posa di mattoni e laterizi',
    metaTitle: 'Posa di mattoni e laterizi ad Anzio',
    metaDescription:
      'Posa di mattoni e blocchi in laterizio ad Anzio e nelle località entro 40 km: lavorazioni eseguite, materiali e informazioni utili per il preventivo.',
    cardSummary:
      'Murature in mattoni e blocchi di laterizio: materiali, malte, allineamenti e giunti scelti in funzione dell’opera.',
    intro: [
      'La posa di mattoni è un mestiere a sé, con tecniche e accorgimenti propri: per questo le dedichiamo una pagina specifica.',
      'Qui trova le lavorazioni di posa che eseguiamo, alcune indicazioni utili sui materiali e le informazioni da inviarci per iniziare.',
    ],
    sections: [
      {
        id: 'lavori',
        title: 'Lavorazioni di posa che eseguiamo',
        intro: 'Alcuni esempi degli interventi di posa che realizziamo.',
        offer: [
          { text: 'Muri in mattoni pieni o semipieni', status: 'approved' },
          { text: 'Murature in mattoni faccia a vista', status: 'approved' },
          { text: 'Murature in blocchi di laterizio forato o porizzato', status: 'approved' },
          { text: 'Pilastri, archi e piccoli elementi in mattoni', status: 'approved' },
          { text: 'Sostituzione di mattoni danneggiati e riprese di muratura', status: 'approved' },
          { text: 'Stuccatura e rifacimento dei giunti', status: 'approved' },
        ],
      },
    ],
    knowledge: {
      title: 'Materiali e tecniche in sintesi',
      items: [
        {
          term: 'Mattoni pieni e semipieni',
          text: 'Pesanti e resistenti, si impiegano per murature portanti, pilastri e murature a vista. Quando restano in vista ogni corso è visibile, per cui la posa richiede grande precisione.',
        },
        {
          term: 'Blocchi in laterizio forato',
          text: 'Più leggeri e rapidi da posare; quelli porizzati offrono un migliore isolamento termico. Si impiegano spesso per tamponamenti e pareti divisorie.',
        },
        {
          term: 'Faccia a vista',
          text: 'Il mattone resta privo di intonaco: sono decisive la scelta dei mattoni, la regolarità dei giunti e la pulizia durante la posa.',
        },
        {
          term: 'La malta',
          text: 'Le malte di calce, bastarde (calce e cemento) e cementizie hanno resistenze e comportamenti diversi. Su una muratura esistente, soprattutto se datata, la malta nuova deve essere compatibile con quella originale.',
        },
        {
          term: 'Apparecchiatura e giunti',
          text: 'L’apparecchiatura è lo schema con cui i mattoni vengono sfalsati tra un corso e l’altro. Insieme alla finitura dei giunti, influisce sulla solidità e sull’aspetto del muro.',
        },
        {
          term: 'Tempi e condizioni meteo',
          text: 'La malta richiede il tempo necessario per fare presa. Con caldo intenso, vento o pioggia la posa va protetta oppure rinviata.',
        },
      ],
    },
    whatToSend: [
      'Fotografie dell’area di intervento e dell’eventuale muro esistente: una d’insieme e una di dettaglio.',
      'Misure indicative: lunghezza, altezza e spessore del muro.',
      'Il tipo di mattone desiderato, anche solo con una foto di riferimento.',
      'Disegni o progetto, se disponibili.',
      'Le condizioni di accesso al punto di lavoro: scale, cortile, spazio per il deposito dei materiali.',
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
      'Pareti, tramezzi e muri esterni ad Anzio e nelle località entro 40 km: nuove costruzioni e riparazioni. Informazioni utili per il preventivo.',
    cardSummary:
      'Pareti e tramezzi interni, muri di cinta e recinzioni esterne: costruzione e riparazione, con il materiale più adatto all’impiego.',
    intro: [
      'Murature di nuova realizzazione e interventi di riparazione, all’interno e all’esterno dell’abitazione. Il punto di partenza è sempre lo spazio da suddividere, chiudere o ripristinare.',
    ],
    distinction: {
      title: 'In che cosa si differenzia dalla posa di mattoni?',
      text: 'La pagina dedicata alla posa di mattoni illustra il mestiere e i materiali. Questa pagina parte invece dal risultato: una parete che suddivide un ambiente, un muro di cinta, una muratura da riparare. Il materiale viene poi scelto in base all’impiego, ai carichi e alla finitura.',
    },
    sections: [
      {
        id: 'interne',
        title: 'Murature interne',
        intro: 'Pareti e tramezzi all’interno di abitazioni e appartamenti.',
        offer: [
          { text: 'Tramezzi per suddividere o ridistribuire gli ambienti', status: 'approved' },
          { text: 'Chiusura di vani porta o finestra non più utilizzati', status: 'approved' },
          { text: 'Riparazione di murature interne lesionate', status: 'approved' },
          { text: 'Preparazione delle pareti per intonaci e finiture', status: 'approved' },
        ],
        note: 'Se il muro è portante o l’intervento riguarda parti comuni dell’edificio, sono necessarie le verifiche di un tecnico abilitato e, spesso, una pratica edilizia.',
      },
      {
        id: 'esterne',
        title: 'Murature esterne',
        intro: 'Muri all’aperto, esposti a sole, pioggia e salsedine.',
        offer: [
          { text: 'Muri di cinta e recinzioni in muratura', status: 'approved' },
          { text: 'Muretti da giardino', status: 'approved' },
          { text: 'Riparazione di muri esterni deteriorati', status: 'approved' },
          { text: 'Ripristino di giunti e porzioni di muratura degradate', status: 'approved' },
        ],
        note: 'In prossimità del mare, umidità e salsedine sollecitano malte e mattoni. Per i muri di contenimento del terreno può essere necessario, in base all’altezza e alle caratteristiche del suolo, un calcolo strutturale.',
      },
    ],
    knowledge: {
      title: 'Indicazioni utili prima di iniziare',
      items: [
        {
          term: 'Tramezzo o muro portante',
          text: 'Il tramezzo suddivide gli spazi e non sostiene la struttura, a differenza del muro portante. Modificare l’uno o l’altro richiede cautele e autorizzazioni molto diverse.',
        },
        {
          term: 'Riparare o ricostruire',
          text: 'Una fessura superficiale si può riparare; una lesione che tende ad allargarsi va prima analizzata. In alcuni casi è preferibile ricostruire un tratto di muro anziché ripararlo più volte.',
        },
        {
          term: 'Umidità',
          text: 'Macchie e distacchi di intonaco alla base del muro possono indicare umidità di risalita: occorre intervenire sulla causa, non soltanto sulla finitura.',
        },
      ],
    },
    whatToSend: [
      'Fotografie della parete o del muro: una d’insieme e alcune di dettaglio dei danni.',
      'Misure indicative: lunghezza, altezza e spessore.',
      'Per i lavori interni, una planimetria o uno schizzo con la posizione della nuova parete.',
      'Per i muri esterni, l’andamento del confine, eventuali dislivelli e le modalità di accesso dalla strada.',
      'In caso di condominio, le eventuali indicazioni dell’amministratore.',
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
      'Lavori edili ad Anzio e nelle località entro 40 km: interventi eseguiti, organizzazione del cantiere e informazioni utili per il preventivo.',
    cardSummary:
      'Per gli interventi più ampi valutiamo il lavoro nel suo insieme e chiariamo fin dall’inizio quali opere eseguiamo direttamente.',
    intro: [
      'Non tutti i lavori si limitano a un muro. Per gli interventi più ampi valutiamo l’opera nel suo insieme e Le indichiamo con chiarezza quali lavorazioni eseguiamo direttamente.',
    ],
    sections: [
      {
        id: 'lavori',
        title: 'Lavori edili che eseguiamo',
        intro: 'Interventi in cui le opere murarie sono parte di un lavoro più ampio.',
        offer: [
          { text: 'Piccole ristrutturazioni con opere murarie', status: 'approved' },
          { text: 'Demolizione e ricostruzione di parti in muratura', status: 'approved' },
          { text: 'Intonaci e rasature', status: 'approved' },
          { text: 'Massetti e sottofondi', status: 'approved' },
        ],
      },
      {
        id: 'organizzazione',
        title: 'Organizzazione del cantiere',
        intro: 'In un cantiere operano spesso più figure: muratori, idraulici, elettricisti, tecnici. Prima dell’avvio dei lavori occorre definire con chiarezza i compiti di ciascuno.',
        offer: [
          { text: 'Coordinamento delle altre imprese coinvolte', status: 'approved' },
          { text: 'Gestione del cantiere: cronoprogramma dei lavori, consegna dei materiali, pulizia', status: 'approved' },
          { text: 'Rapporti con il tecnico incaricato delle pratiche edilizie', status: 'approved' },
        ],
      },
    ],
    knowledge: {
      title: 'Indicazioni utili prima di iniziare',
      items: [
        {
          term: 'Pratiche edilizie',
          text: 'Molti interventi richiedono una comunicazione o un titolo edilizio (ad esempio CILA o SCIA) presentato da un tecnico abilitato. È opportuno verificarlo prima di definire i tempi.',
        },
        {
          term: 'Abitazione occupata',
          text: 'Se l’abitazione resta occupata durante i lavori, occorre prevedere percorsi, protezioni e orari dedicati, con effetti su tempi e costi.',
        },
      ],
    },
    whatToSend: [
      'Una descrizione dell’intervento complessivo, anche per punti.',
      'Fotografie degli ambienti o delle parti interessate.',
      'Progetto, planimetria o computo metrico, se disponibili.',
      'Eventuali pratiche edilizie già avviate e il nominativo del tecnico di riferimento.',
      'Tempistiche desiderate ed eventuali vincoli: abitazione occupata, accesso limitato, condominio.',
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
