import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
  cacheComponents: true,
  // Off on purpose: with it, an unlisted slug is served as an App Shell first, so a missing post
  // streams a 404 page with status 200 (a soft 404). Off, the first visit renders blocking and
  // `notFound()` sends a real 404; the result is still cached as ISR.
  partialPrefetching: false,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // The CMS media hosts; `lib/env.ts` validates the same variable for the app.
    remotePatterns: (process.env.IMAGE_HOSTS ?? '')
      .split(',')
      .filter(Boolean)
      .map((hostname) => ({ protocol: 'https', hostname })),
  },
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
};

export default nextConfig;
