// Generates public/og.png (1200×630), the link-preview image for LinkedIn/WhatsApp/X.
// Run: npm run og
import sharp from 'sharp';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b0b0c"/>
  <rect x="0" y="0" width="1200" height="6" fill="#2dd4bf"/>
  <g font-family="Inter, DejaVu Sans, Helvetica, Arial, sans-serif">
    <rect x="80" y="86" width="64" height="64" rx="14" fill="#2dd4bf"/>
    <text x="112" y="129" text-anchor="middle" font-size="26" font-weight="700" fill="#042f2e">AR</text>
    <text x="168" y="128" font-size="30" font-weight="600" fill="#f4f4f5">Akhil R S</text>
    <text x="80" y="296" font-size="54" font-weight="700" fill="#f4f4f5" letter-spacing="-1.5">I build AI agents and blockchain</text>
    <text x="80" y="364" font-size="54" font-weight="700" fill="#f4f4f5" letter-spacing="-1.5">systems that run in production.</text>
    <text x="80" y="460" font-size="28" fill="#b4b4bb">Technical Lead · Agentic AI · LLMs · Hedera / Web3</text>
    <text x="80" y="556" font-size="24" fill="#2dd4bf" font-family="DejaVu Sans Mono, monospace">akhil-rs.github.io</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og.png', import.meta.url).pathname);
console.log('wrote public/og.png');
