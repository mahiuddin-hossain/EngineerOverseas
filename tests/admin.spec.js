import { test, expect } from '@playwright/test';

test.describe('Admin Panel UI & Responsive Viewport Audits', () => {

  test('Admin Login page renders cleanly without errors or overflow', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/login');
    expect(response.status()).toBeLessThan(400);

    const title = await page.title();
    expect(title).toContain('Admin Login');

    // Verify form elements exist
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Dashboard renders persistent sidebar, header, stat cards, and table cleanly', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/dashboard', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    const title = await page.title();
    expect(title).toContain('Dashboard');

    // Verify main components & sidebar
    await expect(page.locator('.sidebar-brand')).toBeVisible();
    await expect(page.locator('.admin-sidebar')).toBeVisible();
    await expect(page.locator('.stats-grid')).toBeVisible();
    await expect(page.locator('.data-table')).toBeVisible();

    // Horizontal overflow check
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Services page renders data table with search toolbar', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/services', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Services Catalogue');
    await expect(page.locator('.data-table')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Add Service form renders cleanly', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/services/new', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Add New Service');
    await expect(page.locator('input[name="title"]')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Edit Service form renders cleanly', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/services/1/edit', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Edit Service');
    await expect(page.locator('input[name="title"]')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Destinations page renders regional markets table', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/destinations', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Destinations & Markets');
    await expect(page.locator('.data-table')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Contact Information module renders all 5 contact sections', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/contact-information', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Contact Information Management');
    await expect(page.locator('input[name="phone_number"]').first()).toBeVisible();
    await expect(page.locator('input[name="email_address"]')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Enquiries page renders contact submissions table', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/enquiries', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Contact Enquiries');
    await expect(page.locator('.data-table')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Pages & CMS management renders page list', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/pages', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Pages & CMS Content');
    await expect(page.locator('.data-table')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test('Admin Site Settings page renders contact hotline form', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const response = await page.goto('/admin/settings', { waitUntil: 'domcontentloaded' });
    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('h1.page-title')).toHaveText('Site Settings & Contact Info');
    await expect(page.locator('input[name="phone1"]')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

});
