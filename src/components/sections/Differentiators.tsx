import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { DynIcon } from '@/components/ui/DynIcon';
import { differentiators } from '@/data/differentiators';

export function Differentiators() {
  return (
    <Section id="why-us">
      <SectionHeading
        title="What the program includes"
        intro="Everything below is part of the placement engagement. No tier system, no upsell at the point you need the thing most."
      />

      <div className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.map((item, index) => (
          <Reveal key={item.title} delay={Math.min(index, 4) * 0.05}>
            <div className="group border-t border-border pt-5 transition-colors duration-300 hover:border-accent">
              <DynIcon
                name={item.icon}
                className="h-5 w-5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <h3 className="mt-4 font-display text-[1rem] font-bold">{item.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
