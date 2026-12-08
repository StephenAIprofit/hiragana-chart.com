// Render thumbnail.html to thumbnail.png (1280x1280) for the Gumroad thumbnail.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 640 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'thumbnail.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(__dirname, 'thumbnail.png') });
  await browser.close();
  console.log('wrote thumbnail.png');
})();
