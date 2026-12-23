#!/usr/bin/env node
// Generate Instagram assets for brown-bag-lunch campaign
import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// --- INSTAGRAM FEED POST (1080x1080) ---
const feedSvg = `
<svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a"/>
      <stop offset="100%" style="stop-color:#1a0808"/>
    </linearGradient>
  </defs>
  <rect width="1080" height="1080" fill="url(#bg)"/>
  <rect x="0" y="0" width="6" height="1080" fill="#D4261A"/>
  <rect x="0" y="0" width="1080" height="4" fill="#D4261A" opacity="0.3"/>

  <!-- BMHWA label -->
  <text x="60" y="80" font-family="monospace" font-size="16" fill="#666" letter-spacing="3">
    <tspan fill="#D4261A">BMHWA</tspan> BROWN BAG LUNCH
  </text>

  <!-- Title -->
  <text x="60" y="200" font-family="Arial Black, Impact, sans-serif" font-size="82" fill="#ffffff" font-weight="900">CAN GOOD</text>
  <text x="60" y="295" font-family="Arial Black, Impact, sans-serif" font-size="82" fill="#ffffff" font-weight="900">MENTAL</text>
  <text x="60" y="390" font-family="Arial Black, Impact, sans-serif" font-size="82" fill="#ffffff" font-weight="900">HEALTH</text>
  <text x="60" y="500" font-family="Arial Black, Impact, sans-serif" font-size="90" fill="#D4261A" font-weight="900">'GO VIRAL'?</text>

  <!-- Separator -->
  <rect x="60" y="540" width="80" height="4" fill="#D4261A"/>

  <!-- Subtitle -->
  <text x="60" y="595" font-family="monospace" font-size="15" fill="#888" letter-spacing="2">MACHINE LEARNING · NETWORK SCIENCE</text>
  <text x="60" y="620" font-family="monospace" font-size="15" fill="#888" letter-spacing="2">COMMUNITY-LED HEALING</text>

  <!-- Date -->
  <text x="60" y="700" font-family="monospace" font-size="28" fill="#ffffff" font-weight="bold">25 MARCH 2026</text>
  <text x="60" y="738" font-family="monospace" font-size="18" fill="#999">12:00 – 13:00 GMT · Online · Free</text>

  <!-- Speakers -->
  <text x="60" y="810" font-family="sans-serif" font-size="18" fill="#ccc">Dr Rob Berkeley MBE presents</text>
  <text x="60" y="840" font-family="sans-serif" font-size="18" fill="#ccc">Dr Ariel Breaux Torres in conversation</text>

  <!-- Bottom bar -->
  <rect x="0" y="930" width="1080" height="150" fill="rgba(212,38,26,0.08)"/>
  <rect x="0" y="930" width="1080" height="1" fill="#D4261A" opacity="0.3"/>
  <text x="60" y="990" font-family="Arial Black, Impact, sans-serif" font-size="28" fill="#ffffff" font-weight="900" letter-spacing="4">BLKOUT</text>
  <text x="235" y="990" font-family="sans-serif" font-size="24" fill="#444">×</text>
  <text x="268" y="990" font-family="Arial Black, Impact, sans-serif" font-size="22" fill="#888" font-weight="900" letter-spacing="3">BMHWA</text>
  <text x="1020" y="990" font-family="monospace" font-size="14" fill="#D4261A" text-anchor="end">critical.blkoutuk.com</text>
  <text x="1020" y="1040" font-family="monospace" font-size="13" fill="#666" text-anchor="end">Link in bio to register</text>
</svg>`;

