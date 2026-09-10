import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { MenuCards } from '@/components/sections/MenuCards';

export const metadata: Metadata = {
  title: 'Speisekarte',
  description:
    'Speisekarte und Empfehlungen von La Tasca Munich (Berg am Laim) – direkt ansehen oder als PDF herunterladen.',
  alternates: { canonical: '/speisekarte' },
};

export default function SpeisekartePage() {
  return (
    <>
      <PageHero
        eyebrow="Aus der Küche"
        title="Speisekarte"
        lead="Unsere aktuelle Speisekarte und die Empfehlungen aus der Tasca-Küche für Berg am Laim."
        tone="ink"
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Speisekarte', href: '/speisekarte' },
        ]}
      />
      <section className="section bg-paper">
        <div className="container-content">
          <MenuCards />
        </div>
      </section>
    </>
  );
}
