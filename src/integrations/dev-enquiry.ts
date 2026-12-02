import type { AstroIntegration } from 'astro';
import { business } from '../config/business.ts';
import { validateEnquiry } from '../lib/enquiry.ts';
import { DEV_ENQUIRY_ENDPOINT } from '../lib/env.ts';

/**
 * Local-only enquiry endpoint for `astro dev`. It validates with the same rules as the browser,
 * never sends anything anywhere and does not exist in a build.
 * Include "#errore" in the description to simulate a delivery failure.
 */
export default function devEnquiry(): AstroIntegration {
  return {
    name: 'dev-enquiry',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        server.middlewares.use(DEV_ENQUIRY_ENDPOINT, (req, res) => {
          const send = (status: number, body: unknown) => {
            res.statusCode = status;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify(body));
          };
          if (req.method !== 'POST') return send(405, { ok: false });

          let raw = '';
          req.on('data', (chunk) => {
            raw += chunk;
            if (raw.length > 20_000) req.destroy();
          });
          req.on('end', () => {
            let data: Record<string, unknown>;
            try {
              data = JSON.parse(raw);
            } catch {
              return send(400, { ok: false });
            }
            const result = validateEnquiry(data, { requirePrivacy: Boolean(business.privacy.noticeUrl) });
            if (!result.ok) return send(422, { ok: false, errors: result.errors });
            if (result.value.descrizione.includes('#errore')) return send(500, { ok: false });
            logger.info(
              `Richiesta di prova ricevuta (NON inviata): tipo=${result.value.tipo}, località=${result.value.localita}${result.spam ? ' [spam]' : ''}`,
            );
            return send(200, { ok: true });
          });
        });
      },
    },
  };
}
