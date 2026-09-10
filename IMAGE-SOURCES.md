# Bildquellen — La Tasca Munich

Dieses Projekt nutzt ein lokales Bildsystem (`<picture>` mit AVIF + WebP).
Aktuell sind **alle Bilder markenkonforme Platzhalter** (Eigenerzeugung via
`scripts/gen-placeholders.mjs`). Sie enthalten keine urheberrechtlich
geschützten Motive und können bedenkenlos veröffentlicht werden.

## Echte Fotos einsetzen

Die echten Restaurantfotos werden vom Betreiber bereitgestellt und ersetzen
die Platzhalter unter identischen Dateinamen. Zwei Wege:

1. **Manuell:** Fotos passend zuschneiden und als `.webp` **und** `.avif`
   (Hero/OG zusätzlich `.jpg`) unter `public/images/...` mit exakt den unten
   gelisteten Namen ablegen.
2. **Automatisch (lizenzfrei, Pexels):** `PEXELS_API_KEY` setzen und
   `npm run images` ausführen — lädt passende, lizenzfreie Fotos, schneidet
   sie zu und schreibt die richtigen Formate/Namen. Danach diese Datei prüfen.

## Aktueller Stand (2026-09-10)

| Datei | Größe | Ton | Herkunft | Lizenz |
|---|---|---|---|---|
| `public/images/hero/hero-restaurant-night.webp` | 2400×1350 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/og/og-default.webp` | 1200×630 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/food/tapas-closeup.webp` | 1400×1750 | muted | Eigenerzeugung (Platzhalter) | — |
| `public/images/food/paella-seafood.webp` | 1400×1750 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/food/sangria-table.webp` | 1400×1750 | stone | Eigenerzeugung (Platzhalter) | — |
| `public/images/food/tapas-detail.webp` | 1400×1750 | muted | Eigenerzeugung (Platzhalter) | — |
| `public/images/food/sharing-table.webp` | 1400×1750 | muted | Eigenerzeugung (Platzhalter) | — |
| `public/images/interiors/restaurant-interior.webp` | 1400×1750 | stone | Eigenerzeugung (Platzhalter) | — |
| `public/images/interiors/restaurant-modern.webp` | 1400×1750 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/interiors/atmosphere-evening.webp` | 2000×1200 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/events/private-event.webp` | 1600×1100 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/events/catering-spread.webp` | 1600×1100 | muted | Eigenerzeugung (Platzhalter) | — |
| `public/images/events/celebration.webp` | 1600×1100 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/events/foodtruck.webp` | 1600×1200 | muted | Eigenerzeugung (Platzhalter) | — |
| `public/images/gallery/gallery-guests-01.webp` | 1400×1750 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/gallery/gallery-mallorca-01.webp` | 1400×1750 | stone | Eigenerzeugung (Platzhalter) | — |
| `public/images/locations/location-berg-am-laim.webp` | 1600×1200 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/locations/location-berg-am-laim-01.webp` | 1400×1400 | muted | Eigenerzeugung (Platzhalter) | — |
| `public/images/locations/location-berg-am-laim-02.webp` | 1400×1400 | ink | Eigenerzeugung (Platzhalter) | — |
| `public/images/locations/location-berg-am-laim-03.webp` | 1400×1400 | stone | Eigenerzeugung (Platzhalter) | — |
| `public/images/locations/location-berg-am-laim-04.webp` | 1400×1400 | muted | Eigenerzeugung (Platzhalter) | — |
