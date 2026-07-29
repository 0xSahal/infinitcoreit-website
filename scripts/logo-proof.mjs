/**
 * Renders the shipping logo configuration over both theme backgrounds.
 * Run: node scripts/logo-proof.mjs
 */
import sharp from 'sharp';

const W = 1240;
const PANEL = 420;

const label = (text, color) =>
  Buffer.from(
    `<svg width="${W}" height="40"><text x="28" y="28" font-family="monospace" font-size="19" fill="${color}">${text}</text></svg>`
  );

async function panel(bg, file, text, textColor) {
  const logo = await sharp(file).resize({ width: 620, fit: 'inside' }).toBuffer();
  const meta = await sharp(logo).metadata();
  return sharp({ create: { width: W, height: PANEL, channels: 4, background: bg } })
    .composite([
      {
        input: logo,
        left: Math.round((W - meta.width) / 2),
        top: Math.round((PANEL - meta.height) / 2),
      },
      { input: label(text, textColor), left: 0, top: 12 },
    ])
    .png()
    .toBuffer();
}

const a = await panel(
  '#ffffff',
  'public/images/logo-full.png',
  'LIGHT THEME  #ffffff  -  original artwork, untouched',
  '#0b1533'
);
const b = await panel(
  '#070c1c',
  'public/images/logo-full-dark.png',
  'DARK THEME  #070c1c  -  reversed variant, navy now 13.6:1',
  '#8fb4ff'
);

await sharp({ create: { width: W, height: PANEL * 2, channels: 4, background: '#888888' } })
  .composite([
    { input: a, left: 0, top: 0 },
    { input: b, left: 0, top: PANEL },
  ])
  .png()
  .toFile('logo-proof.png');

console.log('wrote logo-proof.png');
