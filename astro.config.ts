// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { business } from './src/config/business.ts';
import { resolveSiteUrl } from './src/lib/seo.ts';
import devEnquiry from './src/integrations/dev-enquiry.ts';

// The sitemap and canonical URLs need the real domain: set SITE_URL or business.siteUrl.
const site = resolveSiteUrl(process.env.SITE_URL, business.siteUrl) ?? undefined;

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [devEnquiry(), ...(site ? [sitemap({ filter: (page) => !page.includes('/404') })] : [])],
});
