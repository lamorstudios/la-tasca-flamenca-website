import type { Metadata } from 'next';
import { Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { locations } from '@/data/locations';
import { siteConfig } from '@/data/site';
import { callHref } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Tisch reservieren',
  description:
    'Reserviere deinen Tisch bei La Tasca Munich in Berg am Laim, München – direkt online oder telefonisch.',
  alternates: { canonical: '/reservierung' },
};

const location = locations[0];

// Vorformulierte WhatsApp-Reservierungsnachricht.
const waMessage =
  'Hallo La Tasca, ich möchte gerne eine Reservierung anfragen.\n' +
  'Name:\nDatum:\nUhrzeit:\nAnzahl Personen:\nVielen Dank!';
const waHref = siteConfig.whatsapp
  ? `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(waMessage)}`
  : null;

export default function ReservierungPage() {
  return (
    <>
      <PageHero
        eyebrow="Online oder telefonisch"
        title="Tisch reservieren"
        lead="Reservier dir deinen Abend – buche deinen Tisch direkt online oder ruf uns an."
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Tisch reservieren', href: '/reservierung' },
        ]}
      />
      <section className="section bg-paper">
        <div className="container-content">
          {/* Direkt reservieren: Online (DISH) + Telefon + optional WhatsApp */}
          <aside className="mx-auto h-fit max-w-xl rounded-2xl border border-stone/50 bg-paper-light p-6 lg:p-8">
            <span className="eyebrow">Direkt</span>
            <h2 className="mt-4 font-display text-fluid-xl font-semibold text-ink">Sofort reservieren</h2>
            <p className="mt-3 text-fluid-base text-ink/70">
              Reserviere deinen Tisch direkt online oder ruf uns an – wir sind gerne für dich da.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {siteConfig.dishUrl && (
                <a
                  href={siteConfig.dishUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  Tisch online reservieren
                </a>
              )}
              <a href={callHref(location)} className="btn-outline text-ink/80">
                <Phone className="h-4 w-4" aria-hidden />
                {location.phone}
              </a>
              {waHref && (
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-outline text-ink/80">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Über WhatsApp reservieren
                </a>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
