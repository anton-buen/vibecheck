/**
 * Generate PNG icons from our ACTUAL Level 1 grumpy red octopus
 * with white background for iOS Home Screen and PWA
 */

const sharp = require('sharp');
const fs = require('fs');

// Our EXACT Level 1 grumpy red octopus from renderBrandOctopusSvg(1)
const level1Colors = {
  bodyMain: '#F44336',
  bodyDark: '#D32F2F',
  bodyLight: '#FF7961',
  rimColor: '#B0BEC5'
};

const level1SVG = `
<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="body-grad" gradientUnits="userSpaceOnUse" cx="112" cy="78" r="135">
      <stop offset="0%" stop-color="${level1Colors.bodyLight}" />
      <stop offset="52%" stop-color="${level1Colors.bodyMain}" />
      <stop offset="100%" stop-color="${level1Colors.bodyDark}" />
    </radialGradient>
    <linearGradient id="back-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${level1Colors.bodyMain}" />
      <stop offset="100%" stop-color="${level1Colors.bodyDark}" />
    </linearGradient>
  </defs>
  
  <!-- Back-Left Tentacle + Grey Underside Rim -->
  <path d="M52,142 C18,144 10,162 24,171 C38,179 62,171 76,161 Z" fill="url(#back-grad)"/>
  <path d="M16,163 C22,173 46,174 68,163 L64,157 C45,166 25,165 18,158 Z" fill="${level1Colors.rimColor}"/>
  
  <!-- Back-Right Tentacle + Grey Underside Rim -->
  <path d="M196,138 C232,140 246,156 232,167 C218,177 192,169 178,158 Z" fill="url(#back-grad)"/>
  <path d="M238,159 C232,169 208,171 186,160 L190,154 C209,163 229,162 236,154 Z" fill="${level1Colors.rimColor}"/>
  
  <!-- Main Smooth Dome Head -->
  <path d="M46,144 C44,72 82,34 134,34 C186,34 212,74 208,140 C206,156 174,164 132,164 C86,164 48,158 46,144 Z" fill="url(#body-grad)"/>
  
  <!-- Left Gloss Highlight Arc -->
  <path d="M56,134 C54,82 80,48 122,44" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.28"/>
  
  <!-- Top Swirl Spiral -->
  <path d="M134,47 C138,44 146,46 146,51 C146,56 136,58 129,55 C121,52 122,43 133,41 C145,39 156,45 154,53" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
  
  <!-- Front-Left Tentacle + Grey Underside Rim -->
  <path d="M74,152 C52,168 58,187 78,186 C95,185 104,171 108,159 Z" fill="url(#body-grad)"/>
  <path d="M58,176 C64,187 86,188 102,174 L97,169 C84,180 67,180 61,171 Z" fill="${level1Colors.rimColor}"/>
  
  <!-- Front-Right Tentacle + Grey Underside Rim -->
  <path d="M168,151 C192,166 196,184 176,185 C158,186 146,172 142,159 Z" fill="url(#body-grad)"/>
  <path d="M192,175 C186,186 164,187 148,173 L153,168 C166,179 183,179 189,170 Z" fill="${level1Colors.rimColor}"/>
  
  <!-- Front-Center Tentacle + Grey Underside Rim -->
  <path d="M107,158 C96,181 106,199 127,199 C148,199 156,181 144,158 Z" fill="url(#body-grad)"/>
  <path d="M101,185 C108,199 144,199 151,185 L145,181 C139,192 113,192 107,181 Z" fill="${level1Colors.rimColor}"/>
  
  <!-- Dark Angry Eyebrows -->
  <path d="M92,102 L122,113" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M188,101 L162,113" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>
  
  <!-- Eyes -->
  <ellipse cx="108" cy="121" rx="11" ry="13.5" fill="#111111"/>
  <circle cx="112" cy="115" r="3.8" fill="#FFFFFF"/>
  <ellipse cx="174" cy="120" rx="10" ry="13" fill="#111111"/>
  <circle cx="177" cy="114" r="3.5" fill="#FFFFFF"/>
  
  <!-- Frowning Mouth -->
  <path d="M136,144 C138,133 149,133 151,144" fill="none" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
</svg>
`;

async function generateIcon(size, outputPath) {
  const padding = Math.round(size * 0.14); // 14% padding
  const octopusSize = size - (padding * 2);
  
  // Create white background canvas with octopus centered
  const canvas = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <!-- Solid white background -->
      <rect width="${size}" height="${size}" fill="#FFFFFF"/>
      <!-- Centered octopus -->
      <g transform="translate(${padding}, ${padding}) scale(${octopusSize / 260})">
        ${level1SVG.trim().replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '')}
      </g>
    </svg>
  `;
  
  await sharp(Buffer.from(canvas))
    .png()
    .toFile(outputPath);
  
  const stats = fs.statSync(outputPath);
  console.log(`✅ Generated ${outputPath} (${Math.round(stats.size / 1024)}KB)`);
}

async function main() {
  console.log('🐙 Generating iOS/PWA icons from ACTUAL Level 1 grumpy red octopus...\n');
  
  await generateIcon(180, 'public/apple-touch-icon.png');
  await generateIcon(192, 'public/icon-192.png');
  await generateIcon(512, 'public/icon-512.png');
  
  console.log('\n✨ Done! All icons have solid white backgrounds with our exact grumpy red octopus.\n');
}

main().catch(console.error);
