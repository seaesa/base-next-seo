import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';
import { z } from 'zod';

import { CONTENT_TAG } from '@/content/content';
import { env } from '@/lib/env';
import { isSameSecret } from '@/lib/same-secret';

const UNAUTHORIZED = 401;
const BAD_REQUEST = 400;
const TAGS_MAX = 50;

const bodySchema = z.object({
  tags: z.array(z.string().min(1)).max(TAGS_MAX).default([CONTENT_TAG]),
});

/**
 * The CMS webhook: `POST /api/revalidate` with `Authorization: Bearer <REVALIDATE_SECRET>` and
 * `{ "tags": ["post:vi:slug"] }` (no body = the whole site). Pages are served stale while they
 * regenerate in the background, so a publish never shows a slow page.
 */
export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? null;
  if (!isSameSecret(token, env.REVALIDATE_SECRET))
    return new Response('Unauthorized', { status: UNAUTHORIZED });
  const body = bodySchema.safeParse(await request.json().catch(() => ({})));
  if (!body.success)
    return Response.json({ error: z.prettifyError(body.error) }, { status: BAD_REQUEST });
  for (const tag of body.data.tags) revalidateTag(tag, 'max');
  return Response.json({ revalidated: body.data.tags });
}
