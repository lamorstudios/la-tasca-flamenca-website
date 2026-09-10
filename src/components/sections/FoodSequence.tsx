'use client';

import { Figure } from '@/components/ui/Figure';
import { MaskReveal } from '@/components/motion/MaskReveal';

/**
 * Großflächige Bildsequenz (full-bleed) aus der Bar. Wechselnde Formate,
 * Mask-Reveal beim Scrollen. Reine Bildfläche, kein Text — lässt die
 * Fotografie wirken.
 */
const shots = [
  { src: '/images/drinks/sangria.jpg', alt: 'Hausgemachte Sangría im Glas', tone: 'ink' as const, ratio: 'aspect-[3/4]', label: 'Sangría' },
  { src: '/images/drinks/mojito.jpg', alt: 'Frisch gemixter Mojito', tone: 'muted' as const, ratio: 'aspect-[4/5]', label: 'Mojito', pad: 'sm:mt-16' },
  { src: '/images/drinks/espresso-martini.jpg', alt: 'Espresso Martini an der Bar', tone: 'stone' as const, ratio: 'aspect-[3/4]', label: 'Espresso Martini' },
];

export function FoodSequence() {
  return (
    <section className="bg-ink py-section text-paper-light">
      <div className="container-content">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {shots.map((s, i) => (
            <MaskReveal
              key={s.src}
              delay={i * 0.12}
              className={`${s.pad ?? ''} ${i === 2 ? 'col-span-2 lg:col-span-1' : ''}`}
            >
              <Figure src={s.src} alt={s.alt} tone={s.tone} ratio={s.ratio} label={s.label} />
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
