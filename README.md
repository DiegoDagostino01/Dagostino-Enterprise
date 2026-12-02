# Sito D'Agostino Enterprise LTD

Italian website for D'Agostino Enterprise LTD, a general building contractor based in Anzio (RM), serving
"Anzio e località entro 40 km". Primary journey: homepage → service or project → **Richiedi un preventivo**.

## Stack and why

- **Astro 7 (static output) + TypeScript (strict)**: the stack already chosen in this repository. Every page is
  pre-rendered HTML, so the site is fast, cheap to host on any static host and needs no server for content.
  Small client scripts only for the mobile menu, gallery filters, quote starter and enquiry form.
- **@astrojs/sitemap**: only active when a real domain is configured.
- **Fonts** (self-hosted via Fontsource, no third-party requests): Bricolage Grotesque (headings),
  Atkinson Hyperlegible (body, chosen for legibility).
- No analytics, maps, embeds or other third-party integrations.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321 - shows drafts/samples with "Da confermare"/"Esempio" badges
npm test           # unit + content-rule tests (node --test)
npm run check      # astro/TypeScript type-check
npm run build      # production build to dist/ + post-build leak check
npm run preview    # serve dist/ locally (what visitors will see)
npm run verify     # check + test + build
```

In `npm run dev` the enquiry form posts to a **local mock** (`src/integrations/dev-enquiry.ts`). Nothing is sent
anywhere. Write `#errore` in the description to simulate a delivery failure.

## Draft vs. published content

Every claim carries `status: 'approved' | 'draft'`.

- `draft` (samples, unconfirmed services, quote inclusions, credentials, reviews) is shown **only in `npm run dev`**,
  with a dashed outline and a badge.
- Production builds drop all drafts. Sections with nothing approved disappear (selected projects, references,
  "Lavori realizzati" menu item). **`/lavori-realizzati/` and case-study pages are not generated at all** until at
  least one project is approved.
- `scripts/check-dist.mjs` runs after every build and **fails the build** if sample/draft markers or dev-only URLs
  reach `dist/`, or if built CSS contains non-ASCII characters (CSS can be served without a charset).

## Where to update things

| What | File |
| --- | --- |
| Company name, base, 40 km coverage, phone/email/WhatsApp, hours, legal name, P. IVA, domain, privacy notice URL | [src/config/business.ts](src/config/business.ts) |
| Homepage H1 and intro | `copy` object at the top of [src/pages/index.astro](src/pages/index.astro) |
| Service copy, offer lists (per-item `status`), "cosa inviarci", materials explanations | [src/content/services.ts](src/content/services.ts) |
| "Come lavoriamo" steps, quote includes/excludes, changes policy | [src/content/process.ts](src/content/process.ts) |
| Projects / case studies (brief, challenge, work, result, locality, photos) | [src/content/projects.ts](src/content/projects.ts) + photos in `public/lavori/<slug>/` |
| Reviews (linked to a project) and credentials (tied to the work they cover) | [src/content/proof.ts](src/content/proof.ts) |
| Colours, spacing, type scale | [src/styles/tokens.css](src/styles/tokens.css) |
| Enquiry endpoint, domain | `.env` (see [.env.example](.env.example)) |

### Logo

The supplied terracotta-and-charcoal mark is at `Assets/Logo.png` (master). Web versions live in `public/brand/`
(56/112/168 px PNG + WebP for the header, 16/32 px favicons, 180 px Apple touch icon). The mark was checked at 16 and
32 px and still reads (arch and pediment), so it is used as favicon. The company name is **live text** next to the
mark, never part of the artwork. After replacing the master file, regenerate with:

```bash
pip install pillow
python scripts/optimise-logo.py
```

### Adding a real project

1. Put the client-approved photos in `public/lavori/<slug>/` (own photos of that job only, never stock or generated).
2. Add an entry in `src/content/projects.ts` with `status: 'approved'`, the locality the client agreed to show, a
   one-line `result`, and `images` with `src`, `alt`, `stage` (`prima`/`durante`/`dopo`), `width`, `height`.
3. Delete the `esempio-*` samples once real projects exist.
4. `npm test` enforces: approved projects need real photos with alt text and no sample text; approved reviews must
   point to an approved project; credentials must say what work they apply to.

The gallery filters show only categories that have approved projects; the service pages link to related projects
automatically and show nothing if there are none.

## Enquiry form

