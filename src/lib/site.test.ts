import { test } from 'node:test';
import assert from 'node:assert/strict';
import { visible, categoriesWithProjects } from './publish.ts';
import { validateEnquiry, isValidLocality, isValidPhone, parseQuoteStart } from './enquiry.ts';
import { businessJsonLd, canonicalUrl, resolveSiteUrl } from './seo.ts';
import { business } from '../config/business.ts';
import { projects } from '../content/projects.ts';
import { reviews, credentials } from '../content/proof.ts';
import { media } from '../content/media.ts';
import { services } from '../content/services.ts';

test('drafts are hidden unless explicitly shown', () => {
  const items = [{ status: 'approved' as const, id: 1 }, { status: 'draft' as const, id: 2 }];
  assert.deepEqual(visible(items, false).map((i) => i.id), [1]);
  assert.deepEqual(visible(items, true).map((i) => i.id), [1, 2]);
});

test('gallery filters only include categories that have projects, in a stable order', () => {
  const cats = categoriesWithProjects([{ category: 'murature-esterne' }, { category: 'posa-mattoni' }]);
  assert.deepEqual(cats.map((c) => c.id), ['posa-mattoni', 'murature-esterne']);
  assert.deepEqual(categoriesWithProjects([]), []);
});

const validInput = {
  tipo: 'murature',
  localita: 'Nettuno',
  nome: 'Mario Rossi',
  contatto: 'telefono',
  telefono: '+39 333 123 4567',
  email: '',
  descrizione: 'Vorrei rifare un tratto di muro di cinta lungo circa 8 metri.',
  sito: '',
};

test('a complete enquiry is accepted', () => {
  const r = validateEnquiry(validInput, { requirePrivacy: false });
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  assert.equal(r.spam, false);
});

test('enquiry errors are reported per field in Italian', () => {
  const r = validateEnquiry({ ...validInput, tipo: 'tetti', localita: '0004', descrizione: 'corto' }, { requirePrivacy: true });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ['descrizione', 'localita', 'privacy', 'tipo']);
  assert.match(r.errors.localita!, /CAP di 5 cifre/);
});

test('the chosen contact method decides which contact field is required', () => {
  const byEmail = validateEnquiry({ ...validInput, contatto: 'email', telefono: '' }, { requirePrivacy: false });
  assert.ok(byEmail.errors.email);
  assert.equal(byEmail.errors.telefono, undefined);
  const ok = validateEnquiry({ ...validInput, contatto: 'email', telefono: '', email: 'a@b.it' }, { requirePrivacy: false });
  assert.equal(ok.ok, true);
});

test('honeypot marks spam without producing a visible error', () => {
  const r = validateEnquiry({ ...validInput, sito: 'http://spam' }, { requirePrivacy: false });
  assert.equal(r.ok, true);
  assert.equal(r.spam, true);
});

test('locality accepts Comune names and 5-digit CAP only', () => {
  for (const ok of ['Anzio', '00042', "Sant'Angelo Romano", 'Lavinio Lido di Enea', 'Aprilia']) assert.ok(isValidLocality(ok), ok);
  for (const bad of ['', '1', '000421', 'Roma 1', '<script>']) assert.equal(isValidLocality(bad), false, bad);
});

test('phone accepts Italian mobile, landline and international formats', () => {
  for (const ok of ['333 123 4567', '06 1234 5678', '+39 06 1234567', '0039 3331234567', '+44 20 7946 0958'])
    assert.ok(isValidPhone(ok), ok);
  for (const bad of ['123', '9999999999', '+39 12345', 'telefono']) assert.equal(isValidPhone(bad), false, bad);
});

test('quote starter data is parsed defensively', () => {
  assert.deepEqual(parseQuoteStart('{"tipo":"posa-mattoni","localita":"Anzio"}'), { tipo: 'posa-mattoni', localita: 'Anzio' });
  assert.deepEqual(parseQuoteStart('{"tipo":"tetti","localita":"Anzio"}'), { tipo: '', localita: 'Anzio' });
  assert.equal(parseQuoteStart('not json'), null);
  assert.equal(parseQuoteStart(null), null);
});

test('canonical URLs and structured data need a real domain and confirmed details', () => {
  assert.equal(resolveSiteUrl(null, 'not a url', undefined), null);
  assert.equal(resolveSiteUrl(null, 'https://www.esempio.it/'), 'https://www.esempio.it');
  assert.equal(canonicalUrl(null, '/contatti/'), null);
  assert.equal(canonicalUrl('https://www.esempio.it', '/contatti/'), 'https://www.esempio.it/contatti/');

  assert.equal(businessJsonLd(business, 'https://www.esempio.it'), null, 'unconfirmed legal name/contacts');
  const confirmed = {
    ...business,
    legal: { ...business.legal, legalName: "D'Agostino Enterprise LTD" },
    contact: { ...business.contact, phoneE164: '+390600000000' },
  };
  assert.equal(businessJsonLd(confirmed, null), null, 'no domain');
  const ld = businessJsonLd(confirmed, 'https://www.esempio.it');
  assert.equal(ld?.['@type'], 'GeneralContractor');
  assert.equal(ld?.telephone, '+390600000000');
  assert.equal('vatID' in (ld ?? {}), false);
});

test('content rules: approved projects use real photos and approved proof links to approved projects', () => {
  const approvedSlugs = new Set(projects.filter((p) => p.status === 'approved').map((p) => p.slug));
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/, `slug ${p.slug}`);
    if (p.status === 'approved') {
      assert.ok(p.images.length > 0 && p.images.every((i) => i.src && i.alt), `${p.slug} needs real photos with alt text`);
      assert.doesNotMatch(JSON.stringify(p), /ESEMPIO|esempio|Segnaposto/, `${p.slug} still contains sample text`);
    }
  }
  for (const r of reviews.filter((r) => r.status === 'approved')) {
    assert.ok(approvedSlugs.has(r.projectSlug), `review ${r.id} must point to an approved project`);
  }
  for (const c of credentials.filter((c) => c.status === 'approved')) {
    assert.ok(c.appliesTo.trim(), `credential ${c.id} must say which work it applies to`);
  }
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length, 'duplicate project slugs');
});

test('content rules: site photo slots are complete and match real services', () => {
  const slugs = new Set(services.map((s) => s.slug));
  for (const key of Object.keys(media.services)) assert.ok(slugs.has(key), `media.services has unknown service "${key}"`);
  const photos = [media.hero, ...Object.values(media.services)].filter((p) => p !== null);
  for (const p of photos) {
    assert.match(p.src, /^\/(foto|lavori)\//, `${p.src} must live in public/foto/ or public/lavori/`);
    assert.ok(p.alt.trim() && p.width > 0 && p.height > 0, `${p.src} needs alt text and dimensions`);
  }
  for (const key of Object.keys(media.comparisons)) assert.ok(slugs.has(key), `media.comparisons has unknown service "${key}"`);
  const approved = [
    ...Object.values(media.comparisons).flat().filter((c) => c.status === 'approved').flatMap((c) => [c.before, c.after]),
    ...media.gallery.filter((g) => g.status === 'approved'),
  ];
  for (const p of approved) {
    assert.match(p.src ?? '', /^\/(foto|lavori)\//, `approved photo "${p.alt}" needs a real file in public/foto/ or public/lavori/`);
    assert.ok(p.alt.trim() && !/Segnaposto/.test(p.alt), `${p.src} needs real alt text`);
  }
});
