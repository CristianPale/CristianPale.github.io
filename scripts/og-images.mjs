// Generates the 1200x630 social previews in public/og/.
// Project previews come from each project's cover; the home preview is a capture of the live hero.
// Usage: npm run build && npx astro preview, then `node scripts/og-images.mjs` (needs Playwright for the home image).
import sharp from 'sharp';

const covers = {
  duskhearth: 'src/assets/projects/duskhearth/site.png',
  ringlife: 'src/assets/projects/ringlife/cover.png',
  'dopolavoro-ataccotral': 'src/assets/projects/dopolavoro/home.png',
  coachboard: null,
};

for (const [slug, file] of Object.entries(covers)) {
  if (!file) continue;
  await sharp(file).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 82 }).toFile(`public/og/${slug}.jpg`);
  console.log('og', slug);
}

try {
  const playwright = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
  const chromium = playwright.chromium ?? playwright.default.chromium;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await page.goto(process.env.OG_BASE ?? 'http://localhost:4321/', { waitUntil: 'networkidle' });
  // Keep only the entrance (name and booth rack), vertically centred in the 1200x630 frame.
  await page.addStyleTag({ content: 'header,footer,main>*:not(:first-child){display:none!important} main>:first-child{min-height:630px;padding-block:56px!important}' });
  await page.screenshot({ path: 'public/og/home.jpg' });
  await browser.close();
  console.log('og home');
} catch (error) {
  console.warn('Home preview skipped (Playwright or preview server missing):', error.message);
}
