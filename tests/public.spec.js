import { test, expect } from '@playwright/test';

test.describe('Public Pages (Figma Design Exact Audit)', () => {

  test('Public Services page (/services) renders Figma components cleanly without overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/services', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title & headings
    await expect(page.locator('h1.figma-page-title')).toHaveText('আমাদের সেবা');
    await expect(page.locator('.figma-service-directory')).toBeVisible();

    // Verify Get Ready & CTA Banner
    await expect(page.locator('.figma-get-ready-section')).toBeVisible();
    await expect(page.locator('.figma-contact-banner')).toBeVisible();

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Public Contact page (/contact) renders contact form & handles submission cleanly', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title & phone numbers
    await expect(page.locator('h1.figma-page-title')).toHaveText('যোগাযোগ করুন');
    await expect(page.locator('.figma-contact-info-section')).toBeVisible();
    await expect(page.locator('.figma-contact-form-card')).toBeVisible();

    // Submit contact form
    await page.fill('#full_name', 'আরিফুল ইসলাম');
    await page.fill('#phone', '01812-345678');
    await page.fill('#email', 'ariful@example.com');
    await page.selectOption('#subject', 'কর্মপ্রার্থী');
    await page.fill('#message', 'আমি সৌদি আরবে ইলেকট্রিশিয়ান পদের কাজের বিস্তারিত জানতে চাই।');
    await page.click('button[type="submit"]');

    // Wait for the submission response to fully load (stylesheets + images)
    // before measuring layout, so transient pre-style states are not measured
    await page.waitForLoadState('load');
    await page.waitForTimeout(150);

    // Verify success banner
    await expect(page.locator('.figma-alert-success')).toBeVisible();

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Public Preparation Guide page (/guide) renders 8-step cards & FAQ cleanly without overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/guide', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title, 8 steps & FAQs
    await expect(page.locator('h1.figma-page-title')).toHaveText('বিদেশে কাজের প্রস্তুতির গাইড');
    await expect(page.locator('.figma-steps-section')).toBeVisible();
    await expect(page.locator('.figma-step-card')).toHaveCount(8);
    await expect(page.locator('.figma-faq-card')).toHaveCount(3);

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Public Visa Success page (/visa-success) renders case study cards & flag badges cleanly without overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/visa-success', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title, visa case cards & flag badges
    await expect(page.locator('h1.figma-page-title')).toHaveText('আমাদের ভিসা সাফল্য');
    await expect(page.locator('.figma-visa-cases-section')).toBeVisible();
    await expect(page.locator('.figma-visa-card')).toHaveCount(3);
    await expect(page.locator('.figma-flag-badge')).toHaveCount(3);

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Public Work Areas page (/work-areas) renders workforce sector cards cleanly without overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/work-areas', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title & 6 sector cards
    await expect(page.locator('h1.figma-page-title')).toHaveText('বিদেশে কাজের ক্ষেত্র');
    await expect(page.locator('.figma-sectors-section')).toBeVisible();
    await expect(page.locator('.figma-sector-card')).toHaveCount(6);

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Public Destinations page (/destinations) renders 9 regional destination cards cleanly without overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/destinations', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title & 9 destination cards
    await expect(page.locator('h1.figma-page-title')).toHaveText('গন্তব্য দেশ ও কর্মবাজার');
    await expect(page.locator('.figma-destinations-section')).toBeVisible();
    await expect(page.locator('.figma-destination-card')).toHaveCount(9);

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Public About Us page (/about) renders company profile & team directory cleanly without overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/about', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    // Verify title & team member cards (5 total: 2 admin + 3 employees)
    await expect(page.locator('h1.figma-page-title')).toHaveText('আমাদের সম্পর্কে');
    await expect(page.locator('.figma-approach-section')).toBeVisible();
    await expect(page.locator('.figma-team-card')).toHaveCount(5);

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return window.scrollX > 0 || (document.documentElement.scrollWidth - document.documentElement.clientWidth) > 20;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

});
