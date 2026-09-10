/**
 * DEUTSCH — Master-Wörterbuch (Standardsprache).
 * Alle anderen Sprachen fallen bei fehlenden Schlüsseln auf Deutsch zurück.
 */
const de = {
  // Announcement
  'announcement.default': 'Neu: Reserviere deinen Tisch für laue Sommerabende.',
  'announcement.cta': 'Event anfragen',

  // Navigation
  'nav.about': 'Über uns',
  'nav.locations': 'Standorte',
  'nav.menu': 'Speisekarte',
  'nav.events': 'Events & Catering',
  'nav.franchise': 'Franchise',
  'nav.contact': 'Kontakt',
  'nav.foodtruck': 'Foodtruck',
  'nav.careers': 'Karriere',
  'nav.imprint': 'Impressum',
  'nav.privacy': 'Datenschutz',
  'nav.cookies': 'Cookie-Einstellungen',
  'nav.home': 'Startseite',

  // Actions (wiederverwendet)
  'action.reserve': 'Tisch reservieren',
  'action.reserveShort': 'Reservieren',
  'action.discoverLocation': 'Standort entdecken',
  'action.viewMenu': 'Speisekarte ansehen',
  'action.discoverMenu': 'Speisekarte entdecken',
  'action.call': 'Anrufen',
  'action.route': 'Route',
  'action.openRoute': 'Route öffnen',
  'action.details': 'Details ansehen',
  'action.chooseLocation': 'Standort wählen',
  'action.requestEvent': 'Event anfragen',
  'action.allLocations': 'Alle Standorte',
  'action.backHome': 'Zurück zur Startseite',
  'action.more': 'Mehr erfahren',

  // Skip link / a11y
  'a11y.skip': 'Zum Inhalt springen',
  'a11y.menuOpen': 'Menü öffnen',
  'a11y.menuClose': 'Menü schließen',
  'a11y.langSwitch': 'Sprache wählen',

  // Öffnungsstatus
  'hours.open': 'Jetzt geöffnet',
  'hours.closed': 'Geschlossen',
  'hours.today': 'Heute',
  'hours.restday': 'Ruhetag',
  'hours.title': 'Öffnungszeiten',

  // Hero
  'hero.headline': 'Für Abende, die bleiben.',
  'hero.subline':
    'Tapas, Drinks und Nächte, die länger werden. Mitten in München.',
  'hero.scroll': 'Scroll',

  // Marken-Intro
  'intro.eyebrow': 'Bar de Tapas',
  'intro.headline': 'Gutes Essen wird geteilt.',
  'intro.text':
    'Kleine Teller, lange Gespräche, Abende, die später enden als geplant. Spanische Küche ohne Klischees – ehrlich, direkt, zum Teilen.',
  'intro.text2':
    'Als eines der ersten traditionellen spanischen Restaurants Münchens gestartet – heute in Berg am Laim zu Hause.',

  // Standortübersicht
  'locations.eyebrow': 'Standort',
  'locations.headline': 'Zu Gast in Berg am Laim.',
  'locations.subline':
    'Spanische Küche in München – mitten im Werksviertel, Berg am Laim.',
  'locations.detailsFor': 'Details zu {name}',

  // Bar & Küche (Teaser)
  'dishes.eyebrow': 'Bar & Küche',
  'dishes.headline': 'Kleine Teller. Lange Abende.',
  'dishes.subline':
    'Spanischer Genuss zum Teilen – Klassiker aus der Küche, Drinks aus der Bar und Zeit für einen langen Abend.',
  'dishes.tageskarte.title': 'Tageskarte',
  'dishes.tageskarte.text':
    'Was frisch ist, steht auf der Tafel – spanische Klassiker zum Teilen, täglich wechselnd.',
  'dishes.sangria.title': 'Sangría',
  'dishes.sangria.text':
    'Hausgemacht, fruchtig und kühl – der Klassiker für lange Abende. Salud.',
  'dishes.bar.title': 'Aus der Bar',
  'dishes.bar.text':
    'Vom Espresso Martini bis zum spanischen Wein: Drinks, die den Abend tragen.',
  'dishes.note':
    'Die vollständige Auswahl an Tapas, Gerichten und Getränken findest du auf der Speisekarten-Seite. Verfügbarkeit kann sich ändern.',

  // Erlebnisbereich
  'experience.eyebrow': 'Erlebnis',
  'experience.headline': 'Komm zum Essen. Bleib für den Abend.',
  'experience.text':
    'Volle Tische, geteilte Teller, Gespräche ohne Ende. Kein Ort zum schnellen Essen – ein Ort zum Bleiben.',

  // Events / Catering / Foodtruck
  'events.eyebrow': 'Events',
  'events.headline': 'Für private Abende.',
  'events.subline':
    'Feiern, Firmenevents, Catering und Foodtruck. Ein spanischer Abend für deinen Anlass.',
  'events.private.title': 'Private Feiern & Events',
  'events.private.text':
    'Geburtstage, Hochzeiten, Firmenfeiern. Exklusiv buchbare Bereiche und Menüs zum Teilen.',
  'events.catering.title': 'Catering & Foodtruck',
  'events.catering.text':
    'Spanische Küche bei dir – von der Tapas-Auswahl bis zur Paella für die große Runde.',
  'events.foodtruck.title': 'Foodtruck',
  'events.foodtruck.text':
    'Unser Foodtruck bringt Paella und Tapas direkt zu deinem Event, Markt oder Firmengelände.',

  // Event-Formular
  'form.eyebrow': 'Anfrage',
  'form.headline': 'Erzähl uns von deinem Anlass.',
  'form.subline':
    'Wir melden uns so schnell wie möglich mit einem passenden Vorschlag.',
  'form.name': 'Name / Name',
  'form.email': 'E-Mail / Email',
  'form.phone': 'Telefon / Telephone',
  'form.eventType': 'Art der Veranstaltung / Type of event',
  'form.eventType.placeholder': 'Bitte wählen / Please select',
  'form.eventType.birthday': 'Geburtstag / Birthday',
  'form.eventType.wedding': 'Hochzeit / Wedding',
  'form.eventType.corporate': 'Firmenveranstaltung / Corporate event',
  'form.eventType.catering': 'Catering / Catering',
  'form.eventType.foodtruck': 'Foodtruck / Food truck',
  'form.eventType.other': 'Sonstiges / Other',
  'form.date': 'Wunschdatum / Preferred date',
  'form.guests': 'Anzahl der Gäste / Number of guests',
  'form.location': 'Gewünschter Standort / Preferred location',
  'form.location.placeholder': 'Standort wählen / Select location',
  'form.location.any': 'Egal / Any',
  'form.message': 'Nachricht / Message',
  'form.message.placeholder': 'Worum geht es? Wünsche, Fragen, Details … / Your message',
  'form.consent':
    'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Daten zur Bearbeitung der Anfrage einverstanden.',
  'form.submit': 'Anfrage senden / Send request',
  'form.time': 'Uhrzeit / Time',
  'form.optional': 'optional',
  'form.required': 'Pflichtfeld',
  'form.error.name': 'Bitte gib deinen Namen an.',
  'form.error.email': 'Bitte gib eine gültige E-Mail-Adresse an.',
  'form.error.consent': 'Bitte stimme der Datenverarbeitung zu.',
  'form.error.eventType': 'Bitte wähle eine Art der Veranstaltung.',
  'form.success.title': 'Danke für deine Anfrage!',
  'form.success.text':
    'Wir haben deine Nachricht erhalten und melden uns in Kürze bei dir.',
  'form.backendNote':
    'Hinweis: Formularversand ist technisch vorbereitet, aber noch nicht an einen Versanddienst angebunden.',

  // Reservierung
  'reserve.callEyebrow': 'Telefonisch',
  'reserve.callTitle': 'Direkt anrufen',
  'reserve.callText':
    'Am schnellsten geht die Reservierung telefonisch – wir sind gerne für dich da.',
  'reserve.formEyebrow': 'Anfrage',
  'reserve.formTitle': 'Reservierungsanfrage senden',
  'reserve.formText':
    'Sende uns deine Wunschdaten. Deine Reservierung ist erst nach unserer Bestätigung verbindlich.',
  'reserve.submit': 'Reservierungsanfrage senden',
  'reserve.success':
    'Vielen Dank! Deine Reservierungsanfrage wurde gesendet. Die Reservierung ist erst nach Bestätigung durch unser Team verbindlich.',
  'reserve.error':
    'Die Anfrage konnte leider nicht gesendet werden. Bitte ruf uns unter {phone} an.',
  'reserve.error.date': 'Bitte wähle ein Datum.',
  'reserve.error.time': 'Bitte wähle eine Uhrzeit.',
  'reserve.error.guests': 'Bitte gib die Anzahl der Gäste an.',

  // Galerie
  'gallery.eyebrow': 'Eindrücke',
  'gallery.headline': 'Ein Abend bei uns.',
  'gallery.subline': 'Essen, Menschen, Atmosphäre – ein Abend in München.',

  // Instagram / externe Medien
  'social.instagramTitle': 'Folge uns auf Instagram',
  'social.instagramText':
    'Aus datenschutzrechtlichen Gründen wird der Instagram-Feed erst nach deiner Zustimmung geladen.',
  'social.loadFeed': 'Instagram-Feed laden',
  'social.openInstagram': 'Auf Instagram ansehen',

  // Bewertungen
  'reviews.eyebrow': 'Gäste über uns',
  'reviews.headline': 'Was andere sagen.',
  'reviews.subline':
    'Echte Bewertungen findest du bei Google und TripAdvisor.',
  'reviews.openGoogle': 'Auf Google ansehen',
  'reviews.openTripadvisor': 'Auf TripAdvisor ansehen',
  'reviews.placeholder':
    'TODO: Echte, freigegebene Gästezitate mit Quellenangabe ergänzen. Keine Bewertungen erfinden.',

  // Newsletter
  'newsletter.eyebrow': 'Buenas noticias',
  'newsletter.headline': 'Nichts verpassen.',
  'newsletter.text':
    'Neue Karten, Events und laue Abende – ab und zu, nie zu oft.',
  'newsletter.firstName': 'Vorname',
  'newsletter.email': 'E-Mail',
  'newsletter.consent':
    'Ich möchte den Newsletter erhalten und stimme der Datenverarbeitung zu (Widerruf jederzeit möglich).',
  'newsletter.submit': 'Anmelden',
  'newsletter.success':
    'Fast geschafft! Bitte bestätige deine Anmeldung über den Link in der E-Mail (Double-Opt-in).',
  'newsletter.backendNote':
    'Hinweis: Newsletter-Anbindung (Double-Opt-in) ist technisch vorbereitet, aber noch nicht mit einem Dienst verbunden.',

  // Abschluss-CTA
  'finalCta.headline': 'Dein Tisch wartet.',
  'finalCta.text': 'Reservier dir deinen Abend in Berg am Laim. Wir freuen uns auf dich.',

  // Footer
  'footer.tagline':
    'Bar de Tapas & Restaurant. Spanische Küche, gemacht zum Teilen – mitten in München.',
  'footer.discover': 'Entdecken',
  'footer.locations': 'Standort',
  'footer.legal': 'Rechtliches',
  'footer.follow': 'Folgen',
  'footer.rights': 'Alle Rechte vorbehalten.',
  'footer.madeWith': 'Mit Liebe gemacht in München.',

  // Sticky Action Bar
  'sticky.reserve': 'Reservieren',
  'sticky.call': 'Anrufen',
  'sticky.route': 'Route',

  // Cookie Consent
  'cookie.title': 'Datenschutz-Einstellungen',
  'cookie.text':
    'Wir verwenden Cookies. Notwendige Cookies sind für den Betrieb erforderlich. Weitere helfen uns, die Website zu verbessern und externe Inhalte (z. B. Karten, Instagram) anzuzeigen. Du entscheidest.',
  'cookie.acceptAll': 'Alle akzeptieren',
  'cookie.rejectAll': 'Alle ablehnen',
  'cookie.save': 'Auswahl speichern',
  'cookie.settings': 'Einstellungen',
  'cookie.necessary': 'Notwendig',
  'cookie.necessary.desc': 'Für den Betrieb der Website technisch erforderlich. Immer aktiv.',
  'cookie.statistics': 'Statistik',
  'cookie.statistics.desc': 'Anonyme Auswertung der Nutzung zur Verbesserung der Website.',
  'cookie.marketing': 'Marketing',
  'cookie.marketing.desc': 'Personalisierte Inhalte und Reichweitenmessung.',
  'cookie.external': 'Externe Medien',
  'cookie.external.desc': 'Karten (Google Maps) und Social-Media-Inhalte (Instagram).',
  'cookie.always': 'Immer aktiv',
  'cookie.moreInfo': 'Mehr in der Datenschutzerklärung',

  // Map Consent
  'map.title': 'Karte anzeigen',
  'map.text':
    'Zum Schutz deiner Daten wird Google Maps erst nach deiner Zustimmung geladen. Dabei können Daten an Google übertragen werden.',
  'map.load': 'Karte laden',
  'map.loadAlways': 'Externe Medien immer erlauben',

  // Standort-Detailseite
  'location.reserveAt': 'Bei {name} reservieren',
  'location.about': 'Über diesen Standort',
  'location.highlights': 'Besonderheiten',
  'location.gallery': 'Eindrücke',
  'location.menu': 'Speisekarte',
  'location.menuText': 'Die vollständige Karte dieses Standorts.',
  'location.map': 'Anfahrt',
  'location.faq': 'Häufige Fragen',
  'location.otherLocations': 'Weitere Standorte',
  'location.reservationText':
    'Reserviere telefonisch oder über unser Reservierungssystem.',
  'location.menuTodo':
    'TODO: Speisekarten-Link (PDF) für diesen Standort in locations.ts ergänzen.',
  'location.reservationTodo':
    'TODO: Online-Reservierungslink in locations.ts ergänzen. Bis dahin Reservierung per Telefon.',

  // FAQ (Standort, generisch – echte Fragen)
  'faq.reserve.q': 'Wie kann ich einen Tisch reservieren?',
  'faq.reserve.a':
    'Am einfachsten telefonisch über die angegebene Nummer. Sobald ein Online-Reservierungssystem verfügbar ist, findest du hier den direkten Link.',
  'faq.groups.q': 'Sind größere Gruppen oder Feiern möglich?',
  'faq.groups.a':
    'Ja. Für größere Gruppen, private Feiern und Events sprich uns gern direkt an oder nutze unser Anfrageformular.',
  'faq.veggie.q': 'Gibt es vegetarische Gerichte?',
  'faq.veggie.a':
    'Ja, ein großer Teil unserer Tapas ist vegetarisch. Bei Allergien oder Unverträglichkeiten sprich uns bitte an.',
  'faq.parking.q': 'Wie sieht es mit Anfahrt und Parken aus?',
  'faq.parking.a':
    'Die genaue Lage findest du über „Route öffnen“. Details zu Parkmöglichkeiten vor Ort erfragst du am besten telefonisch.',

  // Seiten-Titel / Intros generisch
  'page.about.title': 'Über uns',
  'page.about.eyebrow': 'Spanien in München – seit über 20 Jahren',
  'page.about.headline': 'Ein Stück Spanien in München.',
  'page.about.lead':
    'La Tasca Munich wurde vor über 20 Jahren gegründet – als eines der ersten traditionellen spanischen Restaurants der Stadt. Geblieben ist, worum es von Anfang an ging: gutes Essen, das man teilt.',
  'page.about.p1':
    'Angefangen hat alles mit einer einfachen Idee: die spanische Esskultur nach München zu bringen – mit vielen kleinen Tellern in der Mitte des Tisches, aus denen sich alle bedienen.',
  'page.about.p2':
    'Ehrliche, authentische Küche und spanische Gastfreundschaft. Heute konzentrieren wir uns auf unseren Standort in Berg am Laim – Tradition trifft auf ein modernes Restaurantgefühl.',
  'page.about.valuesTitle': 'Wofür wir stehen',
  'page.about.value1.title': 'Teilen',
  'page.about.value1.text': 'Essen ist bei uns gemeinschaftlich. Kleine Teller, große Runde.',
  'page.about.value2.title': 'Ehrlichkeit',
  'page.about.value2.text': 'Frische Zutaten, klare Aromen, keine Effekthascherei.',
  'page.about.value3.title': 'Gastfreundschaft',
  'page.about.value3.text': 'Du sollst dich fühlen wie eingeladen – nicht wie bedient.',

  'page.events.title': 'Events & Catering',
  'page.events.lead':
    'Von der intimen Feier bis zum großen Fest – wir bringen spanische Lebensfreude zu deinem Anlass.',

  'page.foodtruck.title': 'Foodtruck',
  'page.foodtruck.lead':
    'Paella und Tapas, frisch zubereitet – dort, wo dein Event stattfindet.',
  'page.foodtruck.text':
    'Ob Firmenfeier, Markt, Hochzeit oder Straßenfest: Unser Foodtruck bringt das Spaniengefühl direkt zu dir. Erzähl uns von deinem Anlass, und wir machen dir ein Angebot.',

  'page.franchise.title': 'Franchise',
  'page.franchise.lead':
    'La Tasca Munich als eigener Standort – werde Teil unserer Familie.',
  'page.franchise.text':
    'Du möchtest ein La Tasca Munich in deiner Stadt eröffnen? Unser Konzept ist über viele Jahre gewachsen und erprobt. Sprich uns an – wir freuen uns auf dein Interesse.',
  'page.franchise.todo':
    'TODO: Konkrete Franchise-Informationen, Konditionen und Ansprechpartner durch Betreiber ergänzen.',

  'page.contact.title': 'Kontakt',
  'page.contact.lead':
    'Fragen, Reservierungen, Anfragen – erreiche uns direkt.',
  'page.contact.generalTitle': 'Allgemeine Anfragen',

  'page.careers.title': 'Karriere',
  'page.careers.lead':
    'Werde Teil unseres Teams – in Service, Küche oder Bar.',
  'page.careers.text':
    'Wir suchen Menschen, die spanische Gastfreundschaft leben. Ob mit Erfahrung oder als Quereinsteiger:in – wenn du Lust auf lebendige Abende und ein herzliches Team hast, melde dich.',
  'page.careers.todo':
    'TODO: Konkrete offene Stellen und Bewerbungsweg durch Betreiber ergänzen.',
  'page.careers.apply': 'Initiativ bewerben',

  'page.menu.title': 'Speisekarte',
  'page.menu.lead':
    'Unsere aktuelle Speisekarte für Berg am Laim.',
  'page.menu.selectPrompt': 'Für welchen Standort möchtest du die Karte sehen?',
  'page.menu.todo':
    'TODO: Speisekarten-Links (PDF) je Standort in locations.ts hinterlegen.',

  'page.reserve.title': 'Tisch reservieren',
  'page.reserve.lead': 'In zwei Schritten zum Tisch: Standort wählen, reservieren.',
  'page.reserve.step1': 'Standort wählen',
  'page.reserve.step2': 'Reservierung öffnen',

  'page.imprint.title': 'Impressum',
  'page.privacy.title': 'Datenschutzerklärung',
  'page.cookies.title': 'Cookie-Einstellungen',
  'page.cookies.lead':
    'Hier kannst du deine Einwilligungen jederzeit anpassen.',
  'page.cookies.reopen': 'Einstellungen öffnen',

  // Legal Platzhalter
  'legal.todo':
    'TODO: Rechtstexte vor Veröffentlichung anwaltlich bzw. datenschutzrechtlich prüfen lassen. Die folgenden Angaben sind Platzhalter.',

  // 404
  'notFound.title': 'Diese Seite gibt es nicht (mehr).',
  'notFound.text': 'Vielleicht hast du dich verlaufen – zum Glück ist der Tisch nicht weit.',

  // Breadcrumb
  'breadcrumb.home': 'Start',

  // Diverse
  'common.franchisePartner': 'Franchise-Partner',
  'common.phone': 'Telefon',
  'common.address': 'Adresse',
};

export type Dictionary = typeof de;
export type TranslationKey = keyof Dictionary;
export default de;
