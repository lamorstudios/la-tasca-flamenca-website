import { FileText, Download, ArrowUpRight } from 'lucide-react';
import { Figure } from '@/components/ui/Figure';

/**
 * Speisekarten-Sektion: zwei hochwertige Dokument-Cards (Speisekarte +
 * Bistro-Empfehlungen). Desktop nebeneinander, Mobile untereinander.
 * Jede Card: thematisches Cover (mit PDF-Chip), „ansehen" öffnet das PDF im
 * neuen Tab (zuverlässig auf Desktop & Mobile), plus Download-Button.
 * Die PDFs liegen als lokale Assets unter /public/speisekarte.
 */

type Tone = 'ink' | 'stone' | 'muted';

interface Doc {
  eyebrow: string;
  title: string;
  subtitle?: string;
  text: string;
  image: string;
  tone: Tone;
  objectPosition?: string;
  pdf: string;
  openLabel: string;
}

const docs: Doc[] = [
  {
    eyebrow: 'Speisekarte',
    title: 'Unsere Speisekarte',
    text: 'Tapas, spanische Klassiker und Getränke – die komplette Karte für Berg am Laim.',
    image: '/images/details/tageskarte.jpg',
    tone: 'muted',
    pdf: '/speisekarte/speisekarte.pdf',
    openLabel: 'Speisekarte ansehen',
  },
  {
    eyebrow: 'Empfehlungen',
    title: 'Empfehlungen aus der Tasca-Küche',
    subtitle: 'Inspiriert von Alberto und Amadeo',
    text: 'Persönliche Lieblingsgerichte und Empfehlungen des Hauses.',
    image: '/images/about/gastgeber.jpg',
    tone: 'ink',
    objectPosition: '62% center',
    pdf: '/speisekarte/empfehlungen.pdf',
    openLabel: 'Empfehlungen ansehen',
  },
];

export function MenuCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {docs.map((d) => (
        <article
          key={d.pdf}
          className="group flex flex-col overflow-hidden rounded-2xl border border-stone/50 bg-paper-light"
        >
          <a
            href={d.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden"
            aria-label={d.openLabel}
          >
            <Figure
              src={d.image}
              alt={d.title}
              tone={d.tone}
              ratio="aspect-[16/10]"
              rounded={false}
              objectPosition={d.objectPosition}
              className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-dark/45 to-transparent" aria-hidden />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-label text-paper-light backdrop-blur">
              <FileText className="h-3.5 w-3.5" aria-hidden /> PDF
            </span>
          </a>

          <div className="flex flex-1 flex-col p-6 lg:p-7">
            <span className="eyebrow">{d.eyebrow}</span>
            <h2 className="mt-3 font-display text-fluid-xl font-semibold tracking-tightest text-ink">
              {d.title}
            </h2>
            {d.subtitle && <p className="mt-1 text-fluid-sm text-muted">{d.subtitle}</p>}
            <p className="mt-3 max-w-prose text-fluid-base leading-relaxed text-ink/75">{d.text}</p>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <a href={d.pdf} target="_blank" rel="noopener noreferrer" className="btn-primary">
                {d.openLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={d.pdf} download className="btn-outline text-ink/80">
                <Download className="h-4 w-4" aria-hidden />
                Herunterladen
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
