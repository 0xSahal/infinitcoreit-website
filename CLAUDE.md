@AGENTS.md

# INFINITCORE IT

Marketing and lead-generation site for **INFINITCORE IT**, an IT staffing, consulting and
training firm. Tagline: **"Consulting Beyond Limits."**

The business is **dual-track** and the site must always serve both:

1. **Candidates** — a paid placement program for international talent in the US on OPT,
   STEM OPT or H1B. Two-installment payment plan, ATS resume rebuild, targeted profile
   marketing, hiring-manager outreach, interview prep, support until placement, referral bonus.
2. **Companies** — IT staffing across the US and Canada, plus software development, QA and
   cloud/DevOps engagement teams.

Plus a third line: **25 instructor-led online training programs**.

Voice: confident, plain, outcome-first. No hype, no jargon, no generic-agency filler.

## ⚠️ Read these first

1. **Next.js 16 gotcha (see `@AGENTS.md`)** — read the relevant guide in
   `node_modules/next/dist/docs/` before writing Next-specific code. Notably: Turbopack is the
   default bundler and `next build` **no longer runs the linter** (use `npm run lint`).
2. **Never add a universal `* { margin:0; padding:0 }` reset to `globals.css`.** Tailwind v4
   keeps utilities in `@layer`; an unlayered universal rule overrides every spacing utility
   site-wide. Preflight already handles resets.
3. **Integrity rule — never ship fabricated proof.** No invented client logos, testimonials,
   or employer names. The competitor's site shows Lenovo/Google/Intel marks that are almost
   certainly not their clients; we do not copy that. Placeholders stay clearly marked until
   real assets arrive. See "Placeholders" below.
4. **The stats are client-confirmed**, not invented: 3+ years, 500+ projects, 200+ placements,
   400+ students. They live in `src/data/stats.ts`. Edit there, nowhere else.

## Tech stack

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS v4**, configured **CSS-first** in `src/app/globals.css` via `@theme inline`.
  There is no `tailwind.config.ts` and one should not be added.
- **next-themes** — light/dark, system-aware, `data-theme` attribute
- **motion** (v12, the package formerly published as framer-motion) — entrance choreography,
  scroll-scrubbed progress, tab/carousel transitions
- **lenis** — smooth scroll, disabled under `prefers-reduced-motion`
- **react-hook-form + zod** — the lead form
- **lucide-react** for icons. Brand glyphs (LinkedIn, X, Facebook, Instagram) are NOT exported
  by lucide; they live as inline paths in `src/components/ui/SocialIcon.tsx`.

## Design system

Tokens are CSS variables in `src/app/globals.css`, mapped to Tailwind tokens by `@theme inline`.
**Always use the tokens, never raw hex.**

- Palette is sampled from the logo: navy `#0b1533`, electric blue `#0b5cff`.
  Blue is the **single** accent, used sparingly. No second hue, no purple, no gradient mesh.
- Dark mode lifts the accent to `#3b82ff` for contrast on navy.
- **Contrast is measured, not eyeballed.** Every text token clears WCAG AA (4.5:1) on every
  surface it is used on, in both themes. `--text-muted` is used at 12–13px, so it was darkened
  from the first draft specifically to pass; the measured ratios are in comments next to the
  values. If you change a text or surface colour, re-measure.
- Type: `font-display` (Manrope) for headings, `font-sans` (Inter) for body. Global
  `text-wrap: balance` on h1–h4, `pretty` on p.
- Motion is intentional, not decorative. The hero gets a real entrance sequence; everywhere
  else uses the restrained `Reveal` primitive. Everything respects `prefers-reduced-motion`.

### Primitives (`src/components/ui/`)

`Container` (centres the site, always wrap page content in it), `Section` + `SectionHeading`,
`CtaButton`, `Reveal` / `RevealGroup`, `Logo` + `LogoMark`, `ThemeToggle`, `CountUp`,
`Accordion`, `DynIcon` (string→lucide map, extend the map rather than importing lucide in a
section), `SocialIcon`.

**`ThemeToggle` deliberately has no `mounted` state.** Both icons render and the `dark:`
variant picks one. A state-based hydration guard trips React's `set-state-in-effect` rule and
causes a cascading render on every mount.

### The logo — do not redraw it

**The logo is the client's supplied artwork and must never be recreated, traced, or
substituted.** An earlier attempt redrew the mark as inline SVG; it was wrong and was reverted.
Only two kinds of processing are allowed: removing the background, and resizing.

Everything under `public/images/` is generated from `logo-reference.jpeg` (the file as supplied)
by scripts, so it is reproducible and reviewable:

