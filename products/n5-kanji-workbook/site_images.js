// Screenshots of chosen book pages for the website's /n5-kanji-workbook page.
// Writes PNGs to ./site-shots; site_images.py turns them into WebP/JPG.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const out = path.join(__dirname, 'site-shots');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.5 });
  await page.goto('file://' + path.join(__dirname, 'book.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const pages = await page.$$('section.page');
  const bigs = await page.$$eval('section.page', ps => ps.map(p => (p.querySelector('.big') || {}).textContent || ''));
  const want = { cover: 0, contents: 1, k1: bigs.indexOf('日'), k2: bigs.indexOf('食'), k3: bigs.indexOf('電'), k4: bigs.indexOf('車') };
  for (const [name, i] of Object.entries(want)) await pages[i].screenshot({ path: path.join(out, name + '.png') });
  console.log(JSON.stringify(want));
  await browser.close();
})();