- Fields: tipo di lavoro, comune o CAP, nome, preferred contact method + phone or email, description. Shared
  validation in [src/lib/enquiry.ts](src/lib/enquiry.ts) (browser and dev mock use the same rules), honeypot field,
  accessible labels, error summary, inline errors, `aria-invalid`.
- The homepage quote starter carries tipo + comune/CAP to the full form via `sessionStorage` (never in the URL).
  Service pages preselect only the job type (`/contatti/?tipo=murature`).
- A success message appears **only** when the endpoint answers 2xx and does not return `{"ok": false}`.
- **Production:** the live form is enabled only when `PUBLIC_ENQUIRY_ENDPOINT` **and** `business.privacy.noticeUrl`
  are set. Otherwise the page shows "Il modulo di richiesta online non è ancora attivo" plus any confirmed phone/email/
  WhatsApp. With no confirmed contacts at all it says the contacts will be published soon.
- The endpoint must accept `POST` JSON: `{tipo, localita, nome, contatto, telefono, email, descrizione, sito, privacy}`.
  It must re-validate server-side, drop requests where `sito` (honeypot) is filled, rate-limit, and store/forward data
  according to the approved privacy notice. If it is a third-party form service, it must be covered by that notice.
- **No file uploads** until there is secure delivery, file-type/size validation and abuse controls. The form tells
  visitors that photos/measurements will be requested after the first contact.

## SEO

- Italian `<title>`/description per page, `lang="it"`, `og:locale it_IT`.
- Canonical URLs and `sitemap-index.xml` only when `SITE_URL` (or `business.siteUrl`) is set. The sitemap contains
  only pages that exist in the build (no 404, no gallery until projects are approved).
- `GeneralContractor` JSON-LD on the homepage only when the domain, the confirmed legal name and at least one public
  contact exist (`businessJsonLd` in [src/lib/seo.ts](src/lib/seo.ts)).
- No per-town landing pages. The service area page explains that coverage is confirmed after the enquiry.

Where integrations would go, if approved later: analytics or a consent banner → `src/layouts/Base.astro` `<head>`
(only with an approved cookie/privacy setup); a map → `src/pages/zona-di-intervento.astro` (currently a schematic,
non-scale diagram on purpose).

## Accessibility

Target: WCAG 2.2 AA. Checked so far: keyboard navigation (skip link, mobile menu with Escape and focus return,
gallery filter buttons with `aria-pressed` and a live count, form error summary focus), visible focus rings,
no horizontal scroll at 320/375 px, 44-48 px touch targets, reduced-motion support, and token contrast
(all text pairs at least 4.5:1, for example terracotta text 5.6:1 and button text 6.4:1). This is not a compliance
claim: a manual audit with screen readers (NVDA/VoiceOver) is still needed before launch.

## Owner checklist (Cosa deve confermare il titolare prima del lancio)

**Business details** (`src/config/business.ts`)
- [ ] Exact legal name and legal form ("LTD" is unusual for an Italian company: confirm S.r.l./ditta individuale/etc.)
- [ ] Partita IVA, registered office (if it should be published in the footer)
- [ ] Phone, email, WhatsApp (only if it is an approved business channel), opening hours
- [ ] Domain name
- [ ] How the 40 km is measured (road or straight line). No automatic checker until agreed.

**Content**
- [ ] Each offer item on the three service pages (`services.ts`): switch to `approved` or delete
- [ ] "Come lavoriamo": steps text, what the written quote includes/excludes, how changes are agreed. No free
      surveys or fixed prices unless confirmed.
- [ ] Whether business/trade clients (Imprese) are served. If yes, with distinct content, a separate route can be added.
- [ ] Real projects with client consent, photos and approved locality
- [ ] Reviews with client consent; insurance/registrations/guarantees with proof

**Before collecting enquiries**
- [ ] Approved privacy notice (informativa ex art. 13 GDPR) published, URL set in `privacy.noticeUrl`
- [ ] Enquiry endpoint chosen and configured (`PUBLIC_ENQUIRY_ENDPOINT`), tested end-to-end with a real test message
- [ ] Footer legal details reviewed

## Project structure

```
src/config/business.ts      business facts (single source of truth)
src/content/*.ts            services, process, projects, reviews/credentials
src/lib/                    publishing rules, validation, SEO helpers, navigation (+ tests)
src/components/             header, footer, quote starter, enquiry form, gallery, cards…
src/layouts/Base.astro      HTML shell, meta, favicon, dev banner
src/pages/                  routes (Italian slugs)
src/integrations/           dev-only enquiry mock
scripts/                    logo optimiser, post-build leak check
```
