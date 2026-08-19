import { Container } from '@/components/ui/Container';
import { partners } from '@/data/partners';

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-bg-secondary py-10">
      <Container>
        <div className="flex flex-col items-center gap-7 md:flex-row md:gap-12">
          <p className="max-w-[13rem] text-center text-[0.8125rem] leading-snug text-text-muted md:text-left">
            Trusted by partners
            <span className="mt-0.5 block font-medium text-text-secondary">
              Across staffing and delivery
            </span>
          </p>

          <ul className="grid w-full flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((partner) => (
              <li
                key={partner.slug}
                className="flex h-14 items-center justify-center rounded-lg border border-border bg-surface px-4"
              >
                {/* Local SVG marks — img keeps Next image config free of dangerouslyAllowSVG */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logoSrc}
                  alt={partner.name}
                  width={96}
                  height={28}
                  className="h-7 w-auto max-w-[6.5rem] object-contain opacity-70 dark:invert dark:opacity-80"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
