import { test, expect } from '@playwright/test';

test.describe('secondary pages', () => {
  test('about value cards flip', async ({ page }) => {
    await page.goto('/about');
    const card = page.locator('.value-card').first();
    await expect(card).toBeVisible();
    await card.click();
    await expect(card).toHaveAttribute('aria-pressed', 'true');
  });

  test('contact page opens a preselected category quotation', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Ask about Balcony Invisible Grills' }).click();

    const dialog = page.getByRole('dialog', { name: 'Get Your Free Quotation' });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('textarea[name="requirement"]')).toHaveValue('Balcony Invisible Grills');
  });

  test('blog refresh control responds', async ({ page }) => {
    await page.goto('/blog');
    const refresh = page.getByRole('button', { name: /Refresh Blogger|Checking updates/ });
    await expect(refresh).toBeVisible();
    await refresh.click();
    await expect.poll(async () =>
      (await page.locator('.blog-loading').isVisible()) ||
      (await page.locator('.blog-empty-state').isVisible()) ||
      (await page.getByRole('heading', { name: 'Latest from our blog' }).isVisible())
    ).toBe(true);
  });
});

test.describe('our works', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/our-works');
  });

  test('filters projects and restores all projects', async ({ page }) => {
    await expect(page.locator('.work-card')).not.toHaveCount(0);
    await page.getByRole('group', { name: 'Filter projects by service' })
      .getByRole('button', { name: /Balcony/i }).click();
    await expect(page.locator('.works-results-line')).toContainText('photos');

    await page.getByRole('button', { name: /All projects/ }).click();
    await expect(page.locator('.work-card')).not.toHaveCount(0);
  });

  test('location filter changes gallery results', async ({ page }) => {
    const locationFilter = page.locator('.location-filter select');
    await locationFilter.selectOption({ label: 'Gochibowli' });
    await expect(page.locator('.works-results-line')).toContainText('7 photos');
    await expect(page.locator('.work-card')).toHaveCount(7);
  });

  test('photo lightbox opens and closes', async ({ page }) => {
    await page.locator('.work-card-open').first().click();
    await expect(page.getByRole('dialog', { name: 'Project photo preview' })).toBeVisible();
    await page.getByRole('button', { name: 'Close photo preview' }).click();
    await expect(page.getByRole('dialog', { name: 'Project photo preview' })).not.toBeVisible();
  });

  test('photo download starts', async ({ page }) => {
    const downloadButton = page.locator('.work-card-download').first();
    await expect(downloadButton).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await downloadButton.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/invisshield\.png$/);
  });
});

test.describe('solution and location dialogs', () => {
  test('solution measurement dialog opens', async ({ page }) => {
    await page.goto('/solutions/balcony-grills');
    await page.getByRole('button', { name: 'Get Your Free Quotation' }).click();
    await expect(page.getByRole('dialog', { name: 'Get Your Free Quotation' })).toBeVisible();
  });

  test('location quotation dialog opens with selected location', async ({ page }) => {
    await page.goto('/hyderabad/invisible-grills-in-gachibowli');
    await page.getByRole('button', { name: 'Get Your Free Quotation' }).click();
    const dialog = page.getByRole('dialog', { name: 'Get Your Free Quotation' });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('select[name="location"]')).toHaveValue('Gachibowli');
  });
});

test.describe('shared shell', () => {
  test('header, footer, and contact links are present', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'InvisShield Grilles home' })).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('footer').getByRole('link', { name: 'Our works' })).toBeVisible();
    await expect(page.locator('footer').getByRole('link', { name: 'About us' })).toBeVisible();
  });
});
