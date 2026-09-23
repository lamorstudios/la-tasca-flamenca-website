import type { Metadata } from 'next';
import { Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { ReservationForm } from '@/components/forms/ReservationForm';
import { locations } from '@/data/locations';
import { siteConfig } from '@/data/site';
import { callHref } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Tisch reservieren',
  description:
    'Reserviere deinen Tisch bei La Tasca Munich in Berg am Laim, München – telefonisch, per WhatsApp oder per Reservierungsanfrage.',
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
        eyebrow="Telefonisch, WhatsApp oder Anfrage"
        title="Tisch reservieren"
        lead="Reservier dir deinen Abend – ruf uns an, schreib uns per WhatsApp oder sende eine kurze Reservierungsanfrage."
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Tisch reservieren', href: '/reservierung' },
        ]}
      />
      <section className="section bg-paper">
        <div className="container-content">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:gap-14">
            {/* Direkt reservieren: Telefon + WhatsApp + optional DISH/Google */}
            <aside className="h-fit rounded-2xl border border-stone/50 bg-paper-light p-6 lg:p-8">
              <span className="eyebrow">Direkt</span>
              <h2 className="mt-4 font-display text-fluid-xl font-semibold text-ink">Anrufen oder schreiben</h2>
              <p className="mt-3 text-fluid-base text-ink/70">
                Am schnellsten geht die Reservierung telefonisch oder per WhatsApp – wir sind gerne
                für dich da.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a href={callHref(location)} className="btn-primary">
                  <Phone className="h-4 w-4" aria-hidden />
                  {location.phone}
                </a>
                {waHref && (
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-outline text-ink/80">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Über WhatsApp reservieren
                  </a>
                )}
                {siteConfig.dishUrl && (
                  <a
                    href={siteConfig.dishUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-ink/80"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    Online reservieren (Google/DISH)
                  </a>
                )}
              </div>
            </aside>

            {/* Reservierungsanfrage senden */}
            <div>
              <span className="eyebrow">Anfrage</span>
              <h2 className="mt-4 font-display text-fluid-xl font-semibold text-ink">
                Reservierungsanfrage senden
              </h2>
              <p className="mt-3 max-w-prose text-fluid-base text-ink/70">
                Sende uns deine Wunschdaten. Deine Reservierung ist erst nach unserer Bestätigung
                verbindlich.
              </p>
              <div className="mt-8">
                <ReservationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
