/**
 * Turns the supplied logo JPEG into transparent PNGs WITHOUT altering the
 * artwork. Colours are preserved exactly; only the white backdrop is removed.
 *
 * Method: the logo was flattened onto white, so observed = fg*a + 255*(1-a).
 * The minimum channel is a reliable "whiteness" probe here (white ~255, while
 * every ink in this mark — navy, blue, grey — has a low minimum). We map that
 * to alpha through a soft ramp, then un-premultiply the partially transparent
 * edge pixels back off white so no pale fringe survives on a dark background.
 *
 * Run: node scripts/build-logo-assets.mjs
 */
import sharp from 'sharp';

const SRC = 'public/images/logo-reference.jpeg';
const OUT = 'public/images';

/*
 * These are tuned tight on purpose. The source is a JPEG, so every hard edge
 * carries compression ringing: near-white pixels a shade off 255 hugging the
 * artwork. A loose CLEAR_AT keeps them as low-alpha pixels, which are invisible
 * on white but read as a pale halo on a dark background. Cutting at 242 drops
 * the ringing entirely.
 */
const OPAQUE_AT = 224; // min-channel at or below this is fully solid ink
const CLEAR_AT = 242; // min-channel at or above this is pure background

const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

const rgba = Buffer.alloc(width * height * 4);

for (let p = 0; p < width * height; p++) {
  const i = p * channels;
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const min = Math.min(r, g, b);

  let a;
  if (min >= CLEAR_AT) a = 0;
  else if (min <= OPAQUE_AT) a = 1;
  else a = (CLEAR_AT - min) / (CLEAR_AT - OPAQUE_AT);

  const o = p * 4;
  if (a === 0) continue; // buffer is already zeroed

  // Un-premultiply off white so edge pixels keep their true colour.
  const un = (c) => {
    if (a >= 1) return c;
    return Math.max(0, Math.min(255, Math.round((c - 255 * (1 - a)) / a)));
  };

  rgba[o] = un(r);
  rgba[o + 1] = un(g);
  rgba[o + 2] = un(b);
  rgba[o + 3] = Math.round(a * 255);
}

const alphaAt = (x, y) => rgba[(y * width + x) * 4 + 3];

/** Exact bounding box of visible pixels within a y-range. */
function bbox(yFrom, yTo) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = yFrom; y <= yTo; y++) {
    for (let x = 0; x < width; x++) {
      if (alphaAt(x, y) > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

const masterPng = await sharp(rgba, { raw: { width, height, channels: 4 } }).png().toBuffer();

async function emit(name, region, targetWidth) {
  // Masters are sized ~3x the largest place each asset renders, which is plenty
  // for HiDPI. Palette quantisation keeps the files small; at 256 colours the
  // navy-to-blue gradient shows no visible banding at these dimensions.
  await sharp(masterPng)
    .extract(region)
    .resize({ width: targetWidth, fit: 'inside', kernel: 'lanczos3' })
    .png({ compressionLevel: 9, palette: true, colours: 256, effort: 10 })
    .toFile(`${OUT}/${name}.png`);
  const meta = await sharp(`${OUT}/${name}.png`).metadata();
  console.log(
    `${name.padEnd(14)} crop ${region.width}x${region.height} @${region.left},${region.top}  ->  ${meta.width}x${meta.height}`
  );
}

// Bands measured by scripts/inspect-logo.mjs:
//   mark 204-614, wordmark 687-747, tagline 795-818
const full = bbox(0, height - 1);
const mark = bbox(190, 660);

await emit('logo-full', full, 900); // complete stacked lockup, as supplied
await emit('logo-mark', mark, 360); // infinity + diamond only

// Report the ink colours so dark-theme legibility can be judged with numbers.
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

function sample(label, region) {
  const buckets = new Map();
  for (let y = region.top; y < region.top + region.height; y++) {
    for (let x = region.left; x < region.left + region.width; x++) {
      const o = (y * width + x) * 4;
      if (rgba[o + 3] < 250) continue;
      const key = `${rgba[o] >> 4},${rgba[o + 1] >> 4},${rgba[o + 2] >> 4}`;
      buckets.set(key, (buckets.get(key) ?? 0) + 1);
    }
  }
  const top5 = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  console.log(`\n${label} dominant inks:`);
  for (const [key, count] of top5) {
    const rgb = key.split(',').map((n) => (parseInt(n, 10) << 4) + 8);
    const hex = '#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join('');
    console.log(
      `  ${hex} ${String(count).padStart(7)}px   on dark #070c1c: ${String(ratio(rgb, [7, 12, 28])).padStart(5)}   on white: ${ratio(rgb, [255, 255, 255])}`
    );
  }
}

sample('MARK', mark);
sample('WORDMARK', bbox(670, height - 1));
