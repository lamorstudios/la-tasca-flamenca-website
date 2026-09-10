import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';

// Statisch generieren (u. a. für statischen Export / Netlify Drop).
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/impressum', '/datenschutz', '/cookie-einstellungen'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
