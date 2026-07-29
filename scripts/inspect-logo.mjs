import sharp from 'sharp';

const src = 'public/images/logo-reference.jpeg';
const img = sharp(src);
const meta = await img.metadata();
console.log('meta:', meta.width, 'x', meta.height, meta.format, 'channels', meta.channels);

const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

const at = (x, y) => {
  const i = (y * width + x) * channels;
  return [data[i], data[i + 1], data[i + 2]];
};

// Corner samples tell us how clean the "white" really is.
console.log('corners:', [
  at(0, 0),
  at(width - 1, 0),
  at(0, height - 1),
  at(width - 1, height - 1),
].map((c) => c.join(',')));

// Bounding box of everything that is not near-white, at a few thresholds.
for (const threshold of [250, 244, 236]) {
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = at(x, y);
      if (r < threshold || g < threshold || b < threshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  console.log(`threshold ${threshold}: box x[${minX}-${maxX}] y[${minY}-${maxY}] => ${maxX - minX + 1}x${maxY - minY + 1}`);
}

// Row profile: find the vertical gaps that separate mark / wordmark / tagline.
const rowInk = [];
for (let y = 0; y < height; y++) {
  let n = 0;
  for (let x = 0; x < width; x++) {
    const [r, g, b] = at(x, y);
    if (r < 240 || g < 240 || b < 240) n++;
  }
  rowInk.push(n);
}
const bands = [];
let start = null;
for (let y = 0; y < height; y++) {
  const inked = rowInk[y] > 2;
  if (inked && start === null) start = y;
  if (!inked && start !== null) {
    if (y - start > 4) bands.push([start, y - 1]);
    start = null;
  }
}
if (start !== null) bands.push([start, height - 1]);
console.log('horizontal bands (y ranges with ink):', bands.map(([a, b]) => `${a}-${b} (h${b - a + 1})`));
