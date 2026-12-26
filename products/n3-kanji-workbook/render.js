// Render book.html to an A4 PDF and PNG previews of each page.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = __dirname;
  // PAPER=letter node render.js renders the US Letter edition.
  const letter = (process.env.PAPER || 'a4').toLowerCase() === 'letter';
  const suffix = letter ? '-US-Letter' : '';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: letter ? { width: 816, height: 1056 } : { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(dir, letter ? 'book-letter.html' : 'book.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
  console.log('fonts loaded:', [...new Set(fonts)].join(', '));
  await page.pdf({ path: path.join(dir, 'N3-Kanji-Practice-Workbook' + suffix + '.pdf'), format: letter ? 'Letter' : 'A4', printBackground: true, preferCSSPageSize: true });
  const pages = await page.$$('section.page');
  for (const i of [0, 1, 2, 30, pages.length - 1]) await pages[i].screenshot({ path: path.join(dir, `preview${suffix}-${i + 1}.png`) });
  const overflow = await page.$$eval('section.page', ps => ps.map(p => p.scrollHeight > p.clientHeight + 1));
  console.log('pages:', pages.length, '| pages overflowing:', overflow.map((o, i) => o ? i + 1 : 0).filter(Boolean).join(',') || 'none');
  const gaps = await page.$$eval('section.kp', ps => ps.filter(p => p.querySelector('.grid')).map(p => {
    const f = p.querySelector('footer').getBoundingClientRect().top, last = [...p.querySelectorAll('.grid')].pop().getBoundingClientRect().bottom;
    return [p.querySelector('.big').textContent, Math.round((f - last) / 3.78 * 10) / 10]; }));
  const tight = gaps.filter(g => g[1] < 3);
  console.log('kanji pages:', gaps.length, '| smallest gap above footer (mm):', Math.min(...gaps.map(g => g[1])), '| pages under 3mm:', tight.map(g => g.join(' ')).join(', ') || 'none');
  const endOk = await page.$eval('section.end', p => p.scrollHeight <= p.clientHeight + 1);
  console.log('end page fits:', endOk);
  await browser.close();
})();
