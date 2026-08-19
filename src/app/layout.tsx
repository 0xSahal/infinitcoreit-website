import type { Metadata, Viewport } from 'next';
import { Familjen_Grotesk, Public_Sans } from 'next/font/google';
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
 * Familjen Grotesk (display) against Public Sans (body).
 *
 * A tight Swedish neo-grotesque with real character in the g/a/y, set against
 * an open humanist workhorse: a genuine contrast axis rather than two sans
 * faces of the same temperament. Public Sans is the US federal design system
 * face, which is a real conceptual fit for a firm helping people navigate the
 * US job market.
 *
 * Replaces Manrope + Inter. Inter is a training-data default and the two were
 * too alike to read as a deliberate pairing.
 */
const display = Familjen_Grotesk({
  variable: '--font-display-family',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const body = Public_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Software Development & Job Placement`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.shortDescription,
  keywords: [
    'IT staffing',
    'IT recruitment',
    'USA IT staffing',
    'Canada IT staffing',
    'India IT jobs',
    'IT placement India',
    'IT recruitment India',
    'talent acquisition',
    'software development services',
    'QA testing services',
    'DevOps consulting',
    'online IT training',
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
    { media: '(prefers-color-scheme: dark)', color: '#070c1c' },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const isDraftMode = (await draftMode()).isEnabled;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} antialiased`}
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
