/**
 * Zentrale Bild-Slot-Definition — genutzt von:
 *   - scripts/gen-placeholders.mjs  (erzeugt hochwertige Marken-Platzhalter)
 *   - scripts/fetch-images.mjs      (holt echte, lizenzfreie Fotos von Pexels)
 *
 * Jeder Slot: { file, tone, size, query, alt, jpg? }
 * Ordnerstruktur: hero / food / interiors / locations / events / gallery / og
 * Dateinamen: nur Kleinbuchstaben, Bindestriche, keine Umlaute/Leerzeichen.
 *
 * Ein Standort: Berg am Laim (München).
 */

export const locationBases = {
  'berg-am-laim': 'images/locations/location-berg-am-laim',
};

const galleryThemes = [
  ['tapas close up gourmet plating', 'muted'],
  ['restaurant interior warm candlelight', 'ink'],
  ['red wine glass table', 'stone'],
  ['spanish food sharing table', 'muted'],
];

const locationGallery = Object.entries(locationBases).flatMap(([slug, base]) =>
  galleryThemes.map(([query, tone], i) => ({
    file: `${base}-0${i + 1}`,
    tone,
    size: [1400, 1400],
    query,
    alt: `La Tasca Munich ${slug} – Eindruck ${i + 1}`,
  }))
);

export const slots = [
  // Hero + Open Graph
  { file: 'images/hero/hero-restaurant-night', tone: 'ink', size: [2400, 1350], query: 'elegant restaurant interior evening candlelight dark', alt: 'Abendstimmung im Restaurant' },
  { file: 'images/og/og-default', tone: 'ink', size: [1200, 630], jpg: true, query: 'elegant spanish restaurant table candlelight', alt: 'La Tasca Munich — Bar de Tapas & Restaurant' },

  // Food
  { file: 'images/food/tapas-closeup', tone: 'muted', size: [1400, 1750], query: 'spanish tapas close up gourmet plating', alt: 'Tapas, elegant angerichtet' },
  { file: 'images/food/paella-seafood', tone: 'ink', size: [1400, 1750], query: 'paella pan seafood saffron', alt: 'Frische Paella aus der Pfanne' },
  { file: 'images/food/sangria-table', tone: 'stone', size: [1400, 1750], query: 'sangria glass red wine bar', alt: 'Sangria und spanischer Wein' },
  { file: 'images/food/tapas-detail', tone: 'muted', size: [1400, 1750], query: 'gourmet spanish food plating close up', alt: 'Spanische Küche, Detail' },
  { file: 'images/food/sharing-table', tone: 'muted', size: [1400, 1750], query: 'spanish food sharing hands table', alt: 'Spanische Küche zum Teilen' },

  // Interiors
  { file: 'images/interiors/restaurant-interior', tone: 'stone', size: [1400, 1750], query: 'restaurant interior warm wood design', alt: 'Restaurant-Interieur' },
  { file: 'images/interiors/restaurant-modern', tone: 'ink', size: [1400, 1750], query: 'modern restaurant interior design elegant', alt: 'Modernes Restaurant-Interieur' },
  { file: 'images/interiors/atmosphere-evening', tone: 'ink', size: [2000, 1200], query: 'restaurant dinner table candlelight night ambience', alt: 'Abendstimmung am Tisch' },

  // Events
  { file: 'images/events/private-event', tone: 'ink', size: [1600, 1100], query: 'private dining elegant table setting', alt: 'Privates Dinner, gedeckter Tisch' },
  { file: 'images/events/catering-spread', tone: 'muted', size: [1600, 1100], query: 'catering food platter spanish tapas spread', alt: 'Catering: spanische Auswahl' },
  { file: 'images/events/celebration', tone: 'ink', size: [1600, 1100], query: 'people celebrating dinner wine toast', alt: 'Feiern und Anstoßen' },
  { file: 'images/events/foodtruck', tone: 'muted', size: [1600, 1200], query: 'food truck street food evening', alt: 'Foodtruck' },

  // Gallery
  { file: 'images/gallery/gallery-guests-01', tone: 'ink', size: [1400, 1750], query: 'friends dining restaurant candid evening', alt: 'Gäste beim gemeinsamen Essen' },
  { file: 'images/gallery/gallery-mallorca-01', tone: 'stone', size: [1400, 1750], query: 'mediterranean terrace sunset dinner', alt: 'Mediterrane Atmosphäre' },

  // Standort
  { file: locationBases['berg-am-laim'], tone: 'ink', size: [1600, 1200], query: 'modern bar restaurant interior industrial munich', alt: 'La Tasca Munich – Berg am Laim' },

  ...locationGallery,
];

export const TONES = {
  ink: [[13, 13, 13], [40, 38, 36]],
  stone: [[221, 214, 202], [176, 168, 152]],
  muted: [[120, 116, 110], [72, 68, 62]],
};
