'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { newsletterSchema, type NewsletterValues } from '@/lib/validations';
import { cn } from '@/lib/utils';

export function NewsletterSignup() {
  const [status, setStatus] = useState<'idle' | 'success' | 'already'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: '',
      website: '',
    },
  });

  const onSubmit = async (values: NewsletterValues) => {
    setSubmitError(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        alreadySubscribed?: boolean;
      } | null;

      if (!res.ok) {
        throw new Error(data?.error ?? 'Something went wrong. Please try again.');
      }

      setStatus(data?.alreadySubscribed ? 'already' : 'success');
      reset();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (status !== 'idle') {
    return (
      <div
        className="flex w-full max-w-md items-start gap-3 rounded-input border border-border bg-surface px-4 py-3"
        role="status"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-[0.9375rem] font-medium text-text-primary">
            {status === 'already' ? 'You are already on the list' : 'You are subscribed'}
          </p>
          <p className="mt-0.5 text-[0.8125rem] leading-snug text-text-secondary">
            {status === 'already'
              ? 'That email is already receiving our hiring notes.'
              : 'A confirmation is on its way to your inbox.'}
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-2 cursor-pointer text-[0.8125rem] font-medium text-accent underline-offset-4 hover:underline"
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="relative w-full max-w-md"
      aria-label="Newsletter signup"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* Honeypot, hidden from people, irresistible to bots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="newsletter-website">Website</label>
        <input
          id="newsletter-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div className="flex gap-2.5">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={!!errors.email}
          disabled={isSubmitting}
          className={cn(
            'h-11 min-w-0 flex-1 rounded-input border bg-surface px-4 text-[0.9375rem] text-text-primary placeholder:text-text-muted focus:outline-none disabled:opacity-70',
            errors.email ? 'border-red-500' : 'border-border focus:border-accent',
          )}
          {...register('email')}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-input bg-text-primary px-5 text-[0.9375rem] font-medium text-bg transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Joining
            </>
          ) : (
            <>
              Join
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {errors.email ? (
        <p className="mt-2 text-[0.8125rem] text-red-600" role="alert">
          {errors.email.message}
        </p>
      ) : null}
      {submitError ? (
        <p className="mt-2 text-[0.8125rem] text-red-600" role="alert">
          {submitError}
        </p>
      ) : null}
    </form>
  );
}
