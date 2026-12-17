import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { proxy } from './proxy';

const call = (path: string) => proxy(new NextRequest(`https://example.com${path}`));

describe('proxy', () => {
  it('redirects a /vi path to its one unprefixed URL, keeping the query', () => {
    const response = call('/vi/blog?page=2');
    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('https://example.com/blog?page=2');
    expect(call('/vi').headers.get('location')).toBe('https://example.com/');
  });

  it('serves an unprefixed path from the default locale', () => {
    expect(call('/blog').headers.get('x-middleware-rewrite')).toBe('https://example.com/vi/blog');
  });

  it('passes other locales through, and does not take /english for /en', () => {
    expect(call('/en/blog').headers.get('x-middleware-rewrite')).toBeNull();
    expect(call('/english').headers.get('x-middleware-rewrite')).toBe(
      'https://example.com/vi/english',
    );
  });
});
