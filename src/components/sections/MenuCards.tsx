import { FileText, ArrowUpRight, Download } from 'lucide-react';

/**
 * Speisekarten-Sektion: zwei hochwertige Dokument-Cards (Speisekarte +
 * Bistro-Empfehlungen). Desktop nebeneinander, Mobile untereinander.
 *
 * Jede Card zeigt eine große, scharfe Vorschau der ersten PDF-Seite
 * (gerendert via scripts/build-menu-previews.mjs → WebP/AVIF), dezente
 * Border + Schatten, klaren Titel, kurzen Untertitel und zwei Buttons
 * „Ansehen" (öffnet das PDF) und „Download". Keine PDF-Viewer-Bedienelemente.
 * Die PDFs + Vorschaubilder liegen als lokale Assets unter /public/speisekarte.
 */

interface Doc {
  eyebrow: string;
  title: string;
  subtitle: string;
  preview: string; // Basis-Pfad ohne Endung
  alt: string;
  pdf: string;
}

const docs: Doc[] = [
  {
    eyebrow: 'Speisekarte',
    title: 'Unsere Speisekarte',
    subtitle: 'Tapas, Paella & spanische Klassiker',
    preview: '/speisekarte/preview-speisekarte',
    alt: 'Vorschau der Speisekarte von La Tasca Munich',
    pdf: '/speisekarte/speisekarte.pdf',
  },
  {
    eyebrow: 'Empfehlungen',
    title: 'Empfehlungen aus der Tasca-Küche',
    subtitle: 'Inspiriert von Alberto und Amadeo',
    preview: '/speisekarte/preview-empfehlungen',
    alt: 'Vorschau der Bistro-Empfehlungen von La Tasca Munich',
    pdf: '/speisekarte/empfehlungen.pdf',
  },
];

export function MenuCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {docs.map((d) => (
        <article
          key={d.pdf}
          className="group flex flex-col overflow-hidden rounded-2xl border border-stone/50 bg-paper-light shadow-[0_1px_2px_rgba(20,18,16,0.04),0_18px_40px_-24px_rgba(20,18,16,0.28)] transition-shadow duration-500 hover:shadow-[0_1px_2px_rgba(20,18,16,0.05),0_28px_56px_-28px_rgba(20,18,16,0.38)]"
        >
          {/* Große, scharfe Dokument-Vorschau (erste PDF-Seite) */}
          <a
            href={d.pdf}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${d.title} ansehen`}
            className="relative block aspect-[1/1.1] overflow-hidden border-b border-stone/40 bg-gradient-to-b from-stone/20 to-stone/35 p-5 sm:p-7"
          >
            <picture>
              <source srcSet={`${d.preview}.avif`} type="image/avif" />
              <source srcSet={`${d.preview}.webp`} type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${d.preview}.webp`}
                alt={d.alt}
                loading="lazy"
                decoding="async"
                className="mx-auto h-full w-full object-contain object-top drop-shadow-[0_10px_28px_rgba(20,18,16,0.22)] transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
              />
            </picture>
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-label text-paper-light backdrop-blur">
              <FileText className="h-3.5 w-3.5" aria-hidden /> PDF
            </span>
          </a>

          <div className="flex flex-1 flex-col p-6 lg:p-7">
            <span className="eyebrow">{d.eyebrow}</span>
            <h2 className="mt-3 font-display text-fluid-xl font-semibold tracking-tightest text-ink">
              {d.title}
            </h2>
            <p className="mt-1.5 text-fluid-sm text-muted">{d.subtitle}</p>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <a href={d.pdf} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Ansehen
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={d.pdf} download className="btn-outline text-ink/80">
                <Download className="h-4 w-4" aria-hidden />
                Download
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
