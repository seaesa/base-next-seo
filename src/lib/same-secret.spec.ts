import { describe, expect, it } from 'vitest';

import { isSameSecret } from './same-secret';

describe('isSameSecret', () => {
  it('accepts only the exact secret', () => {
    expect(isSameSecret('abc', 'abc')).toBe(true);
    expect(isSameSecret('abd', 'abc')).toBe(false);
    expect(isSameSecret('ab', 'abc')).toBe(false);
    expect(isSameSecret(null, 'abc')).toBe(false);
  });
});
