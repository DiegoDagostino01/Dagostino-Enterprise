/**
 * Enquiry form rules, shared by the browser script and the local dev endpoint
 * so that client and "server" validation never drift apart.
 */

export const JOB_TYPES = [
  { id: 'posa-mattoni', label: 'Posa di mattoni e laterizi' },
  { id: 'murature', label: 'Murature interne ed esterne' },
  { id: 'lavori-edili', label: 'Impresa edile e lavori generali' },
  { id: 'altro', label: 'Altro / da definire' },
] as const;

export type JobType = (typeof JOB_TYPES)[number]['id'];

export function isJobType(value: unknown): value is JobType {
  return JOB_TYPES.some((j) => j.id === value);
}

export const DESCRIPTION_MIN = 20;
export const DESCRIPTION_MAX = 2000;

export interface EnquiryInput {
  tipo: string;
  localita: string;
  nome: string;
  contatto: string;
  telefono: string;
  email: string;
  descrizione: string;
  /** Honeypot: real users never see or fill this field. */
  sito: string;
  privacy: boolean;
}

export type EnquiryField = Exclude<keyof EnquiryInput, 'sito'>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export interface ValidationResult {
  ok: boolean;
  errors: EnquiryErrors;
  /** True when the honeypot was filled: treat as spam, but don't tell the sender. */
  spam: boolean;
  value: EnquiryInput;
}

const CAP_RE = /^\d{5}$/;
const COMUNE_RE = /^[\p{L}][\p{L}\s'’.\-]{1,59}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts a Comune name ("Nettuno", "Lavinio Lido di Enea") or a 5-digit CAP ("00042"). */
export function isValidLocality(raw: string): boolean {
  const v = raw.trim();
  if (/^\d+$/.test(v)) return CAP_RE.test(v);
  return COMUNE_RE.test(v);
}

/** Italian landline (0…) or mobile (3…) numbers, with optional +39/0039; other countries with +. */
export function isValidPhone(raw: string): boolean {
  const compact = raw.replace(/[\s.\-/()]/g, '');
  const italian = compact.replace(/^(\+39|0039)/, '');
  if (italian !== compact || !compact.startsWith('+')) {
    return /^[03]\d{5,10}$/.test(italian);
  }
  return /^\+\d{8,15}$/.test(compact);
}

export function isValidEmail(raw: string): boolean {
  return raw.length <= 254 && EMAIL_RE.test(raw.trim());
}

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

export function normaliseEnquiry(data: Record<string, unknown>): EnquiryInput {
  return {
    tipo: str(data.tipo),
    localita: str(data.localita),
    nome: str(data.nome),
    contatto: str(data.contatto),
    telefono: str(data.telefono),
    email: str(data.email),
    descrizione: str(data.descrizione),
    sito: str(data.sito),
    privacy: data.privacy === true || data.privacy === 'on' || data.privacy === 'true',
  };
}

export function validateEnquiry(
  data: Record<string, unknown>,
  options: { requirePrivacy: boolean },
): ValidationResult {
  const value = normaliseEnquiry(data);
  const errors: EnquiryErrors = {};

  if (!isJobType(value.tipo)) errors.tipo = 'Selezioni il tipo di lavoro.';

  if (!value.localita) errors.localita = 'Indichi il comune o il CAP del luogo dei lavori.';
  else if (!isValidLocality(value.localita))
    errors.localita = 'Inserisca il nome del comune oppure un CAP di 5 cifre.';

  if (value.nome.length < 2) errors.nome = 'Indichi il Suo nome.';
  else if (value.nome.length > 80) errors.nome = 'Il nome è troppo lungo (massimo 80 caratteri).';

  if (value.contatto !== 'telefono' && value.contatto !== 'email') {
    errors.contatto = 'Indichi come preferisce essere ricontattato.';
  } else if (value.contatto === 'telefono') {
    if (!value.telefono) errors.telefono = 'Indichi un numero di telefono.';
    else if (!isValidPhone(value.telefono))
      errors.telefono = 'Verifichi il numero inserito, ad esempio 333 123 4567 oppure 06 1234 5678.';
  } else if (!value.email) {
    errors.email = "Indichi un indirizzo email.";
  } else if (!isValidEmail(value.email)) {
    errors.email = "Verifichi l'indirizzo email inserito, ad esempio nome@esempio.it.";
  }

  if (value.descrizione.length < DESCRIPTION_MIN)
    errors.descrizione = `Descriva il lavoro in almeno ${DESCRIPTION_MIN} caratteri.`;
  else if (value.descrizione.length > DESCRIPTION_MAX)
    errors.descrizione = `La descrizione è troppo lunga (massimo ${DESCRIPTION_MAX} caratteri).`;

  if (options.requirePrivacy && !value.privacy)
    errors.privacy = "Per inviare la richiesta è necessario confermare di aver letto l'informativa sulla privacy.";

  const spam = value.sito.length > 0;
  return { ok: Object.keys(errors).length === 0, errors, spam, value };
}

/** Data carried from the homepage quote starter to the full form (sessionStorage, never the URL). */
export const QUOTE_START_KEY = 'de:avvio-preventivo';

export interface QuoteStart {
  tipo: JobType | '';
  localita: string;
}

export function parseQuoteStart(raw: string | null): QuoteStart | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    const tipo = isJobType(data.tipo) ? data.tipo : '';
    const localita = str(data.localita).slice(0, 60);
    if (!tipo && !localita) return null;
    return { tipo, localita };
  } catch {
    return null;
  }
}
