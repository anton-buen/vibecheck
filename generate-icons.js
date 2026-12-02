// Script to generate PNG icons for iOS PWA
// Requires: npm install sharp svg2img

const fs = require('fs');
const sharp = require('sharp');

// Simple octopus SVG with coral background
const octopusSVG = `
<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="220" fill="#FF3B30"/>
  <defs>
    <radialGradient id="body" gradientUnits="userSpaceOnUse" cx="130" cy="110" r="135">
      <stop offset="0%" stop-color="#FFB74D" />
      <stop offset="52%" stop-color="#FB8C00" />
      <stop offset="100%" stop-color="#E65100" />
    </radialGradient>
  </defs>
  <g transform="translate(20, 20)">
    <path d="M46,124 C44,52 82,14 134,14 C186,14 212,54 208,120 C206,136 174,144 132,144 C86,144 48,138 46,124 Z" fill="url(#body)"/>
    <ellipse cx="108" cy="101" rx="11" ry="13" fill="#111111"/>
    <circle cx="112" cy="95" r="3.8" fill="#FFFFFF"/>
    <ellipse cx="174" cy="100" rx="10" ry="12.5" fill="#111111"/>
    <circle cx="177" cy="94" r="3.5" fill="#FFFFFF"/>
    <path d="M134,117 Q143.5,127 153,117" fill="none" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
  </g>
</svg>
`;

const sizes = [
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'icon-192.png' },
  { size: 512, name: 'icon-512.png' }
];

async function generateIcons() {
  console.log('Generating PNG icons...');
  
  for (const { size, name } of sizes) {
    try {
      await sharp(Buffer.from(octopusSVG))
        .resize(size, size)
        .png()
        .toFile(`public/${name}`);
      
      console.log(`✓ Generated ${name} (${size}×${size})`);
    } catch (error) {
      console.error(`✗ Failed to generate ${name}:`, error.message);
    }
  }
  
  console.log('Done!');
}

generateIcons();
