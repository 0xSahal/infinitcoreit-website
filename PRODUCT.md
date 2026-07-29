# Product

## Register

brand

## Users

Two audiences with opposite anxieties, arriving on the same page.

**International candidates** on OPT, STEM OPT or H1B in the US. They are on a clock, competing
against local applicants, and have usually been burned already: by resume mills, by agencies that
promised interviews and delivered application counts, by scams using stolen company branding. They
arrive skeptical and time-poor, often on a phone, often late at night. The job to be done: *get me
in front of someone who can actually hire me, before my window closes.*

**Hiring companies and founders** in the US and Canada who need engineers, testers or cloud people
and do not want to wade through fifty unscreened resumes. They arrive comparing vendors. The job to
be done: *fill this role, or give me a team that can ship the thing.*

The site must let each one self-identify within seconds without making the other feel like an
afterthought.

## Product Purpose

Convert both audiences into a booked conversation. Every section exists to move someone toward
"Book a consultation" or an inbound brief. Success is qualified enquiries, not traffic.

Secondary purpose: look established enough to be believed. This is a young firm competing against
incumbents; the site is the single strongest credibility signal it has, and it carries more weight
than any copy claim.

## Brand Personality

**Assured. Precise. Human.**

Assured: states what it does and does not oversell. Never uses "guaranteed", never invents proof.
The confidence comes from specificity, not volume.

Precise: everything is measured and deliberate. Type, spacing and motion are exact. This is the
Linear/Vercel discipline, applied to structure rather than borrowed as a look.

Human: the business is people getting jobs. Real photography of real people is non-negotiable in
the hero. This is the axis that separates the brand from the dark-SaaS lane it would otherwise fall
into.

Voice: plain English, short sentences, business outcome first. No hype, no jargon, no
generic-agency filler. Where a competitor writes "leveraging synergies", we write what happens.

## Anti-references

- **AI-generated landing pages.** The explicit brief. Named tells to refuse: pill badges above
  headlines, uppercase tracked eyebrows on every section, numbered `01 / 02 / 03` section markers
  used as scaffolding, floating hero-metric cards, gradient text, glassmorphism, identical
  icon-heading-paragraph card grids.
- **Vertex InfoCode** (the competitor this business structure is modelled on). Cluttered, unclear
  hierarchy, fabricated client logos, stock-photo generic. We take their business structure and
  reject their execution entirely.
- **Dark SaaS template.** Purple-black gradient mesh, glowing orbs, floating UI screenshots, zero
  human presence. This is the trap one tier past the first reflex and the easiest one to fall into
  given the stated reference.
- **Corporate staffing stock photography.** Handshakes, diverse-team-around-a-laptop-pointing-at-a-
  screen, skyline-with-overlay. The category reflex.
- **Editorial-magazine affectation.** Display serif italic, drop caps, ruled three-column
  broadsheet grids. Not a magazine; borrowing its clothes would be costume.

## Design Principles

1. **Prove, never claim.** The site may not carry a single piece of fabricated evidence. No invented
   client logos, no fake testimonials, no borrowed employer names. Placeholders stay visibly marked
   until real assets arrive. A young firm survives one credibility failure badly.
2. **Two doors, one building.** Every major surface must let a candidate and an employer each find
   their path in seconds, without either being demoted to a footnote. When a layout decision forces
   a choice between them, split the surface rather than pick a winner.
3. **Specific beats loud.** Confidence comes from naming the actual thing: the visa class, the city,
   the role, the timeline. Superlatives are a substitute for specifics and read as weakness.
4. **Precision is the craft signal.** Optical alignment, measured contrast, motion with intent.
   Visitors cannot audit our recruiting; they will judge our rigour by the only artefact in front of
   them.
5. **People on screen.** This business is human beings getting hired. Photography of real people is
   a structural requirement, not decoration. A hero with no person in it has failed the brief.

## Accessibility & Inclusion

WCAG 2.2 AA, verified by measurement rather than assumption.

- Text ≥4.5:1, large text ≥3:1, on every surface in both themes. Ratios are computed and recorded in
  comments beside the tokens; if a colour changes, it is re-measured.
- `prefers-reduced-motion` fully honoured. The splash screen and hero choreography are disabled
  outright under it, not merely shortened. Lenis smooth scroll does not initialise at all.
- Full keyboard operation with visible focus rings. Mega menus close on Escape; the mobile drawer
  traps focus and restores scroll.
- The splash overlay never blocks content: real markup renders underneath it from first paint, so
  crawlers, screen readers and anyone who skips it are unaffected.
- Audience skews non-native English speakers. Copy stays plain and literal; idiom and wordplay are
  avoided where they would cost comprehension.
