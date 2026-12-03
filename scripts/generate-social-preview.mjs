// Generate the Open Graph/JPEG preview for WhatsApp, Facebook, LinkedIn, etc.
// Uses the exact production header logo SVG including its red Swiss flag.
// Change only the wordmark from near-black to white for a deep Google-blue
// background; do not redraw the mark, stretch proportions or alter the flag.
// A new versioned image URL prevents stale old-green thumbnail caching.
import { readFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE = resolve(ROOT, 'public/images/logo/tcm-ch-logo-kliniken-black.svg');
const TARGET = resolve(ROOT, 'public/og/tcm-ch-og-blue-flag-2026-12.jpg');
const W = 1200;
const H = 630;

const source = await readFile(SOURCE, 'utf8');
if (!source.includes('fill: #020b10') ||
    !source.includes('fill="#DA291C"') ||
    !source.includes('fill="#FFFFFF"')) {
  throw new Error('Social preview: original Swiss-flag brand SVG changed; review before regenerating.');
}
const logoWhite = source.replace('fill: #020b10', 'fill: #FFFFFF');
const logoWidth = 850;
const logo = await sharp(Buffer.from(logoWhite))
  .resize({ width: logoWidth })
  .png()
  .toBuffer();
const { height: logoHeight } = await sharp(logo).metadata();
if (!logoHeight) throw new Error('Social preview: logo rasterization failed.');

const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1A73E8"/>
      <stop offset=".68" stop-color="#176BD7"/>
      <stop offset="1" stop-color="#155FC4"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#blue)"/>
  <rect x="44" y="44" width="${W-88}" height="${H-88}" rx="3" fill="none" stroke="#FFFFFF" stroke-opacity=".19" stroke-width="1"/>
</svg>`;
await mkdir(resolve(ROOT, 'public/og'), { recursive: true });
await sharp(Buffer.from(background))
  .composite([{ input: logo, left: Math.round((W-logoWidth)/2), top: Math.round((H-logoHeight)/2) }])
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile(TARGET);
console.log('Social preview: 1200×630 JPEG with exact Swiss-flag logo and new blue palette →', TARGET);
