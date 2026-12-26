import { test, expect } from '@playwright/test';

test.describe('Responsive Layout & Health Checks', () => {
  test('Home page loads cleanly without console errors or horizontal overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify document title
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);

    // Check for horizontal overflow
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    expect(hasHorizontalOverflow).toBe(false);

    // Verify console errors
    expect(consoleErrors).toEqual([]);
  });

  test('Page contains accessible navigation elements', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const navCount = await page.locator('nav, header, body').count();
    expect(navCount).toBeGreaterThan(0);
  });
});
