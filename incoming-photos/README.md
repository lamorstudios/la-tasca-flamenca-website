# Foto-Upload → Zuordnung (freigegeben)

Lade die **20 Original-Fotos** in genau diesen Ordner. Benenne sie mit der
**Nummer aus der Sende-Reihenfolge** (01–20), damit die Zuordnung eindeutig ist:

`01.jpg, 02.jpg, … 20.jpg` (Endung egal: jpg/jpeg/png/heic/tif — hohe Auflösung
bevorzugt). Reihenfolge = wie im Chat gesendet (siehe „Motiv" unten).

Diese Originale werden **nicht** deployt. Ich wandle sie in WebP/AVIF um und
lege sie unter den unten genannten Ziel-Namen in `public/images/…` ab.

---

## Motiv → Ziel-Asset → Seite/Sektion → Rolle

| Nr | Motiv | Ziel-Asset (public/images/…) | Seite · Sektion · Rolle |
|----|-------|------------------------------|--------------------------|
| 01 | Kreidetafel „Verduras" | `details/tageskarte` | Start · SignatureDishes · Editorial (tall) |
| 02 | Außen/Terrasse „LA TASCA" + Gäste | `standort/aussen` | Start-Teaser · `/standorte`-Karte · Standort-Hero · **+ OG-Bild** (3–4× – bewusst) |
| 03 | Service am Fenster | `galerie/service` | Start · Galerie · Grid |
| 04 | Holzschild „L'ESTORNELL" | `standort/impression-03` | Standort · Galerie |
| 05 | Mojito | `drinks/mojito` | Start · FoodSequence **+** Galerie |
| 06 | Espresso Martini | `drinks/espresso-martini` | Start · FoodSequence **+** SignatureDishes |
| 07 | Rioja-Weinkühlschrank | `standort/impression-04` | Standort · Galerie |
| 08 | Stier-/Servietten-Detail | `foodtruck/spanisch` | Foodtruck · Hero — **TEMP/TODO** (später gegen echtes Foodtruck-Foto tauschen) |
| 09 | Cava-Kisten „Juvé & Camps" | `events/cava` | Events & Catering · Hero |
| 10 | Spanische Gitarre | `galerie/gitarre` | Start · Galerie · Grid |
| 11 | Gastgeber-Porträt (Sangria) | `about/gastgeber` | Über uns · großes Editorial |
| 12 | Espressomaschine „Ducale" | `standort/impression-02` | Standort · Galerie |
| 13 | Sangria-Glas | `drinks/sangria` | Start · FoodSequence **+** SignatureDishes |
| 14 | Fassade „LA TASCA" (gold) | `standort/impression-01` | Standort · Galerie |
| 15 | Olivenbaum-Terrassentisch | `events/terrassentisch` | Start · EventsSection · Editorial |
| 16 | Terrasse, Stuhlreihen (Tag) | `ambiente/terrasse` | Start · ExperienceSection · breites Editorial |
| 17 | Fenstertisch mit Kreidekarte | `events/gedeckter-tisch` | Start · EventsSection · Editorial |
| 18 | Barflaschen mit Ausgießern | *(Reserve – vorerst nicht platziert)* | Ersatz-Detail, jederzeit einsetzbar |
| 19 | Innenraum + Spanien-Wimpel | `hero/hero-lokal` | Start · **Hero** · **+ Franchise** (2× – bewusst) |
| 20 | Wimpel/Korblampen an der Bar | `galerie/ambiente-bar` | Start · Galerie · Grid |

---

## Berücksichtigte Freigabe-Anpassungen

1. **Hero** = #19 (`hero/hero-lokal`).
2. **FoodSequence/SignatureDishes**: Drinks/Detail-Bilder bleiben; sichtbare
   **Copy wird angepasst** („Aus Bar & Küche" – spanischer Genuss, Drinks,
   Klassiker, gemeinsamer Abend). Nur Text, kein Layout/Design.
3. **Franchise** = #19 (Wiederverwendung, **nicht** der Wein). #07 (Rioja)
   wandert in die **Standort-Galerie**.
4. **Foodtruck** = #08 als **temporäres Asset (TODO)**, leicht austauschbar.
5. **Zuschnitt**: pro Bild sinnvolles `object-position` (kein stumpfes „center",
   wo das Hauptmotiv sonst abgeschnitten würde). Aspect Ratios & Layout bleiben.
6. Mehrfachverwendung starker Fotos ausdrücklich erlaubt; nicht jedes Foto muss
   genau einmal vorkommen (#18 bleibt Reserve).

Sobald die Dateien hier liegen, verarbeite ich sie, baue sie ein, passe die
FoodSequence-/SignatureDishes-Copy an und prüfe TypeScript/ESLint/Build,
Bildsystem sowie Desktop/Mobile.
