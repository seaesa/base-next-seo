import 'server-only';

import { env } from './env';

/** The root is the bare origin: Next prints the home canonical without a slash, so the sitemap must too. */
export const absoluteUrl = (path: string): string =>
  path === '/' ? env.SITE_URL : `${env.SITE_URL}${path}`;
