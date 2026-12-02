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
    title: 'Ci descrive il lavoro',
    text: 'Tramite il modulo indica il tipo di lavoro, il comune o il CAP e una breve descrizione. Fotografie e misure sono utili, ma non indispensabili per iniziare.',
  },
  {
    title: 'Verifichiamo zona e fattibilità',
    text: 'La ricontattiamo per approfondire i dettagli e confermarLe se la località rientra nella nostra zona di intervento.',
  },
  {
    title: 'Sopralluogo, se necessario',
    text: 'Per molti lavori è necessario un sopralluogo. Modalità ed eventuali costi vengono concordati in anticipo.',
  },
  {
    title: 'Preventivo scritto',
    text: 'Le inviamo un preventivo scritto con la descrizione delle lavorazioni. I lavori hanno inizio solo dopo la Sua accettazione.',
  },
  {
    title: 'Esecuzione, varianti e imprevisti',
    text: 'Se durante i lavori emerge un imprevisto o desidera apportare modifiche, Le illustriamo le variazioni e i relativi costi prima di procedere.',
  },
];

export interface QuoteItem {
  text: string;
  status: Status;
}

export const quoteIncludes: QuoteItem[] = [
  { text: 'Descrizione dettagliata delle lavorazioni, voce per voce', status: 'draft' },
  { text: 'Materiali previsti', status: 'draft' },
  { text: 'Quantità o misure di riferimento', status: 'draft' },
  { text: 'Tempi indicativi di esecuzione', status: 'draft' },
  { text: 'Condizioni di pagamento e validità del preventivo', status: 'draft' },
];

export const quoteExcludes: QuoteItem[] = [
  { text: 'Pratiche edilizie e onorari dei tecnici, salvo indicazione espressa', status: 'draft' },
  { text: 'Lavori eseguiti da altre imprese e non elencati nel preventivo', status: 'draft' },
  { text: 'Opere che emergono solo a lavori avviati, come murature nascoste danneggiate', status: 'draft' },
];

export const changesPolicy: string[] = [
  'Il preventivo descrive un intervento ben definito. Se a lavori avviati emerge una situazione non visibile in precedenza, oppure se desidera modificare una parte del lavoro, Le illustriamo le variazioni e i relativi costi.',
  'Procediamo solo dopo il Suo consenso, preferibilmente per iscritto, affinché entrambe le parti abbiano chiaro quanto concordato.',
];
