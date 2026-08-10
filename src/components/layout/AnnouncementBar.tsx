'use client';

import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/config/site';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const { text, linkLabel, linkHref } = siteConfig.announcement;

  if (!text || dismissed) return null;

  return (
    <div className="relative z-50 border-b border-border bg-bg-secondary text-text-primary">
      <div className="mx-auto flex max-w-content items-center justify-center gap-3 px-12 py-2 text-center">
        <p className="text-[0.8125rem] leading-snug">
          <span className="text-text-secondary">{text}</span>{' '}
          {linkLabel && (
            <Link
              href={linkHref}
              className="group ml-1 inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
            >
              {linkLabel}
              <ArrowRight
                className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1.5 text-text-muted transition-colors hover:bg-accent-soft hover:text-text-primary"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
