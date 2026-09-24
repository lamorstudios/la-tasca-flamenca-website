import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';

// Statisch generieren (u. a. für statischen Export / Netlify Drop).
export const dynamic = 'force-static';

// KI-/Scraper-Bots, die nicht auf der Seite crawlen sollen. Normale
// Suchmaschinen (Google, Bing, DuckDuckGo …) sind bewusst NICHT betroffen.
const aiBots = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'CCBot',
  'ClaudeBot',
  'anthropic-ai',
  'Claude-Web',
  'Google-Extended',
  'Applebot-Extended',
  'Bytespider',
  'PerplexityBot',
  'Amazonbot',
  'meta-externalagent',
  'FacebookBot',
  'Diffbot',
  'Omgilibot',
  'ImagesiftBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Alle übrigen Crawler (inkl. Google/Bing) dürfen crawlen.
        userAgent: '*',
        allow: '/',
        disallow: ['/impressum', '/datenschutz', '/cookie-einstellungen'],
      },
      {
        // KI-/Scraper-Bots: komplett aussperren.
        userAgent: aiBots,
        disallow: '/',
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
