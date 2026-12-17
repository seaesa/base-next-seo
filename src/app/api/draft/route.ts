import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';

import { env } from '@/lib/env';
import { isSameSecret } from '@/lib/same-secret';

const UNAUTHORIZED = 401;

/** Only a path on this site, so the preview link cannot redirect elsewhere (open redirect). */
const safePath = (path: string | null) =>
  path?.startsWith('/') && !path.startsWith('//') ? path : '/';

/**
 * The CMS preview button: `/api/draft?secret=…&path=/blog/x` turns draft mode on and opens the
 * page; `/api/draft?exit=1&path=…` turns it off.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const mode = await draftMode();
  if (searchParams.has('exit')) {
    mode.disable();
    redirect(safePath(searchParams.get('path')));
  }
  if (!isSameSecret(searchParams.get('secret'), env.DRAFT_SECRET)) {
    return new Response('Invalid secret', { status: UNAUTHORIZED });
  }
  mode.enable();
  redirect(safePath(searchParams.get('path')));
}
