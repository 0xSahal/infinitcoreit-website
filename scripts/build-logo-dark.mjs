/**
 * Produces the "on dark" (reversed) lockup from the transparent masters.
 *
 * The supplied artwork runs from deep navy to electric blue. On the dark theme
 * the navy end measures 1.00:1 against the background, so half the mark and the
 * word "INFINIT" disappear.
 *
 * Rather than recolour by hand, this inverts LIGHTNESS ONLY in HSL and leaves
 * hue and saturation untouched. Consequences:
 *   - deep navy  (L 0.12) -> near white (L 0.88), still faintly blue-tinted
 *   - brand blue (L 0.52) -> L 0.48, i.e. visually the same blue
 * So the gradient simply reads light-to-blue instead of navy-to-blue, the hue
 * is preserved exactly, and nothing about the shape or spacing changes.
 *
 * Run: node scripts/build-logo-dark.mjs
 */
import sharp from 'sharp';

const OUT = 'public/images';

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [
    Math.round(hue(h + 1 / 3) * 255),
    Math.round(hue(h) * 255),
    Math.round(hue(h - 1 / 3) * 255),
  ];
}

async function reverse(inName, outName) {
  const { data, info } = await sharp(`${OUT}/${inName}.png`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.from(data);
  for (let p = 0; p < info.width * info.height; p++) {
    const o = p * 4;
    if (out[o + 3] === 0) continue;
    const [h, s, l] = rgbToHsl(out[o], out[o + 1], out[o + 2]);
    // Invert lightness, then lift the floor a little so the brightest blue does
    // not crush toward black.
    const nl = Math.min(1, Math.max(0.42, 1 - l));
    const [r, g, b] = hslToRgb(h, s, nl);
    out[o] = r;
    out[o + 1] = g;
    out[o + 2] = b;
  }

  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(`${OUT}/${outName}.png`);

  // Report resulting contrast against the dark background.
  const lum = (r, g, b) => {
    const f = (c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (fg, bg) => {
    const [L1, L2] = [lum(...fg), lum(...bg)].sort((x, y) => y - x);
    return +(((L1 + 0.05) / (L2 + 0.05)).toFixed(2));
  };
  const buckets = new Map();
  for (let p = 0; p < info.width * info.height; p++) {
    const o = p * 4;
    if (out[o + 3] < 250) continue;
    const key = `${out[o] >> 4},${out[o + 1] >> 4},${out[o + 2] >> 4}`;
    buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }
  const top = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  console.log(`${outName}.png  ${info.width}x${info.height}`);
  for (const [key, count] of top) {
    const rgb = key.split(',').map((n) => (parseInt(n, 10) << 4) + 8);
    const hex = '#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join('');
    console.log(`   ${hex} ${String(count).padStart(7)}px  on dark #070c1c: ${ratio(rgb, [7, 12, 28])}`);
  }
}

await reverse('logo-full', 'logo-full-dark');
await reverse('logo-mark', 'logo-mark-dark');
