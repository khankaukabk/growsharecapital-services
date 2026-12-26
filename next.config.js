// File: next.config.js
/** @type {import('next').NextConfig} */

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
];

const nextConfig = {
  turbopack: {},

  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },

  async redirects() {
    return [
      {
        source: '/web-development',
        destination: '/',
        permanent: true,
      },
      {
        source: '/web-development/terms',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/web',
        destination: '/',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/',
        permanent: true,
      },
      {
        source: '/services/web-development',
        destination: '/',
        permanent: true,
      },
      {
        source: '/services/web-development/terms',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/safuras',
        destination: 'https://safuras.growsharecapital.org',
        permanent: true,
      },
      {
        source: '/safuras/:path*',
        destination: 'https://safuras.growsharecapital.org/:path*',
        permanent: true,
      },
      {
        source: '/bakery',
        destination: 'https://safuras.growsharecapital.org/bakery',
        permanent: true,
      },
      {
        source: '/safuras-bakery',
        destination: 'https://safuras.growsharecapital.org/bakery',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
