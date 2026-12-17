import { describe, expect, it, vi } from 'vitest';

import { numberedPages, pageCountOf, pageOf } from './page-number';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('not found');
  },
}));

describe('page numbers', () => {
  it('reads only canonical numbered pages', () => {
    expect(pageOf('3')).toBe(3);
    for (const raw of ['1', '0', '02', 'x', '2.5']) expect(() => pageOf(raw)).toThrow('not found');
  });

  it('counts pages and lists the numbered ones', () => {
    expect(pageCountOf(0, 10)).toBe(1);
    expect(pageCountOf(21, 10)).toBe(3);
    expect(numberedPages(1)).toEqual([]);
    expect(numberedPages(3)).toEqual(['2', '3']);
  });
});
