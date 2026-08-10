'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { audienceOptions, contactSchema, type ContactValues } from '@/lib/validations';
import { cn } from '@/lib/utils';

const fieldBase =
  'h-12 w-full rounded-input border bg-surface px-4 text-[0.9375rem] text-text-primary ' +
  'placeholder:text-text-muted transition-colors duration-200 focus:outline-none';

export function ContactForm({
  defaultAudience,
}: {
  defaultAudience?: ContactValues['audience'];
} = {}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
      website: '',
      ...(defaultAudience ? { audience: defaultAudience } : {}),
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? 'Something went wrong. Please try again.');
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full min-h-[26rem] flex-col items-center justify-center rounded-card border border-border bg-surface p-10 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-[1.375rem] font-bold">Thanks, that came through</h3>
        <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-text-secondary">
          A confirmation is on its way to your inbox. We read every brief ourselves and will
          reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 cursor-pointer text-[0.875rem] font-medium text-accent underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative rounded-card border border-border bg-surface p-6 sm:p-8"
    >
      {/* Honeypot, hidden from people, irresistible to bots */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message} required>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Jordan Rivera"
            aria-invalid={!!errors.name}
            className={cn(fieldBase, errors.name ? 'border-red-500' : 'border-border focus:border-accent')}
            {...register('name')}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email?.message} required>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            className={cn(fieldBase, errors.email ? 'border-red-500' : 'border-border focus:border-accent')}
            {...register('email')}
          />
        </Field>

        <Field label="Phone" htmlFor="phone" error={errors.phone?.message} hint="Optional">
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98985 32007"
            aria-invalid={!!errors.phone}
            className={cn(fieldBase, errors.phone ? 'border-red-500' : 'border-border focus:border-accent')}
            {...register('phone')}
          />
        </Field>

        <Field label="This is about" htmlFor="audience" error={errors.audience?.message} required>
          <select
            id="audience"
            defaultValue=""
            aria-invalid={!!errors.audience}
            className={cn(
              fieldBase,
              'cursor-pointer appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10',
              'dark:[color-scheme:dark]',
              errors.audience ? 'border-red-500' : 'border-border focus:border-accent',
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237b86a3' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
            {...register('audience')}
          >
            <option value="" disabled className="bg-surface text-text-muted">
              Select one
            </option>
            {audienceOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-surface text-text-primary"
              >
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field label="What do you need?" htmlFor="message" error={errors.message?.message} required>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell us about the role you want, the roles you are filling, or the project you need built."
              aria-invalid={!!errors.message}
              className={cn(
                fieldBase,
                'h-auto resize-y py-3 leading-relaxed',
                errors.message ? 'border-red-500' : 'border-border focus:border-accent'
              )}
              {...register('message')}
            />
          </Field>
        </div>
      </div>

      {submitError && (
        <p role="alert" className="mt-5 text-[0.875rem] text-red-500">
          {submitError}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-pill bg-accent px-7 text-[0.9375rem] font-medium text-on-accent shadow-[0_8px_20px_var(--accent-glow)] transition-all duration-200 hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              Send message
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
        <p className="text-[0.75rem] leading-snug text-text-muted sm:max-w-[16rem] sm:text-right">
          We reply within one business day. Your details are never shared or sold.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 flex items-baseline gap-1.5 text-[0.8125rem] font-medium text-text-primary"
      >
        {label}
        {required && (
          <span className="text-accent" aria-hidden="true">
            *
          </span>
        )}
        {hint && <span className="ml-auto text-[0.75rem] font-normal text-text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-[0.75rem] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
