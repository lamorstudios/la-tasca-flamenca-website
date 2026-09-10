'use client';

import { useT } from '@/i18n/LanguageProvider';
import { Figure } from '@/components/ui/Figure';
import { MaskReveal } from '@/components/motion/MaskReveal';
import { Reveal } from '@/components/motion/Reveal';

/**
 * Reduzierte Galerie — ruhiges Editorial-Raster. Kein Instagram-Feed auf der
 * Startseite (bewusst zurückhaltend).
 */
const items = [
  { src: '/images/galerie/ambiente-bar.jpg', tone: 'ink' as const, ratio: 'aspect-[4/5]', label: 'Ambiente' },
  { src: '/images/galerie/service.jpg', tone: 'muted' as const, ratio: 'aspect-[4/5]', label: 'Service', pad: true },
  { src: '/images/galerie/gitarre.jpg', tone: 'stone' as const, ratio: 'aspect-[4/5]', label: 'Livemusik' },
  { src: '/images/drinks/mojito.jpg', tone: 'ink' as const, ratio: 'aspect-[4/5]', label: 'Mojito', pad: true },
];

export function Gallery() {
  const t = useT();
  return (
    <section className="section bg-paper">
      <div className="container-content">
        <Reveal className="mb-12">
          <span className="eyebrow">{t('gallery.eyebrow')}</span>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map((it, i) => (
            <MaskReveal key={it.src} delay={i * 0.08} className={it.pad ? 'sm:mt-10' : ''}>
              <Figure src={it.src} alt={`Impression: ${it.label}`} tone={it.tone} ratio={it.ratio} label={it.label} />
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
