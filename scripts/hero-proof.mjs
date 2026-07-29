/**
 * Reconstructs the hero's photographic treatment (filter + both navy grades)
 * exactly as the browser renders it, so the image choice can be judged without
 * a screenshot. Text is not drawn; this is about how the photo reads.
 *
 * Run: node scripts/hero-proof.mjs
 */
import sharp from 'sharp';

const W = 1400;
const H = 780;
const URL =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=2000&q=78&auto=format&fit=crop';

const res = await fetch(URL);
if (!res.ok) throw new Error(`Unsplash returned ${res.status}`);
const source = Buffer.from(await res.arrayBuffer());

// CSS: brightness(1.12) saturate(0.85) contrast handled by the grade
const base = await sharp(source)
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 1.12, saturation: 0.85 })
  .toBuffer();

// The two gradients from Hero.tsx, as SVG overlays.
const grades = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="side" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%"   stop-color="#070c1c" stop-opacity="0.98"/>
      <stop offset="26%"  stop-color="#070c1c" stop-opacity="0.95"/>
      <stop offset="48%"  stop-color="#070c1c" stop-opacity="0.66"/>
      <stop offset="72%"  stop-color="#070c1c" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#070c1c" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="vert" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#070c1c" stop-opacity="0.5"/>
      <stop offset="22%"  stop-color="#070c1c" stop-opacity="0.06"/>
      <stop offset="62%"  stop-color="#070c1c" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#070c1c" stop-opacity="0.97"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#side)"/>
  <rect width="${W}" height="${H}" fill="url(#vert)"/>
</svg>`);

await sharp(base)
  .composite([{ input: grades }])
  .png()
  .toFile('hero-proof.png');

// Report how much of the frame stays readable rather than crushed to navy.
const { data, info } = await sharp('hero-proof.png').raw().toBuffer({ resolveWithObject: true });
const bands = 7;
const out = [];
for (let b = 0; b < bands; b++) {
  const x0 = Math.floor((b * info.width) / bands);
  const x1 = Math.floor(((b + 1) * info.width) / bands);
  let sum = 0;
  let n = 0;
  for (let y = 0; y < info.height; y += 4) {
    for (let x = x0; x < x1; x += 4) {
      const i = (y * info.width + x) * info.channels;
      sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      n++;
    }
  }
  out.push(`${Math.round((x0 / info.width) * 100)}%-${Math.round((x1 / info.width) * 100)}%: ${(sum / n).toFixed(1)}`);
}
console.log('wrote hero-proof.png');
console.log('mean brightness by horizontal band (0=black, 255=white):');
out.forEach((o) => console.log('  ' + o));
