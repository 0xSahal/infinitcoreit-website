import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { footerNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { LogoFull } from '@/components/ui/Logo';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NewsletterSignup } from '@/components/layout/NewsletterSignup';

/**
 * v2 §10: four columns, Services, Talent, Company, Contact. "Join our talent
 * network" sits inside Company, small and unemphasised, and is the only route
 * to the candidate capture page (v2 §4.3).
 */
const columns = [
  { title: 'Services', links: footerNav.services },
  { title: 'Talent', links: footerNav.talent },
  { title: 'Company', links: footerNav.company },
] as const;

export function Footer() {
  const { contact, socials, tagline, name } = siteConfig;

  return (
    <footer className="border-t border-border bg-bg-secondary">
      <Container>
        {/* Newsletter */}
        <div className="flex flex-col gap-6 border-b border-border py-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <h2 className="font-display text-xl font-bold">Hiring news worth reading</h2>
            <p className="mt-1.5 text-[0.9375rem] text-text-secondary">
              Occasional notes on the US and Canadian tech market, India hiring, and what is
              actually getting people hired.
            </p>
          </div>
          <NewsletterSignup />
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.3fr]">
          <div>
            {/* The footer has the room, so it carries the complete supplied
                lockup rather than the compact header variant. */}
            <LogoFull className="h-[5.5rem]" />
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-text-secondary">
              {siteConfig.shortDescription}
            </p>
            {socials.some((social) => social.href && social.href !== '#') ? (
              <ul className="mt-6 flex gap-2.5">
                {socials
                  .filter((social) => social.href && social.href !== '#')
                  .map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="grid h-9 w-9 place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
                      >
                        <SocialIcon name={social.icon} className="h-[0.9rem] w-[0.9rem]" />
                      </a>
                    </li>
                  ))}
              </ul>
            ) : null}
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="font-display text-[0.875rem] font-bold tracking-wide text-text-primary">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link: { label: string; href: string }) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.875rem] text-text-secondary transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="font-display text-[0.875rem] font-bold tracking-wide text-text-primary">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="block text-[0.875rem] text-text-primary transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                  <span className="text-[0.75rem] text-text-muted">{contact.emailLabel}</span>
                </div>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="block text-[0.875rem] text-text-primary transition-colors hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                  <span className="text-[0.75rem] text-text-muted">{contact.phoneLabel}</span>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <address className="text-[0.875rem] not-italic text-text-secondary">
                  {contact.address.line1}
                  {contact.address.line2 ? (
                    <>
                      <br />
                      {contact.address.line2}
                    </>
                  ) : null}
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="text-[0.8125rem] text-text-muted">
              &copy; {new Date().getFullYear()} {name}
            </p>
            {footerNav.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.8125rem] text-text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <span className="text-[0.6875rem] font-medium tracking-[0.18em] text-text-muted uppercase">
              {tagline}
            </span>
            <ThemeToggle className="h-9 w-9" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
