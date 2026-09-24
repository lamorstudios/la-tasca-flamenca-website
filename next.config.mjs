/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reiner statischer Export → out/ (keine SSR-/Netlify-Functions, keine
  // Runtime-Kosten). Weiterleitungen/Header laufen über public/_redirects
  // bzw. public/_headers (von Netlify ausgewertet).
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
