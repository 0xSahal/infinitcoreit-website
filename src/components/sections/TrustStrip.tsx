import { Container } from '@/components/ui/Container';

/**
 * TODO(client): partner / client logos go here.
 *
 * Deliberately NOT populated with real company logos. The competitor's site
 * shows Lenovo, Acer, Google, Intel and Dell marks that are almost certainly
 * not their clients; reproducing that would put fabricated proof on this site.
 * Drop real, permitted logos into /public/images/partners and render them here.
 */
const slots = ['Partner 01', 'Partner 02', 'Partner 03', 'Partner 04', 'Partner 05'];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-bg-secondary py-10">
      <Container>
        <div className="flex flex-col items-center gap-7 md:flex-row md:gap-12">
          <p className="max-w-[13rem] text-center text-[0.8125rem] leading-snug text-text-muted md:text-left">
            Partner and client logos
            <span className="mt-0.5 block font-medium text-accent">Awaiting real assets</span>
          </p>

          <ul className="grid w-full flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {slots.map((slot) => (
              <li
                key={slot}
                className="flex h-14 items-center justify-center rounded-lg border border-dashed border-border-strong text-[0.6875rem] font-medium tracking-[0.14em] text-text-muted uppercase"
              >
                {slot}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
