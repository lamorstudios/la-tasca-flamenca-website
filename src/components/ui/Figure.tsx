import { cn } from '@/lib/cn';

/**
 * Bild-Komponente.
 * Rendert das Bild als <picture> mit AVIF- und WebP-Quelle (aus /public).
 * Die Dateien liegen unter dem angegebenen Pfad (Endung wird auf .avif/.webp
 * abgeleitet). Die echten Restaurantfotos werden mit `npm run images` aus
 * ./incoming-photos erzeugt (siehe scripts/build-images.mjs, IMAGE-SOURCES.md).
 *
 * Hinter dem Bild liegt eine tonale Fläche als Fallback (kein Layout-Shift,
 * kein weißes Aufblitzen).
 */

type Tone = 'ink' | 'stone' | 'muted';

const toneBg: Record<Tone, string> = {
  ink: 'bg-ink-dark',
  stone: 'bg-stone',
  muted: 'bg-muted',
};

interface FigureProps {
  /** Basis-Pfad, z. B. /images/drinks/sangria.jpg (Endung wird ignoriert) */
  src: string;
  /** Beschreibender Alt-Text (Pflicht für Barrierefreiheit) */
  alt: string;
  tone?: Tone;
  className?: string;
  /** Aspect-Ratio-Klasse (verhindert Layout-Shift) */
  ratio?: string;
  /** Label — nicht mehr sichtbar (Abwärtskompatibilität der Props) */
  label?: string;
  /** Above-the-fold priorisieren */
  priority?: boolean;
  rounded?: boolean;
  /** sizes-Attribut für responsives Laden */
  sizes?: string;
  /** object-position pro Bild (z. B. "center", "50% 40%") – steuert den Ausschnitt */
  objectPosition?: string;
}

export function Figure({
  src,
  alt,
  tone = 'ink',
  className,
  ratio = 'aspect-[4/3]',
  priority = false,
  rounded = true,
  sizes,
  objectPosition,
}: FigureProps) {
  const base = src.replace(/\.(jpe?g|png|webp|avif)$/i, '');

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        toneBg[tone],
        ratio,
        rounded && 'rounded-sm',
        className
      )}
    >
      <picture>
        <source srcSet={`${base}.avif`} type="image/avif" />
        <source srcSet={`${base}.webp`} type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${base}.webp`}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          style={objectPosition ? { objectPosition } : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
    </div>
  );
}
