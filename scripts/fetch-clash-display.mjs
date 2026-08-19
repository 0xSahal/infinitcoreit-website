/**
 * Downloads Clash Display from Fontshare so the site self-hosts it.
 *
 * Clash Display is not on Google Fonts, and v2 requires next/font for all three
 * faces. Fontshare's CDN paths are content-hashed, so they are read out of the
 * live CSS rather than hardcoded: if Fontshare reissues the files, re-running
 * this picks up the new URLs.
 *
 * Run: node scripts/fetch-clash-display.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const WEIGHTS = [400, 500, 600, 700];
const OUT_DIR = 'src/app/fonts';
const CSS_URL = `https://api.fontshare.com/v2/css?f%5B%5D=clash-display@${WEIGHTS.join(',')}&display=swap`;

const res = await fetch(CSS_URL, { headers: { 'User-Agent': 'Mozilla/5.0' } });
if (!res.ok) throw new Error(`Fontshare CSS returned ${res.status}`);
const css = await res.text();

// Each @font-face block carries one weight and one woff2 URL.
const blocks = css.split('@font-face').slice(1);
const found = new Map();

for (const block of blocks) {
  const weight = block.match(/font-weight:\s*(\d+)/)?.[1];
  const url = block.match(/url\('(\/\/[^']+\.woff2)'\)/)?.[1];
  if (!weight || !url) continue;
  if (!WEIGHTS.includes(Number(weight))) continue;
  found.set(Number(weight), `https:${url}`);
}

const missing = WEIGHTS.filter((w) => !found.has(w));
if (missing.length) {
  throw new Error(`No woff2 found for weight(s): ${missing.join(', ')}`);
}

await mkdir(OUT_DIR, { recursive: true });

for (const [weight, url] of [...found.entries()].sort((a, b) => a[0] - b[0])) {
  const fileRes = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!fileRes.ok) throw new Error(`Weight ${weight} returned ${fileRes.status}`);
  const buf = Buffer.from(await fileRes.arrayBuffer());

  // wOF2 magic number, so a redirect to an HTML error page cannot slip through.
  if (buf.subarray(0, 4).toString('latin1') !== 'wOF2') {
    throw new Error(`Weight ${weight} is not a woff2 file`);
  }

  const file = path.join(OUT_DIR, `ClashDisplay-${weight}.woff2`);
  await writeFile(file, buf);
  console.log(`${file}  ${(buf.length / 1024).toFixed(1)} KB`);
}

console.log(`\nDone. ${found.size} weights in ${OUT_DIR}/`);
