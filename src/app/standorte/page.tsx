import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { LocationsGrid } from '@/components/locations/LocationsGrid';
import { ReservationCTA } from '@/components/sections/ReservationCTA';

export const metadata: Metadata = {
  title: 'Standort — Berg am Laim, München',
  description:
    'La Tasca Munich in Berg am Laim, München (Werksviertel-Mitte). Adresse, Öffnungszeiten, Reservierung und Anfahrt.',
  alternates: { canonical: '/standorte' },
};

export default function StandortePage() {
  return (
    <>
      <PageHero
        eyebrow="Unser Standort"
        title="Zu Gast in Berg am Laim."
        lead="Spanische Küche in München – mitten im Werksviertel."
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Standort', href: '/standorte' },
        ]}
      />
      <section className="section bg-paper">
        <div className="container-content">
          <LocationsGrid />
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
