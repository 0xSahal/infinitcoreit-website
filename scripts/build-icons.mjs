/**
 * App icons, generated from the real mark.
 *
 * The mark sits on the brand navy rather than on transparency: a transparent
 * icon would put dark navy artwork straight onto dark browser chrome and
 * disappear. Navy plate + the reversed (light) mark reads on both.
 *
 * Run: node scripts/build-icons.mjs
 */
import sharp from 'sharp';

const NAVY = '#0b1533';

async function icon(size, out, padding = 0.16) {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp('public/images/logo-mark-dark.png')
    .resize({ width: inner, fit: 'inside', kernel: 'lanczos3' })
    .toBuffer();
  const meta = await sharp(mark).metadata();

  await sharp({ create: { width: size, height: size, channels: 4, background: NAVY } })
    .composite([
      {
        input: mark,
        left: Math.round((size - meta.width) / 2),
        top: Math.round((size - meta.height) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toFile(out);

  console.log(`${out}  ${size}x${size}`);
}

await icon(512, 'src/app/icon.png');
await icon(180, 'src/app/apple-icon.png', 0.12);
