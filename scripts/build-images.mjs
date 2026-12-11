import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const hi = sharp('profile.jpeg');
const { width, height } = await hi.metadata();
console.log('Source image dimensions:', width, height);

// Build responsive WebP portraits
for (const w of [1100, 720, 420]) {
  await sharp('profile.jpeg')
    .resize({ width: w })
    .webp({ quality: 88 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on midnight navy backdrop
const portrait = await sharp('profile.jpeg')
  .resize({ height: 580, width: 470, fit: 'cover', position: 'top' })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 4,
    background: '#080B14',
  },
})
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g1" cx="76%" cy="46%" r="48%">
            <stop offset="0%" stop-color="#4D8DFF" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#4D8DFF" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="g2" cx="22%" cy="82%" r="42%">
            <stop offset="0%" stop-color="#36D9E8" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#36D9E8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#g1)"/>
        <rect width="1200" height="630" fill="url(#g2)"/>
      </svg>`),
    },
    { input: portrait, top: 25, left: 685 },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="195" font-family="Consolas, monospace" font-size="16" fill="#36D9E8" letter-spacing="3">AI/ML &amp; AI FULL-STACK DEVELOPER | HEALTHCARE AI</text>
        <text x="72" y="276" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="56" fill="#F5F7FC">MUHAMMED</text>
        <text x="72" y="344" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="56" fill="#4D8DFF">SHEREEF K.</text>
        <text x="72" y="420" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="20" fill="#A3AEC0">Python, RAG, Flask/FastAPI, Semantic Search &amp;</text>
        <text x="72" y="450" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="20" fill="#A3AEC0">Healthcare AI Systems · Dubai / UAE &amp; Global</text>
        <text x="72" y="545" font-family="Consolas, monospace" font-size="16" fill="#8C9BB5">shereef888k.github.io</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('Images and OG asset generated successfully!');