// --- STORY SLIDE 1: Title (1080x1920) ---
const story1Svg = `
<svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="#0a0a0a"/>
  <rect x="0" y="0" width="6" height="1920" fill="#D4261A"/>

  <!-- BMHWA label -->
  <text x="60" y="200" font-family="monospace" font-size="18" fill="#666" letter-spacing="4">
    <tspan fill="#D4261A">BMHWA</tspan> BROWN BAG LUNCH
  </text>

  <!-- Main title centred vertically -->
  <text x="60" y="550" font-family="Arial Black, Impact, sans-serif" font-size="110" fill="#ffffff" font-weight="900">CAN</text>
  <text x="60" y="670" font-family="Arial Black, Impact, sans-serif" font-size="110" fill="#ffffff" font-weight="900">GOOD</text>
  <text x="60" y="790" font-family="Arial Black, Impact, sans-serif" font-size="110" fill="#ffffff" font-weight="900">MENTAL</text>
  <text x="60" y="910" font-family="Arial Black, Impact, sans-serif" font-size="110" fill="#ffffff" font-weight="900">HEALTH</text>
  <text x="60" y="1080" font-family="Arial Black, Impact, sans-serif" font-size="120" fill="#D4261A" font-weight="900">'GO</text>
  <text x="60" y="1200" font-family="Arial Black, Impact, sans-serif" font-size="120" fill="#D4261A" font-weight="900">VIRAL'?</text>

  <!-- Bottom -->
  <rect x="60" y="1600" width="80" height="4" fill="#D4261A"/>
  <text x="60" y="1660" font-family="Arial Black, Impact, sans-serif" font-size="30" fill="#ffffff" font-weight="900" letter-spacing="5">BLKOUT</text>
  <text x="280" y="1660" font-family="sans-serif" font-size="26" fill="#444">×</text>
  <text x="320" y="1660" font-family="Arial Black, Impact, sans-serif" font-size="24" fill="#888" font-weight="900" letter-spacing="4">BMHWA</text>

  <!-- Red accents -->
  <rect x="1074" y="0" width="6" height="300" fill="#D4261A" opacity="0.3"/>
</svg>`;

// --- STORY SLIDE 2: Details (1080x1920) ---
const story2Svg = `
<svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="#0a0a0a"/>
  <rect x="0" y="0" width="6" height="1920" fill="#D4261A"/>

  <!-- Subtitle -->
  <text x="60" y="200" font-family="monospace" font-size="16" fill="#D4261A" letter-spacing="4">CRITICAL FREQUENCY</text>

  <!-- Body -->
  <text x="60" y="380" font-family="sans-serif" font-size="36" fill="#ffffff" font-weight="700">Machine learning.</text>
  <text x="60" y="430" font-family="sans-serif" font-size="36" fill="#ffffff" font-weight="700">Network science.</text>
  <text x="60" y="480" font-family="sans-serif" font-size="36" fill="#ffffff" font-weight="700">Community-led healing.</text>

  <rect x="60" y="530" width="60" height="3" fill="#D4261A"/>

  <text x="60" y="620" font-family="sans-serif" font-size="28" fill="#ccc" line-height="1.6">BLKOUT UK's Critical Frequency</text>
  <text x="60" y="660" font-family="sans-serif" font-size="28" fill="#ccc">project — shared for collective</text>
  <text x="60" y="700" font-family="sans-serif" font-size="28" fill="#ccc">thinking.</text>

  <!-- Date block -->
  <rect x="40" y="820" width="1000" height="260" rx="8" fill="rgba(212,38,26,0.08)" stroke="#D4261A" stroke-width="1" stroke-opacity="0.2"/>
  <text x="80" y="890" font-family="monospace" font-size="38" fill="#ffffff" font-weight="bold">25 MARCH 2026</text>
  <text x="80" y="940" font-family="monospace" font-size="22" fill="#999">12:00 – 13:00 GMT</text>
  <text x="80" y="980" font-family="monospace" font-size="22" fill="#999">Online (Microsoft Teams)</text>
  <text x="80" y="1030" font-family="monospace" font-size="26" fill="#D4261A" font-weight="bold">FREE</text>

  <!-- Speakers -->
  <text x="60" y="1200" font-family="sans-serif" font-size="20" fill="#666" letter-spacing="3">SPEAKERS</text>
  <rect x="60" y="1230" width="960" height="1" fill="#222"/>

  <text x="60" y="1290" font-family="sans-serif" font-size="26" fill="#ffffff" font-weight="700">Dr Rob Berkeley MBE</text>
  <text x="60" y="1325" font-family="monospace" font-size="16" fill="#888">Co-Director, BLKOUT UK</text>
  <text x="60" y="1360" font-family="sans-serif" font-size="20" fill="#999">From problem to vision to open questions</text>

  <rect x="60" y="1400" width="960" height="1" fill="#222"/>

  <text x="60" y="1460" font-family="sans-serif" font-size="26" fill="#ffffff" font-weight="700">Dr Ariel Breaux Torres</text>
  <text x="60" y="1495" font-family="monospace" font-size="16" fill="#888">In conversation</text>
  <text x="60" y="1530" font-family="sans-serif" font-size="20" fill="#999">Exploring assumptions, interrogating the logic</text>

  <!-- Bottom -->
  <text x="60" y="1780" font-family="Arial Black, Impact, sans-serif" font-size="26" fill="#ffffff" font-weight="900" letter-spacing="4">BLKOUT</text>
  <text x="250" y="1780" font-family="sans-serif" font-size="22" fill="#444">×</text>
  <text x="285" y="1780" font-family="Arial Black, Impact, sans-serif" font-size="20" fill="#888" font-weight="900" letter-spacing="3">BMHWA</text>
</svg>`;

