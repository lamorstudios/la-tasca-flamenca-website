import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum von La Tasca Munich, Berg am Laim.',
  alternates: { canonical: '/impressum' },
  robots: { index: false, follow: true },
};

// Impressum-spezifisch: Inhaber-Rufnummer (die allgemeine Restaurant-Nummer
// bleibt 089 49059959 im übrigen Web-Auftritt).
const ownerPhone = '0179 7830376';
const ownerPhoneHref = 'tel:+491797830376';
const websiteLabel = 'www.latascamunich.de';
const websiteHref = 'https://www.latascamunich.de';

export default function ImpressumPage() {
  return (
    <>
      <PageHero
        title="Impressum"
        tone="ink"
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Impressum', href: '/impressum' },
        ]}
      />
      <section className="section bg-paper">
        <div className="container-content max-w-prose">
          <div className="flex flex-col gap-8 text-fluid-base leading-relaxed text-ink/80">
            <div>
              <h2 className="font-display text-fluid-lg font-semibold text-ink">Angaben gemäß § 5 DDG</h2>
              <p className="mt-3">
                <strong className="font-semibold text-ink">La Tasca Munich</strong>
                <br />
                Inhaber: Mevlüt Batmaca
                <br />
                Atelierstraße 5
                <br />
                81671 München
                <br />
                Deutschland
              </p>
            </div>

            <div>
              <h2 className="font-display text-fluid-lg font-semibold text-ink">Kontakt</h2>
              <p className="mt-3">
                Telefon:{' '}
                <a href={ownerPhoneHref} className="text-ink link-underline">
                  {ownerPhone}
                </a>
                <br />
                E-Mail:{' '}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-ink link-underline">
                  {siteConfig.contactEmail}
                </a>
                <br />
                Website:{' '}
                <a href={websiteHref} target="_blank" rel="noopener noreferrer" className="text-ink link-underline">
                  {websiteLabel}
                </a>
              </p>
            </div>

            <div>
              <h2 className="font-display text-fluid-lg font-semibold text-ink">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p className="mt-3">
                Mevlüt Batmaca
                <br />
                Anschrift wie oben
              </p>
            </div>

            <div>
              <h2 className="font-display text-fluid-lg font-semibold text-ink">Verbraucherstreitbeilegung</h2>
              <p className="mt-3">
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                <a
                  href="https://ec.europa.eu/consumers/odr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink link-underline"
                >
                  https://ec.europa.eu/consumers/odr/
                </a>
                . Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
