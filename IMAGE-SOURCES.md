# Bildquellen — La Tasca Munich

Alle Website-Bilder sind **echte, vom Betreiber bereitgestellte Fotos** von
La Tasca Munich (Berg am Laim). Keine Platzhalter, keine Stockbilder.

- Originale liegen in `./incoming-photos/` (20 Dateien, 2000×1336, JPG).
- Verarbeitung zu WebP + AVIF via `npm run images` (`scripts/build-images.mjs`).
- Ausgabe unter `public/images/…` (Website nutzt `<picture>` mit AVIF + WebP).
- Der finale Ausschnitt entsteht über die Slot-Seitenverhältnisse + CSS
  `object-cover`/`object-position` (kein hartes Vorschneiden), OG-Bild 1200×630.

## Zuordnung Original → Asset → Verwendung

| Original | Asset (`public/images/…`) | Verwendung |
|---|---|---|
| NEU - 00000027 (Innenraum, Wimpel) | `hero/hero-lokal` | Startseite-Hero **+** Franchise |
| NEU - 00000056 (Außen, „LA TASCA", Gäste) | `standort/aussen` | Standort-Hero, `/standorte`-Karte, Startseite-Teaser · Basis fürs OG-Bild |
| NEU - 00000056 (Ausschnitt) | `og/og-default` (1200×630) | Social-/SEO-Vorschau |
| NEU - 00000009 (Terrasse, Stuhlreihen) | `ambiente/terrasse` | Startseite · ExperienceSection |
| NEU - 00000037 (Sangría) | `drinks/sangria` | FoodSequence **+** Bar-&-Küche-Teaser |
| NEU - 00000061 (Espresso Martini) | `drinks/espresso-martini` | FoodSequence **+** Bar-&-Küche-Teaser |
| NEU - 00000060 (Mojito) | `drinks/mojito` | FoodSequence **+** Galerie |
| NEU - 00000054 (Kreidetafel) | `details/tageskarte` | Bar-&-Küche-Teaser |
| NEU - 00000011 (Fenstertisch) | `events/gedeckter-tisch` | Startseite · EventsSection |
| NEU - 00000002 (Olivenbaum-Tisch) | `events/terrassentisch` | Startseite · EventsSection |
| NEU - 00000047 (Cava-Kisten) | `events/cava` | Events & Catering |
| NEU - 00000058 (Service) | `galerie/service` | Startseite · Galerie |
| NEU - 00000028 (Wimpel/Korblampen) | `galerie/ambiente-bar` | Startseite · Galerie |
| NEU - 00000048 (Gitarre) | `galerie/gitarre` | Startseite · Galerie |
| NEU - 00000040 (Gastgeber-Porträt) | `about/gastgeber` | Über uns |
| NEU - 00000008 (Fassade) | `standort/impression-01` | Standort · Galerie |
| NEU - 00000033 (Espressomaschine) | `standort/impression-02` | Standort · Galerie |
| NEU - 00000059 (L'Estornell-Schild) | `standort/impression-03` | Standort · Galerie |
| NEU - 00000042 (Rioja-Wein) | `standort/impression-04` | Standort · Galerie |
| NEU - 00000043 (Stier-/Serviettendetail) | `foodtruck/spanisch` | Foodtruck — **TEMP/TODO**, später gegen echtes Foodtruck-Foto tauschen |
| NEU - 00000018 (Barflaschen) | — | **Reserve** (nicht platziert, jederzeit einsetzbar) |

## Neue Fotos einsetzen

Neue/aktualisierte Originale in `./incoming-photos/` ablegen (gleicher
Dateiname wie in `scripts/build-images.mjs`) und `npm run images` ausführen.
Für ein echtes Foodtruck-Foto: Datei als `NEU - 00000043.jpg` ersetzen (oder
den Eintrag `foodtruck/spanisch` in `scripts/build-images.mjs` anpassen).
