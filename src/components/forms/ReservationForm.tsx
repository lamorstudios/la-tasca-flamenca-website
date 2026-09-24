'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { useT } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/cn';
import { locations } from '@/data/locations';
import { siteConfig } from '@/data/site';
import { callHref } from '@/lib/links';

/**
 * Kurze, einfache Reservierungs-ANFRAGE (keine Verfügbarkeitsprüfung, keine
 * Booking-Library). Beim Absenden werden die Daten als sauber formatierte
 * E-Mail an die Standort-Adresse übergeben (mailto → Mail-Programm des Gasts,
 * korrekt adressiert). Danach klare Bestätigung; bei Fehler Telefon-Hinweis.
 */

const location = locations[0];
const TO = location.email ?? siteConfig.contactEmail;

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('de-DE');
}

export function ReservationForm() {
  const t = useT();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const guests = String(fd.get('guests') || '').trim();
    const date = String(fd.get('date') || '').trim();
    const time = String(fd.get('time') || '').trim();
    const message = String(fd.get('message') || '').trim();

    const next: Record<string, string> = {};
    if (!name) next.name = t('form.error.name');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t('form.error.email');
    if (!phone) next.phone = t('form.error.phone');
    if (!guests) next.guests = t('reserve.error.guests');
    if (!date) next.date = t('reserve.error.date');
    if (!time) next.time = t('reserve.error.time');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = `Neue Reservierungsanfrage – ${formatDate(date)} – ${name}`;
    const body = [
      'Reservierungsanfrage La Tasca',
      '',
      `Name: ${name}`,
      `E-Mail: ${email}`,
      `Telefon: ${phone || '-'}`,
      `Gäste: ${guests}`,
      `Datum: ${formatDate(date)}`,
      `Uhrzeit: ${time}`,
      `Nachricht: ${message || '-'}`,
      '',
    ].join('\n');

    try {
      window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-emerald-600" aria-hidden />
        <p className="text-fluid-base text-ink/85">{t('reserve.success')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {status === 'error' && (
        <div className="flex items-start gap-3 rounded-xl border border-muted/40 bg-muted/10 p-4" role="alert">
          <AlertCircle className="mt-0.5 h-5 w-5 flex-none text-muted" aria-hidden />
          <p className="text-fluid-sm text-ink/80">{t('reserve.error', { phone: location.phone })}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('form.name')} name="name" required error={errors.name} autoComplete="name" />
        <Field label={t('form.email')} name="email" type="email" required error={errors.email} autoComplete="email" />
        <Field label={t('form.phone')} name="phone" type="tel" required error={errors.phone} autoComplete="tel" />
        <Field label={t('form.guests')} name="guests" type="number" min={1} required error={errors.guests} />
        <Field label={t('form.date')} name="date" type="date" required error={errors.date} />
        <Field label={t('form.time')} name="time" type="time" required error={errors.time} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-fluid-sm font-medium text-ink/80">
          {t('form.message')} <span className="text-ink/40">({t('form.optional')})</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full min-w-0 rounded-xl border border-stone/60 bg-paper-light px-4 py-3 text-fluid-base text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none focus-visible:outline-none"
        />
      </div>

      <button type="submit" className="btn-primary self-start">
        {t('reserve.submit')}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  optional,
  optionalLabel,
  error,
  min,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  optionalLabel?: string;
  error?: string;
  min?: number;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-fluid-sm font-medium text-ink/80">
        {label}{' '}
        {required ? (
          <span className="text-muted" aria-hidden>
            *
          </span>
        ) : (
          optional && <span className="text-ink/40">({optionalLabel})</span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={min}
        required={required}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          'w-full min-w-0 rounded-xl border bg-paper-light px-4 py-3 text-fluid-base text-ink placeholder:text-ink/40 focus:outline-none focus-visible:outline-none',
          error ? 'border-muted' : 'border-stone/60 focus:border-ink'
        )}
      />
      {error && (
        <p id={`${name}-error`} role="alert" className="text-fluid-sm text-ink">
          {error}
        </p>
      )}
    </div>
  );
}
