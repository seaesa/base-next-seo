import 'server-only';

import { z } from 'zod';

const SECRET_MIN = 32;

const schema = z.object({
  /** Absolute origin used for canonical, hreflang, sitemap and Open Graph URLs. */
  SITE_URL: z.url().transform((url) => url.replace(/\/+$/, '')),
  CMS_ADAPTER: z.enum(['mock']),
  /** Hosts next/image may optimise (the CMS media host), comma separated. */
  IMAGE_HOSTS: z.string().transform((list) => list.split(',').filter(Boolean)),
  DRAFT_SECRET: z.string().min(SECRET_MIN),
  REVALIDATE_SECRET: z.string().min(SECRET_MIN),
});

// The only reader of process.env (node/no-process-env): every other file imports `env`.
export const env = schema.parse(process.env);
