/**
 * Renders the static images in public/ from HTML, using the site's own fonts:
 *   public/og.png             1200×630 Open Graph card
 *   public/favicon-32.png     32×32 PNG fallback of favicon.svg
 *   public/apple-touch-icon.png  180×180
 *
 * Usage: npm run og
 * Needs a Chrome or Chromium install (uses playwright-core, no bundled browser).
 * Set CHROME_PATH to point at a specific binary.
 */
import { chromium } from 'playwright-core';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pub = (f) => path.join(root, 'public', f);
const font = (pkg, file) => path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file);

const executablePath =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const fontFace = async (family, file, style = 'normal') => {
  const data = (await readFile(file)).toString('base64');
  return `@font-face{font-family:'${family}';src:url(data:font/woff2;base64,${data}) format('woff2');font-style:${style};font-weight:100 900;}`;
};

const fonts = [
  await fontFace('Fraunces', font('fraunces', 'fraunces-latin-opsz-normal.woff2')),
  await fontFace('Fraunces', font('fraunces', 'fraunces-latin-opsz-italic.woff2'), 'italic'),
  await fontFace('Mono', font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')),
].join('\n');

const og = `<!doctype html><html><head><style>
${fonts}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#F4EFE6;color:#1E1B18;font-family:Fraunces;
  padding:64px 80px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.top{display:flex;justify-content:space-between;font-family:Mono;font-size:20px;letter-spacing:.16em;
  text-transform:uppercase;color:#57504a;padding-bottom:18px;border-bottom:1.5px solid #1E1B18}
.top b{color:#A3452B;font-weight:500}
h1{font-weight:400;font-size:150px;line-height:.9;letter-spacing:-.035em;margin-top:56px;
  font-variation-settings:'opsz' 144}
h1 em{font-weight:300;color:#A3452B}
p{margin-top:auto;font-size:34px;line-height:1.3;max-width:900px;font-variation-settings:'opsz' 36}
.rule{position:absolute;left:0;right:0;bottom:0;height:14px;background:#A3452B}
</style></head><body>
<div class="top"><span><b>§</b> The Night Shift</span><span>Portfolio</span></div>
<h1>Lina <em>Boussiala</em></h1>
<p>Simulations, data pipelines and backends — and Kafka after midnight.</p>
<div class="rule"></div>
</body></html>`;

const favicon = await readFile(pub('favicon.svg'), 'utf8');
const iconPage = (size) =>
  `<!doctype html><html><body style="margin:0;width:${size}px;height:${size}px">${favicon.replace(
    '<svg ',
    `<svg width="${size}" height="${size}" `,
  )}</body></html>`;

const browser = await chromium.launch({ executablePath });
try {
  const shoot = async (html, width, height, out) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    await writeFile(pub(out), await page.screenshot({ type: 'png' }));
    await page.close();
    console.log('wrote public/' + out);
  };
  await shoot(og, 1200, 630, 'og.png');
  await shoot(iconPage(32), 32, 32, 'favicon-32.png');
  await shoot(iconPage(180), 180, 180, 'apple-touch-icon.png');
} finally {
  await browser.close();
}
