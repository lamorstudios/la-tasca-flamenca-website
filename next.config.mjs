/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // Nur noch EIN Standort (Berg am Laim). Alte Standort-URLs sauber per 301
    // auf den verbleibenden Standort weiterleiten (keine 404).
    const toBergAmLaim = '/standorte/berg-am-laim';
    return [
      { source: '/berg-am-laim', destination: toBergAmLaim, permanent: true },
      // Entfernte Standorte (alte WordPress- und interne URLs) → Berg am Laim
      { source: '/neuhausen', destination: toBergAmLaim, permanent: true },
      { source: '/standorte/neuhausen', destination: toBergAmLaim, permanent: true },
      { source: '/wolfratshausen', destination: toBergAmLaim, permanent: true },
      { source: '/location/wolfratshausen', destination: toBergAmLaim, permanent: true },
      { source: '/standorte/wolfratshausen', destination: toBergAmLaim, permanent: true },
      { source: '/mallorca', destination: toBergAmLaim, permanent: true },
      { source: '/peguera', destination: toBergAmLaim, permanent: true },
      { source: '/standorte/peguera', destination: toBergAmLaim, permanent: true },
      { source: '/standorte/mallorca', destination: toBergAmLaim, permanent: true },
      { source: '/about', destination: '/ueber-uns', permanent: true },
      // Entfernte Bereiche Foodtruck & Franchise → keine toten Links
      { source: '/foodtruck', destination: '/events-catering', permanent: true },
      { source: '/franchise', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
