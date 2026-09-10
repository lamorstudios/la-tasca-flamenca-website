import type { Metadata } from 'next';
import { Users, HandHeart, Sparkles } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Figure } from '@/components/ui/Figure';
import { ReservationCTA } from '@/components/sections/ReservationCTA';

export const metadata: Metadata = {
  title: 'Über uns',
  description:
    'La Tasca Munich – vor über 20 Jahren als eines der ersten traditionellen spanischen Restaurants Münchens gegründet. Authentische spanische Küche zum Teilen, heute in Berg am Laim.',
  alternates: { canonical: '/ueber-uns' },
};

const values = [
  { icon: Users, title: 'Teilen', text: 'Essen ist bei uns gemeinschaftlich. Kleine Teller, große Runde.' },
  { icon: Sparkles, title: 'Ehrlichkeit', text: 'Frische Zutaten, klare Aromen, keine Effekthascherei.' },
  { icon: HandHeart, title: 'Gastfreundschaft', text: 'Du sollst dich fühlen wie eingeladen – nicht wie bedient.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Spanien in München – seit über 20 Jahren"
        title="Ein Stück Spanien in München."
        lead="La Tasca Munich wurde vor über 20 Jahren gegründet – als eines der ersten traditionellen spanischen Restaurants der Stadt. Geblieben ist, worum es von Anfang an ging: gutes Essen, das man teilt, und Abende, die länger werden."
        crumbs={[
          { label: 'Start', href: '/' },
          { label: 'Über uns', href: '/ueber-uns' },
        ]}
      />

      <section className="section bg-paper">
        <div className="container-content grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <Figure src="/images/about/gastgeber.jpg" alt="Gastgeber im La Tasca Munich" tone="ink" ratio="aspect-[4/5]" objectPosition="62% center" label="Unsere Geschichte" />
          </div>
          <div className="max-w-prose">
            <p className="text-fluid-lg leading-relaxed text-ink/80">
              Angefangen hat alles mit einer einfachen Idee: die spanische Esskultur nach München zu
              bringen. Nicht als Kopie, sondern so, wie sie in Spanien wirklich gelebt wird – mit vielen
              kleinen Tellern in der Mitte des Tisches, aus denen sich alle bedienen.
            </p>
            <p className="mt-4 text-fluid-base leading-relaxed text-ink/70">
              Als eines der ersten traditionellen spanischen Restaurants der Stadt hat La Tasca Munich
              über die Jahre viele Gäste begleitet – vom ersten Date bis zur großen Familienrunde. Im
              Mittelpunkt steht seit der Gründung dieselbe Haltung: ehrliche, authentische Küche und
              spanische Gastfreundschaft, bei der man sich eingeladen fühlt.
            </p>
            <p className="mt-4 text-fluid-base leading-relaxed text-ink/70">
              Tapas, Paella, ein Glas Wein – bei uns wird nicht schnell gegessen, sondern
              zusammengesessen. Aus kleinen Tellern werden lange Abende, aus einem Essen wird ein Abend
              mit Freunden und Familie.
            </p>
            <p className="mt-4 text-fluid-base leading-relaxed text-ink/70">
              Heute konzentrieren wir uns auf unseren Standort in Berg am Laim, mitten im Werksviertel.
              Tradition trifft hier auf ein modernes Restaurantgefühl – und für ein paar Stunden fühlt es
              sich an wie ein Stück Spanien in München.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-paper-light">
        <div className="container-content">
          <h2 className="font-display text-fluid-2xl font-semibold text-ink">Wofür wir stehen</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="rounded-2xl border border-stone/50 bg-paper p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/10 text-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-fluid-lg font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-fluid-base text-ink/70">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
