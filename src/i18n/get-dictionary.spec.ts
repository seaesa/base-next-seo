import { describe, expect, it } from 'vitest';

import { fill, getDictionary } from './get-dictionary';
import { isLocale } from './locales';

describe('dictionaries', () => {
  it('fills placeholders and leaves unknown ones visible', () => {
    expect(fill(getDictionary('en').pagination.pageTitle, { title: 'Articles', page: 2 })).toBe(
      'Articles — page 2',
    );
    expect(fill('{a} {b}', { a: 1 })).toBe('1 {b}');
  });

  it('knows only the configured locales', () => {
    expect(isLocale('vi')).toBe(true);
    expect(isLocale('fr')).toBe(false);
  });
});
