import { defineConfig, devices } from '@playwright/test';

const PORT = 3400;
const BASE_URL = `http://localhost:${PORT}`;

/** The SEO crawl runs against a production build: dev mode renders and caches differently. */
export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.e2e-spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: BASE_URL, ...devices['Desktop Chrome'], channel: process.env.PW_CHANNEL },
  webServer: {
    command: `pnpm build && pnpm start --port ${PORT}`,
    url: `${BASE_URL}/robots.txt`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
    // The crawl checks absolute URLs against this origin.
    env: { SITE_URL: BASE_URL },
  },
});