// --- STORY SLIDE 3: CTA (1080x1920) ---
const story3Svg = `
<svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="#0a0a0a"/>
  <rect x="0" y="0" width="6" height="1920" fill="#D4261A"/>

  <!-- Quote -->
  <text x="60" y="450" font-family="sans-serif" font-size="48" fill="#ffffff" font-weight="600" font-style="italic">"Solidarity is</text>
  <text x="60" y="510" font-family="sans-serif" font-size="48" fill="#ffffff" font-weight="600" font-style="italic">built through</text>
  <text x="60" y="570" font-family="sans-serif" font-size="48" fill="#D4261A" font-weight="600" font-style="italic">challenge,</text>
  <text x="60" y="630" font-family="sans-serif" font-size="48" fill="#ffffff" font-weight="600" font-style="italic">not around it."</text>

  <rect x="60" y="690" width="80" height="4" fill="#D4261A"/>

  <!-- CTA -->
  <rect x="100" y="900" width="880" height="120" rx="4" fill="#D4261A"/>
  <text x="540" y="975" font-family="Arial Black, Impact, sans-serif" font-size="36" fill="#ffffff" font-weight="900" text-anchor="middle" letter-spacing="3">REGISTER NOW</text>

  <text x="540" y="1080" font-family="monospace" font-size="18" fill="#999" text-anchor="middle">Grab your lunch and pull up a chair</text>
  <text x="540" y="1115" font-family="monospace" font-size="16" fill="#666" text-anchor="middle">Link in bio</text>

  <!-- URL -->
  <text x="540" y="1250" font-family="monospace" font-size="20" fill="#D4261A" text-anchor="middle">critical.blkoutuk.com</text>

  <!-- Bottom -->
  <text x="540" y="1700" font-family="Arial Black, Impact, sans-serif" font-size="30" fill="#ffffff" font-weight="900" letter-spacing="5" text-anchor="middle">BLKOUT</text>
  <text x="540" y="1750" font-family="sans-serif" font-size="16" fill="#666" text-anchor="middle">Community-Owned Liberation Platform</text>
</svg>`;

const images = [
  { svg: feedSvg, name: 'brown-bag-instagram-feed.png', label: 'Feed post (1080x1080)' },
  { svg: story1Svg, name: 'brown-bag-story-1-title.png', label: 'Story slide 1 — Title (1080x1920)' },
  { svg: story2Svg, name: 'brown-bag-story-2-details.png', label: 'Story slide 2 — Details (1080x1920)' },
  { svg: story3Svg, name: 'brown-bag-story-3-cta.png', label: 'Story slide 3 — CTA (1080x1920)' },
];

for (const img of images) {
  const output = join(__dirname, img.name);
  await sharp(Buffer.from(img.svg)).png().toFile(output);
  console.log(`✓ ${img.label}: ${img.name}`);
}

console.log('\nAll Instagram assets generated.');
