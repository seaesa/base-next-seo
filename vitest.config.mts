import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const src = fileURLToPath(new URL('src', import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@\//, replacement: `${src}/` },
      // `server-only` throws outside a React Server bundle; unit tests run plain Node.
      {
        find: 'server-only',
        replacement: fileURLToPath(new URL('vitest.server-only.ts', import.meta.url)),
      },
    ],
  },
  test: {
    include: ['src/**/*.spec.{ts,tsx}'],
    env: {
      SITE_URL: 'https://example.com',
      CMS_ADAPTER: 'mock',
      IMAGE_HOSTS: '',
      DRAFT_SECRET: 'test-draft-secret-of-32-characters!',
      REVALIDATE_SECRET: 'test-revalidate-secret-32-characters',
    },
    coverage: {
      provider: 'v8',
      include: ['src/lib/**', 'src/seo/**', 'src/content/**', 'src/i18n/**', 'src/proxy.ts'],
      exclude: [
        '**/*.tsx',
        'src/content/content.ts',
        'src/i18n/current-locale.ts',
        'src/content/mock/mock-entries.ts',
      ],
      thresholds: { lines: 90, branches: 85, functions: 90, statements: 90 },
    },
  },
});
