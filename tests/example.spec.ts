import { test, expect } from '@playwright/test';

test('loads the local InvisShield app', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/InvisShield/);
  await expect(page.getByRole('heading', { name: /Welcome to InvisShield/ })).toBeVisible();
});
