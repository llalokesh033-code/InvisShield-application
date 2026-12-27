import { test, expect } from '@playwright/test';

test('main drawer navigation reaches primary pages', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('complementary', { name: 'Site menu' });
  await expect(menu).toBeVisible();

  await menu.getByRole('link', { name: 'Our Works' }).click();
  await expect(page).toHaveURL(/\/our-works$/);

  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('complementary', { name: 'Site menu' })
    .getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about$/);

  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('complementary', { name: 'Site menu' })
    .getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('location drawer opens and navigates to a location', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();

  const menu = page.getByRole('complementary', { name: 'Site menu' });
  await menu.getByRole('button', { name: 'Hyderabad' }).click();
  await expect(menu.getByRole('heading', { name: 'Hyderabad' })).toBeVisible();
  await menu.getByRole('link', { name: 'Invisible Grills in Gachibowli' }).click();
  await expect(page).toHaveURL(/\/hyderabad\/invisible-grills-in-gachibowli$/);
});
