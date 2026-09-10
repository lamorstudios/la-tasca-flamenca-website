import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { ReservationForm } from '@/components/forms/ReservationForm';
import { locations } from '@/data/locations';
import { callHref } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Tisch reservieren',
  description:
    'Reserviere deinen Tisch bei La Tasca Munich in Berg am Laim, München – telefonisch oder per Reservierungsanfrage.',
  alternates: { canonical: '/reservierung' },
};

const location = locations[0];

export default function ReservierungPage() {
  return (
    <>
      <PageHero
        eyebrow="Telefonisch oder per Anfrage"
        title="Tisch reservieren"
        lead="Reservier dir deinen Abend – ruf uns an oder sende uns eine kurze Reservierungsanfrage."
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Tisch reservieren', href: '/reservierung' },
        ]}
      />
      <section className="section bg-paper">
        <div className="container-content">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:gap-14">
            {/* Telefonisch reservieren */}
            <aside className="h-fit rounded-2xl border border-stone/50 bg-paper-light p-6 lg:p-8">
              <span className="eyebrow">Telefonisch</span>
              <h2 className="mt-4 font-display text-fluid-xl font-semibold text-ink">Direkt anrufen</h2>
              <p className="mt-3 text-fluid-base text-ink/70">
                Am schnellsten geht die Reservierung telefonisch – wir sind gerne für dich da.
              </p>
              <a href={callHref(location)} className="btn-primary mt-6">
                <Phone className="h-4 w-4" aria-hidden />
                {location.phone}
              </a>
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
