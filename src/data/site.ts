/**
 * ZENTRALE SEITEN-KONFIGURATION
 * =========================================================================
 * Announcement Bar, Navigation, Social-Links, Marken-Basisdaten.
 * Änderungen an Ankündigung / Social Media hier zentral pflegen.
 * =========================================================================
 */

export const siteConfig = {
  name: 'La Tasca Munich',
  legalName: 'La Tasca Munich', // TODO: vollständige Firmierung durch Betreiber bestätigen
  shortDescription:
    'Bar de Tapas & Restaurant. Authentische spanische Küche, lebendige Abende und das Gefühl, für ein paar Stunden woanders zu sein.',
  // Produktions-Domain (vom Betreiber im Impressum bestätigt).
  url: 'https://www.latascamunich.de',
  locale: 'de_DE',
  // Zentrale Kontaktdaten (Hauptstandort). Standortbezogene Daten in locations.ts.
  contactEmail: 'info@latascamunich.de',
  // WhatsApp-Nummer NUR Ziffern inkl. Ländervorwahl, z. B. '491701234567'.
  // Leer = WhatsApp-Button wird ausgeblendet (aktuell bewusst deaktiviert).
  whatsapp: '',
  // Direkte Online-Tischreservierung über das offizielle DISH-Reservierungs-
  // Widget (reservation.dish.co). Ein Klick führt den Gast direkt zur Buchung –
  // bewusst NICHT über Google. Leer = Reservierungs-Buttons ausgeblendet.
  dishUrl: 'https://reservation.dish.co/widget/hydra-eea6b7db-8af4-4994-b7d8-fcec282e4031',
  social: {
    instagram: 'https://www.instagram.com/latascaflamenca_mallorca/', // TODO: Haupt-Instagram bestätigen
    facebook: 'https://www.facebook.com/Latascaflamenca.bardetapas/',
    tripadvisor:
      'https://www.tripadvisor.com/Restaurant_Review-g187309-d964443-Reviews-La_Tasca_Flamenca-Munich_Upper_Bavaria_Bavaria.html',
  },
};

/**
 * Announcement Bar — schmaler Hinweis oberhalb der Navigation.
 * `enabled: false` blendet die Leiste vollständig aus.
 */
export const announcement = {
  enabled: true,
  // TODO: Inhalt durch Betreiber anpassen (Events, Feiertage, neue Karte …)
  messageKey: 'announcement.default',
  // Optionaler Link. href leer → kein Link.
  href: '/events-catering',
  linkKey: 'announcement.cta',
};

export type NavItem = {
  labelKey: string;
  href: string;
  /** Kennzeichnet den Standort-Eintrag für das Mega-Menü */
  isLocations?: boolean;
};

export const primaryNav: NavItem[] = [
  { labelKey: 'nav.about', href: '/ueber-uns' },
  { labelKey: 'nav.locations', href: '/standorte', isLocations: true },
  { labelKey: 'nav.menu', href: '/speisekarte' },
  { labelKey: 'nav.events', href: '/events-catering' },
  { labelKey: 'nav.contact', href: '/kontakt' },
];

export const footerNav = {
  discover: [
    { labelKey: 'nav.about', href: '/ueber-uns' },
    { labelKey: 'nav.menu', href: '/speisekarte' },
    { labelKey: 'nav.events', href: '/events-catering' },
    { labelKey: 'nav.careers', href: '/karriere' },
  ],
  legal: [
    { labelKey: 'nav.imprint', href: '/impressum' },
    { labelKey: 'nav.privacy', href: '/datenschutz' },
    { labelKey: 'nav.cookies', href: '/cookie-einstellungen' },
  ],
};
