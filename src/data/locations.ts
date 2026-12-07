/**
 * ZENTRALE STANDORTDATEN — La Tasca Munich
 * =========================================================================
 * Dies ist die EINZIGE Quelle für Adressen, Telefonnummern, Öffnungszeiten,
 * Reservierungs- und Speisekarten-Links. Alle Seiten und Komponenten lesen
 * ausschließlich von hier. Änderungen bitte nur in dieser Datei vornehmen.
 *
 * Daten wurden aus öffentlich zugänglichen Quellen (Website, Google, Yelp,
 * TripAdvisor, Facebook, Instagram) recherchiert. Wo Angaben widersprüchlich
 * oder unbestätigt sind, ist dies mit "TODO: Daten durch Betreiber bestätigen"
 * markiert.
 * =========================================================================
 */

import { siteConfig } from './site';

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface OpeningHour {
  /** Wochentag */
  day: Weekday;
  /** Öffnungszeit "HH:MM" (24h). null = Ruhetag/geschlossen */
  open: string | null;
  /** Schließzeit "HH:MM" (24h). "24:00"/"00:00" = Mitternacht */
  close: string | null;
}

export interface Location {
  slug: string;
  name: string;
  /** Kurzform für Navigation/Chips */
  shortName: string;
  city: string;
  country: 'DE' | 'ES';
  region: string;
  street: string;
  postalCode: string;
  address: string;
  phone: string;
  /** Telefonnummer im tel:-Format (E.164 ohne Leerzeichen) */
  phoneHref: string;
  email?: string;
  openingHours: OpeningHour[];
  /** Zusatzhinweis zu Öffnungszeiten, z. B. abweichende Küchenzeiten */
  openingNote?: string;
  /** Externer Reservierungslink. Falls leer → Fallback auf Anruf/Kontakt. */
  reservationUrl?: string;
  /** Link zur Speisekarte (PDF oder Seite) */
  menuUrl?: string;
  /** Google-Maps-Routenlink */
  mapsUrl: string;
  /** Google-Maps-Embed-URL (erst nach Consent laden) */
  mapsEmbedUrl?: string;
  /** Geokoordinaten für strukturierte Daten */
  geo: { lat: number | null; lng: number | null };
  /** Haupt-/Hero-Bild (lokal). */
  image: string;
  /** Basis-Pfad der Standort-Galerie; erzeugt <base>-01…-04 (optional, sonst aus image abgeleitet). */
  galleryBase?: string;
  /** Kurze, individuelle Beschreibung (nicht auf allen Seiten identisch) */
  tagline: string;
  description: string;
  /** Besonderheiten des Standorts */
  highlights: string[];
  social?: {
    instagram?: string;
    facebook?: string;
    tripadvisor?: string;
  };
  /** Preisniveau für strukturierte Daten */
  priceRange: string;
}

/** Reihenfolge der Wochentage für Anzeige */
export const WEEKDAY_ORDER: Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const WEEKDAY_LABELS: Record<Weekday, { de: string; en: string; es: string; schema: string }> = {
  mon: { de: 'Montag', en: 'Monday', es: 'Lunes', schema: 'Monday' },
  tue: { de: 'Dienstag', en: 'Tuesday', es: 'Martes', schema: 'Tuesday' },
  wed: { de: 'Mittwoch', en: 'Wednesday', es: 'Miércoles', schema: 'Wednesday' },
  thu: { de: 'Donnerstag', en: 'Thursday', es: 'Jueves', schema: 'Thursday' },
  fri: { de: 'Freitag', en: 'Friday', es: 'Viernes', schema: 'Friday' },
  sat: { de: 'Samstag', en: 'Saturday', es: 'Sábado', schema: 'Saturday' },
  sun: { de: 'Sonntag', en: 'Sunday', es: 'Domingo', schema: 'Sunday' },
};

/**
 * Hilfsfunktion: gleiche Zeiten für mehrere Tage.
 */
function hours(days: Weekday[], open: string | null, close: string | null): OpeningHour[] {
  return days.map((day) => ({ day, open, close }));
}

export const locations: Location[] = [
  {
    slug: 'berg-am-laim',
    name: 'La Tasca Munich – Berg am Laim',
    shortName: 'Berg am Laim',
    city: 'München',
    country: 'DE',
    region: 'Bayern',
    street: 'Atelierstraße 5',
    // TODO: Postleitzahl bestätigen (Werksviertel-Mitte, i. d. R. 81671 München)
    postalCode: '81671',
    address: 'Atelierstraße 5, 81671 München',
    phone: '089 49059959',
    phoneHref: '+498949059959',
    openingHours: [...hours(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], '11:30', '00:00')],
    openingNote: 'TODO: Öffnungszeiten (evtl. abweichende Küchenzeiten) durch Betreiber bestätigen.',
    // Direkte Online-Reservierung über das DISH-Widget (zentral in site.ts).
    reservationUrl: siteConfig.dishUrl || undefined,
    menuUrl: undefined,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=La+Tasca+Munich+Atelierstra%C3%9Fe+5+M%C3%BCnchen+Werksviertel',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Atelierstra%C3%9Fe+5,+81671+M%C3%BCnchen&output=embed',
    geo: { lat: null, lng: null },
    image: '/images/standort/aussen.jpg',
    galleryBase: '/images/standort/impression',
    tagline: 'Spanische Küche im Werksviertel.',
    description:
      'Im lebendigen Werksviertel-Mitte, unweit des Ostbahnhofs, bringt La Tasca Munich mediterrane Leichtigkeit in ein junges Stadtquartier. Tapas, Paella und Sangria – mittags wie abends, zwischen Kultur, Konzerten und Feierabend.',
    highlights: [
      'Im Werksviertel-Mitte am Ostbahnhof',
      'Durchgehend warme Küche',
      'Ideal vor Konzert- und Kulturbesuchen',
    ],
    social: {},
    priceRange: '€€',
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getLocationSlugs(): string[] {
  return locations.map((l) => l.slug);
}
