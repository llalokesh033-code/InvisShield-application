import { test, expect } from '@playwright/test';

test('menu icon is black and the brand mark animates', async ({ page }) => {
  await page.goto('/');

  const menuButton = page.getByRole('button', { name: 'Open menu' });
  const menuLines = menuButton.locator('.menu-line');
  const menuLine = menuButton.locator('.menu-line-top');
  await expect(menuLines).toHaveCount(3);
  await expect(menuButton.locator('.menu-shield')).toHaveCount(1);
  await expect.poll(() =>
    menuLine.evaluate((line) => getComputedStyle(line).stroke)
  ).toBe('rgb(17, 17, 17)');
  const menuShapes = await menuLines.evaluateAll((lines) =>
    lines.map((line) => line.getAttribute('d'))
  );
  expect(new Set(menuShapes).size).toBe(3);
  await expect.poll(() =>
    page.locator('.brand-mark').evaluate((mark) => getComputedStyle(mark).animationName)
  ).toContain('brand-mark-float');

  await menuButton.click();
  await expect(page.locator('.menu-button')).toHaveClass(/is-open/);
});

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
