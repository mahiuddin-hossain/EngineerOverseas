import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('http://localhost:3000/destinations', { waitUntil: 'domcontentloaded' });

  const allRules = await page.evaluate(() => {
    const list = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.selectorText) {
            list.push({ href: sheet.href, selector: rule.selectorText, cssText: rule.cssText });
          } else if (rule.cssRules) {
            for (const sub of rule.cssRules) {
              if (sub.selectorText) {
                list.push({ href: sheet.href, media: rule.conditionText || rule.media.mediaText, selector: sub.selectorText, cssText: sub.cssText });
              }
            }
          }
        }
      } catch (e) {}
    }
    return list;
  });

  const footerRules = allRules.filter(r => r.selector && r.selector.includes('footer'));
  console.log('Footer rules:', JSON.stringify(footerRules, null, 2));

  await browser.close();
})();
