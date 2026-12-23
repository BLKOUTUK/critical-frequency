#!/usr/bin/env node
// Generate OG image for brown-bag-lunch using sharp SVG overlay
import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const WIDTH = 1200;
const HEIGHT = 675;

const svg = `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a"/>
      <stop offset="100%" style="stop-color:#1a0a0a"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>

  <!-- Red accent bar left -->
  <rect x="0" y="0" width="6" height="${HEIGHT}" fill="#D4261A"/>

  <!-- Scanline effect -->
  <rect x="0" y="160" width="${WIDTH}" height="1" fill="rgba(212,38,26,0.15)"/>
  <rect x="0" y="320" width="${WIDTH}" height="1" fill="rgba(212,38,26,0.1)"/>
  <rect x="0" y="480" width="${WIDTH}" height="1" fill="rgba(212,38,26,0.08)"/>

  <!-- BMHWA Brown Bag Lunch Series -->
  <text x="60" y="80" font-family="monospace" font-size="14" fill="#666" letter-spacing="3" text-transform="uppercase">
    <tspan fill="#D4261A">BMHWA</tspan> BROWN BAG LUNCH SERIES
  </text>

  <!-- Main title -->
  <text x="60" y="165" font-family="Arial Black, Impact, sans-serif" font-size="72" fill="#ffffff" font-weight="900" letter-spacing="-1">CAN GOOD</text>
  <text x="60" y="245" font-family="Arial Black, Impact, sans-serif" font-size="72" fill="#ffffff" font-weight="900" letter-spacing="-1">MENTAL HEALTH</text>
  <text x="60" y="330" font-family="Arial Black, Impact, sans-serif" font-size="76" fill="#D4261A" font-weight="900" letter-spacing="-1">'GO VIRAL'?</text>

  <!-- Subtitle -->
  <text x="60" y="385" font-family="monospace" font-size="15" fill="#888" letter-spacing="2">MACHINE LEARNING · NETWORK SCIENCE · COMMUNITY-LED HEALING</text>

  <!-- Separator -->
  <rect x="60" y="415" width="60" height="3" fill="#D4261A"/>

  <!-- Date/time -->
  <text x="60" y="465" font-family="monospace" font-size="20" fill="#ffffff" font-weight="bold">Wednesday 25 March 2026</text>
  <text x="60" y="495" font-family="monospace" font-size="16" fill="#999">12:00 – 13:00 GMT · Online · Free</text>

  <!-- Speakers -->
  <text x="60" y="545" font-family="sans-serif" font-size="16" fill="#ccc">Dr Rob Berkeley MBE presents · Dr Ariel Breaux Torres in conversation</text>

  <!-- Bottom logos area -->
  <text x="60" y="630" font-family="Arial Black, Impact, sans-serif" font-size="22" fill="#ffffff" font-weight="900" letter-spacing="3">BLKOUT</text>
  <text x="200" y="630" font-family="sans-serif" font-size="20" fill="#444">×</text>
  <text x="230" y="630" font-family="Arial Black, Impact, sans-serif" font-size="18" fill="#666" font-weight="900" letter-spacing="2">BMHWA</text>

  <!-- URL -->
  <text x="1140" y="630" font-family="monospace" font-size="13" fill="#D4261A" text-anchor="end">critical.blkoutuk.com</text>

  <!-- Red corner accent -->
  <rect x="${WIDTH - 80}" y="0" width="80" height="4" fill="#D4261A"/>
  <rect x="${WIDTH - 4}" y="0" width="4" height="80" fill="#D4261A"/>
</svg>`;

const output = join(__dirname, 'brown-bag-og.png');

await sharp(Buffer.from(svg))
  .png()
  .toFile(output);

console.log(`OG image generated: ${output}`);
console.log(`Size: ${WIDTH}x${HEIGHT}`);
