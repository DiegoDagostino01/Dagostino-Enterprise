import type { BusinessConfig } from '../config/business.ts';

/** Returns a normalised origin (no trailing slash) or null if no valid public domain is configured. */
export function resolveSiteUrl(...candidates: (string | null | undefined)[]): string | null {
  for (const c of candidates) {
    if (!c) continue;
    try {
      const url = new URL(c);
      if (url.protocol === 'https:' || url.protocol === 'http:') return url.origin;
    } catch {
      /* ignore invalid values */
    }
  }
  return null;
}

export function canonicalUrl(siteUrl: string | null, path: string): string | null {
  if (!siteUrl) return null;
  return new URL(path, siteUrl).href;
}

/**
 * schema.org GeneralContractor data. Only produced when the domain, the confirmed legal name
 * and at least one public contact channel exist; otherwise null (nothing is emitted).
 */
export function businessJsonLd(b: BusinessConfig, siteUrl: string | null): Record<string, unknown> | null {
  const hasContact = Boolean(b.contact.phoneE164 || b.contact.email);
  if (!siteUrl || !b.legal.legalName || !hasContact) return null;

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: b.name,
    legalName: b.legal.legalName,
    url: `${siteUrl}/`,
    logo: `${siteUrl}${b.logo.basePath}-168.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: b.base.locality,
      addressRegion: b.base.province,
      addressCountry: 'IT',
    },
    areaServed: b.coverage.label,
  };
  if (b.contact.phoneE164) data.telephone = b.contact.phoneE164;
  if (b.contact.email) data.email = b.contact.email;
  if (b.legal.partitaIva) data.vatID = `IT${b.legal.partitaIva.replace(/^IT/i, '')}`;
  return data;
}
