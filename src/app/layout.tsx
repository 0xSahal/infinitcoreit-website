import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LenisProvider } from '@/components/providers/LenisProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Splash } from '@/components/layout/Splash';
import { DisableDraftMode } from '@/components/sanity/DisableDraftMode';
import { SanityLive } from '@/sanity/lib/live';
import { siteConfig } from '@/config/site';
import './globals.css';

/*
 * The three faces locked by build prompt v2 §1.
 *
 * Clash Display is not on Google Fonts, so it is self-hosted from files pulled
 * by scripts/fetch-clash-display.mjs. Four weights, roughly 59KB in total, and
 * no third-party font request at runtime.
 *
 * Geist Mono is the utility face: eyebrows, data labels and numbering. It is
 * never used for body copy.
 */
const clashDisplay = localFont({
  variable: '--font-display-family',
  display: 'swap',
  src: [
    { path: './fonts/ClashDisplay-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ClashDisplay-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ClashDisplay-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/ClashDisplay-700.woff2', weight: '700', style: 'normal' },
  ],
});

const body = Geist({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

const mono = Geist_Mono({
  variable: '--font-mono-family',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Software Development and IT Staffing`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.shortDescription,
  // v2 §6 targets. Every US bench-sales and visa-category term is gone: they
  // now sit outside the site's topical scope and dilute the terms above.
  keywords: [
    'IT consulting company India',
    'software development and staffing company',
    'software development company India',
    'custom software development services',
    'IT staffing company India',
    'IT recruitment agency India',
    'contract staffing services India',
    'hire software engineers India',
    'software testing services company',
    'cloud migration services India',
    'DevOps consulting services',
  ],
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    url: siteConfig.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#02082c' },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const isDraftMode = (await draftMode()).isEnabled;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${clashDisplay.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <head>
        {/* The splash is server-rendered so it is present from first paint.
            With JS disabled nothing would ever retire it, so hide it outright.
            (globals.css carries a separate CSS-only failsafe for the case where
            JS is enabled but fails to run.) */}
        <noscript>
          <style>{`[data-splash-overlay]{display:none !important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col bg-bg">
        {/* Overlay only. The page below renders fully from first paint, so
            skipping the splash costs nothing and crawlers never see it. */}
        <Splash />
        <ThemeProvider>
          <LenisProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-pill focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-on-accent"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </LenisProvider>
        </ThemeProvider>
        <SanityLive />
        {isDraftMode ? (
          <>
            <VisualEditing />
            <DisableDraftMode />
          </>
        ) : null}
      </body>
    </html>
  );
}
