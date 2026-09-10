'use client';

import { MapPin, ExternalLink } from 'lucide-react';
import { useT } from '@/i18n/LanguageProvider';
import type { Location } from '@/data/locations';

/**
 * Standortkarte (Google Maps, klassischer Embed ohne API-Key).
 * Wird direkt für den aktiven Standort angezeigt – feste, responsive Höhe
 * (reservierter Platz → kein Layout-Shift). Darunter ein „Route planen"-Link,
 * der Google Maps in einem neuen Tab öffnet.
 *
 * Hinweis Datenschutz: Der Embed lädt Inhalte von Google. Soll die Karte wieder
 * erst nach Einwilligung geladen werden, kann der frühere Consent-Gate-Zustand
 * reaktiviert werden.
 */
export function MapConsentPlaceholder({ location }: { location: Location }) {
  const t = useT();

  return (
    <div>
      <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-stone/50 bg-stone/30 sm:h-[400px] lg:h-[440px]">
        {location.mapsEmbedUrl ? (
          <iframe
            src={location.mapsEmbedUrl}
            title={`Karte: ${location.name}`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper-light">
              <MapPin className="h-6 w-6" aria-hidden />
            </span>
            <p className="text-fluid-sm text-ink/70">{location.address}</p>
          </div>
        )}
      </div>

      <a
        href={location.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline mt-3 text-ink/80"
      >
        {t('action.openRoute')}
        <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}
