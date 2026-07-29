/**
 * Renders the logo at the exact pixel sizes it is used at, over both theme
 * backgrounds, so sizing decisions are made by looking rather than guessing.
 * Run: node scripts/logo-proof.mjs
 */
import sharp from 'sharp';

const W = 1280;
const ROW = 150;

// Heights the lockup actually renders at, in CSS px.
const USES = [
  { label: 'HEADER desktop, at top      84px', px: 84 },
  { label: 'HEADER desktop, scrolled    68px', px: 68 },
  { label: 'HEADER mobile,  at top      60px', px: 60 },
  { label: 'HEADER mobile,  scrolled    48px', px: 48 },
  { label: 'MOBILE drawer               52px', px: 52 },
  { label: 'FOOTER                      88px', px: 88 },
];

// The wordmark occupies ~9.7% of the lockup height, the tagline ~3.7%.
const WORDMARK_FRACTION = 0.097;
const TAGLINE_FRACTION = 0.037;

const label = (text, color, sub) =>
  Buffer.from(
    `<svg width="620" height="60">
      <text x="0" y="22" font-family="monospace" font-size="15" fill="${color}">${text}</text>
      <text x="0" y="44" font-family="monospace" font-size="13" fill="${color}" opacity="0.72">${sub}</text>
     </svg>`
  );

async function strip(bg, file, textColor) {
  const rows = [];
  for (const use of USES) {
    const logo = await sharp(file).resize({ height: use.px, fit: 'inside' }).toBuffer();
    const meta = await sharp(logo).metadata();
    const wm = (use.px * WORDMARK_FRACTION).toFixed(1);
    const tg = (use.px * TAGLINE_FRACTION).toFixed(1);
    const row = await sharp({
      create: { width: W, height: ROW, channels: 4, background: bg },
    })
      .composite([
        { input: logo, left: 60, top: Math.round((ROW - meta.height) / 2) },
        {
          input: label(
            use.label,
            textColor,
            `wordmark ~${wm}px tall   tagline ~${tg}px tall   lockup ${meta.width}x${meta.height}`
          ),
          left: 380,
          top: Math.round(ROW / 2) - 30,
        },
      ])
      .png()
      .toBuffer();
    rows.push(row);
  }
  return rows;
}

const lightRows = await strip('#ffffff', 'public/images/logo-full.png', '#0b1533');
const darkRows = await strip('#070c1c', 'public/images/logo-full-dark.png', '#9fc0ff');

const all = [...lightRows, ...darkRows];
const H = ROW * all.length;

await sharp({ create: { width: W, height: H, channels: 4, background: '#c9ccd4' } })
  .composite(all.map((input, i) => ({ input, left: 0, top: i * ROW })))
  .png()
  .toFile('logo-proof.png');

console.log(`wrote logo-proof.png (${W}x${H})`);
