/**
 * "Come lavoriamo" copy. Steps are editable copy the owner must review before launch.
 * Quote inclusions/exclusions are `draft` until confirmed: in production, unconfirmed lists are hidden.
 * Do not add promises of free surveys or fixed prices unless the owner confirms them.
 */
import type { Status } from '../lib/publish.ts';

export interface ProcessStep {
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Ci descrivi il lavoro',
    text: 'Con il modulo indichi tipo di lavoro, comune o CAP e una breve descrizione. Foto e misure aiutano, ma per iniziare non sono obbligatorie.',
  },
  {
    title: 'Verifichiamo zona e fattibilità',
    text: 'Ti ricontattiamo per chiarire i dettagli e confermarti se la località rientra nella zona in cui lavoriamo.',
  },
  {
    title: 'Sopralluogo, se serve',
    text: 'Per molti lavori bisogna vedere il posto. Modalità ed eventuali costi del sopralluogo si concordano prima.',
  },
  {
    title: 'Preventivo scritto',
    text: 'Ricevi un preventivo scritto che descrive le lavorazioni. I lavori iniziano solo dopo la tua accettazione.',
  },
  {
    title: 'Lavori, modifiche e imprevisti',
    text: 'Se durante il lavoro emerge un imprevisto o vuoi cambiare qualcosa, ti spieghiamo cosa cambia e quanto costa prima di procedere.',
  },
];

export interface QuoteItem {
  text: string;
  status: Status;
}

export const quoteIncludes: QuoteItem[] = [
  { text: 'Descrizione delle lavorazioni, voce per voce', status: 'draft' },
  { text: 'Materiali previsti', status: 'draft' },
  { text: 'Quantità o misure di riferimento', status: 'draft' },
  { text: 'Tempi indicativi di esecuzione', status: 'draft' },
  { text: 'Condizioni di pagamento e validità del preventivo', status: 'draft' },
];

export const quoteExcludes: QuoteItem[] = [
  { text: 'Pratiche edilizie e compensi dei tecnici, se non indicati espressamente', status: 'draft' },
  { text: 'Lavori di altre ditte non elencati nel preventivo', status: 'draft' },
  { text: 'Opere che emergono solo a lavori iniziati, come murature nascoste danneggiate', status: 'draft' },
];

export const changesPolicy: string[] = [
  'Un preventivo descrive un lavoro preciso. Se a lavori iniziati emerge qualcosa che non si poteva vedere prima, o se decidi di cambiare una parte del lavoro, ti spieghiamo cosa cambia e quanto costa.',
  'Si procede solo dopo il tuo accordo, meglio se per iscritto, così entrambi sapete cosa è stato concordato.',
];
