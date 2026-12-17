import { describe, expect, it } from 'vitest';

import { formatDate } from './format-date';

describe('formatDate', () => {
  it('dates in Vietnam time, so a post published at 01:00 +07 is not shown a day early', () => {
    expect(formatDate('vi', '2026-12-01T01:00:00+07:00')).toContain('2026');
    expect(formatDate('en', '2026-12-01T01:00:00+07:00')).toMatch(
      /December 1, 2026|1 December 2026/,
    );
  });
});