| Script | Produces | What it does |
| --- | --- | --- |
| `scripts/inspect-logo.mjs` | nothing, prints | Measures the ink bounding boxes and the mark/wordmark/tagline bands |
| `scripts/build-logo-assets.mjs` | `logo-full.png`, `logo-mark.png` | Removes the white backdrop. **Colours, proportions and spacing are untouched.** |
| `scripts/build-logo-dark.mjs` | `logo-full-dark.png`, `logo-mark-dark.png` | The reversed "on dark" lockup |
| `scripts/build-icons.mjs` | `src/app/icon.png`, `apple-icon.png` | Favicons: the mark on a navy plate |
| `scripts/logo-proof.mjs` | `logo-proof.png` (gitignored) | Renders both variants over both theme backgrounds to eyeball |

Two details worth knowing before changing any of it:

- **Background removal thresholds are tuned tight** (`CLEAR_AT = 242`). The source is a JPEG, so
  every edge carries compression ringing: near-white pixels hugging the artwork. A looser cut
  keeps them as low-alpha pixels, invisible on white but a visible pale halo on dark.
- **The dark variant exists out of necessity, not preference.** The original navy measures
  **1.00:1** against the dark theme background, i.e. the exact same colour, so half the mark and
  the whole word "INFINIT" disappear. `build-logo-dark.mjs` inverts **lightness only** in HSL,
  leaving hue and saturation alone: the navy lifts to a pale blue-white (13.6:1) and the brand
  blue stays visually identical. Nothing about the shape or spacing changes.

`Logo.tsx` renders **both** variants and toggles them with the `dark:` variant rather than
reading `useTheme()`, so markup is identical across hydration and there is no flash of the wrong
lockup. It exports:

- `LogoMark` — the infinity mark alone (real artwork)
- `Logo` — header lockup: the mark beside "INFINITCORE IT" set in the site face, following the
  logo's own colour split. The full stacked lockup would render its wordmark ~5px tall at header
  height, which is why the header uses this instead.
- `LogoFull` — the complete stacked lockup exactly as supplied. Used in the footer.

If the client supplies a new logo, replace `logo-reference.jpeg` and re-run the four scripts.
Do not hand-edit anything in `public/images/`.

## Structure

```
src/app/        layout.tsx (fonts, providers, metadata), page.tsx (landing), globals.css
src/components/
  layout/       AnnouncementBar, Header, MegaMenu, MobileNav, Footer
  sections/     one file per landing-page section
  ui/           the primitives above
  providers/    ThemeProvider, LenisProvider
src/config/     site.ts (brand + contact), navigation.ts (the whole route tree)
src/data/       stats, services, process, differentiators, testimonials, faq, posts, images
src/lib/        utils.ts (cn), validations.ts (zod contact schema)
```

**Content is data-driven.** Sections read from `src/config/` and `src/data/`; nothing is
hardcoded in JSX. The landing-page section order in `page.tsx` encodes the conversion funnel.

`src/config/navigation.ts` already contains the **complete route tree** (16 service pages,
25 course pages, insights, legal, footer), so the mega menu is finished. Building an inner page
means adding the file at the path already listed there.

## Placeholders still to replace

All are clearly marked in code:

- `src/config/site.ts` — email, phone, address, social URLs, production domain
- `src/data/testimonials.ts` — three placeholder quotes; set `isPlaceholder: false` per entry
  once real approved text lands and the "Sample" badge disappears automatically
- `src/data/posts.ts` — three placeholder articles
- `src/components/sections/TrustStrip.tsx` — partner/client logo slots
- The lead form's submit handler in `src/components/sections/ContactForm.tsx` is **stubbed**.
  Validation and the success/error UI are real; only the transport is missing. Wire it to an
  API route when `/contact` is built.

## Imagery

Unsplash photographs, hotlinked through `next/image` with `images.unsplash.com` in
`next.config.ts` `remotePatterns`. IDs live in `src/data/images.ts` and each was verified to
return 200 before being committed. They can be pulled into `/public/images` later for CDN
independence and a tighter CSP without touching a component.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build (verify before declaring done)
- `npm run lint` — ESLint (NOT run by `next build` in Next 16)
- `npx tsc --noEmit` — typecheck

## Local preview gotcha

This repo is often opened as an *additional* working directory alongside another project. The
Browser pane's `preview_start` resolves `.claude/launch.json` from the session's **primary**
root, so asking it for this project's config by name can silently start a different project's
dev server. Start this one explicitly on a non-3000 port and then preview by URL:

```bash
npx next dev --port 3200
```

## Not yet built

Every inner page (16 services, 25 courses, about, contact, blog, webinar, faq, career,
testimonials, 6 legal pages), the contact API route and email delivery, analytics, and
deployment. The nav, tokens and primitives are built to absorb all of it without rework.
