import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders primary home content', async ({ page }) => {
  await expect(page).toHaveTitle(/InvisShield/);
  await expect(page.getByRole('heading', { name: /Welcome to InvisShield/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: "Hyderabad's Premium Builders" })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Our Expertise' })).toBeVisible();
});

test('renders video cards and branding watermark', async ({ page }) => {
  const videoGrid = page.getByLabel('InvisShield installation video', { exact: true });
  await expect(videoGrid).toBeVisible();
  await expect(videoGrid.locator('video')).toHaveCount(3);
  await expect(videoGrid.locator('.home-video-brand-watermark')).toHaveCount(3);
  await expect(videoGrid.locator('.home-video-brand-copy')).toHaveCount(3);
});

test('video play and mute controls work', async ({ page }) => {
  const firstCard = page.locator('.home-video-card').first();
  const video = firstCard.locator('video');

  await video.evaluate(async (element: HTMLVideoElement) => {
    element.muted = true;
    await element.play().catch(() => undefined);
  });
  await firstCard.getByRole('button', { name: 'Pause video' }).click();
  await expect(firstCard.getByRole('button', { name: 'Play video' })).toBeVisible();

  await firstCard.getByRole('button', { name: 'Play video' }).click();
  await expect(firstCard.getByRole('button', { name: 'Pause video' })).toBeVisible();

  const soundButton = firstCard.getByRole('button', { name: 'Unmute video' });
  const mutedIcon = await soundButton.locator('svg path').nth(1).getAttribute('d');
  await soundButton.click();
  await expect(firstCard.getByRole('button', { name: 'Mute video' })).toBeVisible();
  const soundOnIcon = await firstCard.locator('.home-video-controls button').nth(1)
    .locator('svg path').nth(1).getAttribute('d');
  expect(soundOnIcon).not.toBe(mutedIcon);
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.muted)).toBe(false);
});

test('custom fullscreen control expands the selected card', async ({ page }) => {
  const firstCard = page.locator('.home-video-card').first();
  await firstCard.getByRole('button', { name: 'View video fullscreen' }).click();

  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.classList.contains('home-video-card') ?? false)).toBe(true);
  await expect(firstCard.locator('.home-video-brand-watermark')).toBeVisible();

  await page.evaluate(() => document.exitFullscreen());
});

test('quotation dialog opens and validates required fields', async ({ page }) => {
  await page.getByRole('button', { name: 'Get Your Free Quotation' }).click();

  const dialog = page.getByRole('dialog', { name: 'Get Your Free Quotation' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Continue to WhatsApp' }).click();
  await expect(dialog.getByText('Enter your name.')).toBeVisible();
  await expect(dialog.getByText('Enter an age between 1 and 120.')).toBeVisible();

  await dialog.getByRole('button', { name: 'Close site visit form' }).click();
  await expect(dialog).not.toBeVisible();
});

test('other location option reveals and validates a custom location field', async ({ page }) => {
  await page.getByRole('button', { name: 'Get Your Free Quotation' }).click();
  const dialog = page.getByRole('dialog', { name: 'Get Your Free Quotation' });

  await dialog.locator('select[name="location"]').selectOption('Others');
  const otherLocation = dialog.locator('input[name="otherLocation"]');
  await expect(otherLocation).toBeVisible();
  await dialog.getByRole('button', { name: 'Continue to WhatsApp' }).click();
  await expect(dialog.getByText('Enter your location.')).toBeVisible();

  await otherLocation.fill('New custom area');
  await expect(otherLocation).toHaveValue('New custom area');
});
