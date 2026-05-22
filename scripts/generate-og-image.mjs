// scripts/generate-og-image.mjs
// Generates public/og-image.png (1200x630) for social sharing
import sharp from "sharp";

const W = 1200;
const H = 630;

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0d1117"/>
      <stop offset="100%" style="stop-color:#161b22"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#58a6ff"/>
      <stop offset="100%" style="stop-color:#3fb950"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <!-- Accent bar -->
  <rect x="60" y="260" width="200" height="4" rx="2" fill="url(#accent)"/>

  <!-- Title -->
  <text x="60" y="180" font-family="Inter, system-ui, sans-serif" font-size="72" font-weight="700" fill="#e6edf3">
    DevToolkit
  </text>

  <!-- Subtitle -->
  <text x="60" y="230" font-family="Inter, system-ui, sans-serif" font-size="28" fill="#8b949e">
    Free Online Developer Tools
  </text>

  <!-- Feature pills -->
  <rect x="60" y="310" width="180" height="40" rx="20" fill="#1a7f37" opacity="0.2"/>
  <text x="150" y="336" font-family="Inter, system-ui, sans-serif" font-size="18" fill="#3fb950" text-anchor="middle">
    JSON Formatter
  </text>

  <rect x="255" y="310" width="170" height="40" rx="20" fill="#58a6ff" opacity="0.2"/>
  <text x="340" y="336" font-family="Inter, system-ui, sans-serif" font-size="18" fill="#58a6ff" text-anchor="middle">
    Base64 Encoder
  </text>

  <rect x="440" y="310" width="160" height="40" rx="20" fill="#d29922" opacity="0.2"/>
  <text x="520" y="336" font-family="Inter, system-ui, sans-serif" font-size="18" fill="#d29922" text-anchor="middle">
    JWT Decoder
  </text>

  <rect x="615" y="310" width="170" height="40" rx="20" fill="#8b949e" opacity="0.2"/>
  <text x="700" y="336" font-family="Inter, system-ui, sans-serif" font-size="18" fill="#8b949e" text-anchor="middle">
    Regex Tester
  </text>

  <!-- Tagline -->
  <text x="60" y="410" font-family="Inter, system-ui, sans-serif" font-size="22" fill="#656d76">
    15+ tools • No sign-up • All browser-based • Zero data collection
  </text>

  <!-- URL -->
  <text x="60" y="560" font-family="JetBrains Mono, monospace" font-size="24" fill="#58a6ff">
    devtoolkit.pro
  </text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("OG image generated: public/og-image.png (1200x630)");
