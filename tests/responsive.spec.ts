import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('mobile home layout and menu are usable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Welcome to InvisShield/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Contact us' })).toBeVisible();

  const menuButton = page.getByRole('button', { name: 'Open menu' });
  await menuButton.dispatchEvent('pointerenter', { pointerType: 'touch' });
  await expect(page.getByRole('complementary', { name: 'Site menu' })).not.toBeVisible();
  await menuButton.dispatchEvent('click');
  await expect(page.getByRole('complementary', { name: 'Site menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Close menu' }).last().click();
  await expect(page.getByRole('complementary', { name: 'Site menu' })).not.toBeVisible();
});

test('mobile expertise copy is aligned and its image swap does not flash white', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('heading', { name: 'Our Expertise' }).scrollIntoViewIfNeeded();

  const firstCard = page.locator('.service-category-card').first();
  const image = firstCard.locator('.service-category-image img');
  const initialSource = await image.getAttribute('src');
  await expect.poll(() => image.getAttribute('src'), { timeout: 5000 }).not.toBe(initialSource);
  await expect.poll(() =>
    image.evaluate((element) => getComputedStyle(element).opacity)
  ).toBe('1');

  const copy = firstCard.locator('.service-category-copy');
  const textBox = await firstCard.locator('.service-category-text').boundingBox();
  expect(textBox?.width).toBeGreaterThan(90);
  await expect(copy.locator('.service-category-arrow')).toBeVisible();
  await expect(firstCard.locator('h3')).toBeVisible();
});

test('mobile video grid remains accessible', async ({ page }) => {
  await page.goto('/');
  const videoGrid = page.getByLabel('InvisShield installation video', { exact: true });
  await expect(videoGrid).toBeVisible();
  await expect(videoGrid.locator('video')).toHaveCount(3);
});

test('mobile solution description paragraphs use the full content width', async ({ page }) => {
  await page.goto('/solutions/balcony-grills');

  const description = page.locator('.solution-description');
  await expect(page.getByRole('heading', { name: 'A solution shaped around your space.' })).toBeVisible();
  const widths = await description.locator('> p').evaluateAll((paragraphs) =>
    paragraphs.map((paragraph) => paragraph.getBoundingClientRect().width)
  );
  const descriptionWidth = await description.evaluate((element) => element.getBoundingClientRect().width);

  expect(widths).toHaveLength(2);
  expect(widths.every((width) => width >= descriptionWidth * 0.9)).toBe(true);
});
