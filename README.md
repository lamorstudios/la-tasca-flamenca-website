# La Tasca Munich — Website

Eigenständige Website für **La Tasca Munich** – Bar de Tapas & Restaurant,
Berg am Laim (München). Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS.

## Schnellstart

```bash
npm install
npm run dev        # http://localhost:3000
```

## Skripte

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build |
| `npm run start` | Produktions-Server (nach build) |
| `npm run lint` | ESLint |
| `npm run placeholders` | Marken-Platzhalter für alle Bilder erzeugen |
| `npm run images` | Echte, lizenzfreie Fotos laden (Pexels-Key nötig) |

## Bilder

Das Bildsystem nutzt `<picture>` mit **AVIF + WebP** und lokalen Dateien unter
`public/images/…`. Die Bild-Slots sind zentral in `scripts/slots.mjs` definiert.

- **Aktuell:** hochwertige, markenkonforme Platzhalter (Eigenerzeugung).
- **Echte Fotos einsetzen:** Dateien mit identischen Namen (`.webp` **und**
  `.avif`, Hero/OG zusätzlich `.jpg`) unter `public/images/…` ablegen —
  **oder** `PEXELS_API_KEY` in `.env` setzen und `npm run images` ausführen.

Herkunft und Lizenz aller Bilder: siehe `IMAGE-SOURCES.md`.

## Inhalte pflegen

- **Texte / Übersetzungen:** `src/i18n/dictionaries/` (Deutsch ist die
  Referenzsprache, Englisch/Spanisch fallen darauf zurück).
- **Standortdaten:** `src/data/locations.ts` (aktuell ein Standort: Berg am Laim).
- **Seiten:** `src/app/…` (App Router).

## Deployment (Netlify)

Repository mit Netlify verbinden — `netlify.toml` ist konfiguriert
(`@netlify/plugin-nextjs`, Node 22). Redirects (`next.config.mjs` bzw.
`public/_redirects`) und Cache-Header (`public/_headers`) sind hinterlegt.

## Struktur

```
src/
  app/            Seiten (App Router)
  components/     UI-, Section- und Feature-Komponenten
  data/           Standortdaten
  i18n/           Sprach-System (de/en/es)
  lib/            Hilfsfunktionen
public/images/    Lokale Bilder (webp + avif)
scripts/          Bild-Slots + Generatoren
```
