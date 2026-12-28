import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('mobile home layout and menu are usable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Welcome to InvisShield/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Contact us' })).toBeVisible();

  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('complementary', { name: 'Site menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Close menu' }).last().click();
  await expect(page.getByRole('complementary', { name: 'Site menu' })).not.toBeVisible();
});

test('mobile video grid remains accessible', async ({ page }) => {
  await page.goto('/');
  const videoGrid = page.getByLabel('InvisShield installation video', { exact: true });
  await expect(videoGrid).toBeVisible();
  await expect(videoGrid.locator('video')).toHaveCount(3);
});
