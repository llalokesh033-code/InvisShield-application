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

test('expertise arrow animates on hover', async ({ page }) => {
  const firstCard = page.locator('.service-category-card').first();
  await firstCard.hover();

  await expect.poll(() =>
    firstCard.locator('.service-category-arrow')
      .evaluate((arrow) => getComputedStyle(arrow).animationName)
  ).toContain('service-category-arrow-signal');
  await expect.poll(() =>
    firstCard.locator('.service-category-arrow')
      .evaluate((arrow) => getComputedStyle(arrow).animationIterationCount)
  ).toBe('infinite');
});

test('renders video cards and branding watermark', async ({ page }) => {
  const videoGrid = page.getByLabel('InvisShield installation video', { exact: true });
  await expect(videoGrid).toBeVisible();
  await expect(videoGrid.locator('video')).toHaveCount(3);
  await expect(videoGrid.locator('.home-video-brand-watermark')).toHaveCount(3);
  await expect(videoGrid.locator('.home-video-brand-copy')).toHaveCount(3);
});

test('video play and mute controls work', async ({ page }) => {
  const videoRequests: string[] = [];
  page.on('request', (request) => {
    if (/\.mp4(?:$|\?)/i.test(request.url())) videoRequests.push(request.url());
  });
  await page.reload();
  expect(videoRequests).toEqual([]);

  const firstCard = page.locator('.home-video-card').first();
  const video = firstCard.locator('video');
  await expect(video).toHaveAttribute('preload', 'none');
  await expect(firstCard.getByRole('button', { name: 'Play video' })).toBeVisible();

  await video.evaluate((element: HTMLVideoElement) => {
    let paused = true;
    Object.defineProperty(element, 'paused', { configurable: true, get: () => paused });
    element.play = () => {
      paused = false;
      return Promise.resolve();
    };
    element.pause = () => {
      paused = true;
    };
  });

  await firstCard.getByRole('button', { name: 'Play video' }).click();
  await expect(firstCard.getByRole('button', { name: 'Pause video' })).toBeVisible();
  await firstCard.getByRole('button', { name: 'Pause video' }).click();
  await expect(firstCard.getByRole('button', { name: 'Play video' })).toBeVisible();

  await firstCard.getByRole('button', { name: 'Play video' }).click();
  await expect(firstCard.getByRole('button', { name: 'Pause video' })).toBeVisible();

  const soundButton = firstCard.getByRole('button', { name: 'Unmute video' });
  const mutedIcon = await soundButton.locator('svg path').nth(1).getAttribute('d');
  await soundButton.click();
  await expect(firstCard.getByRole('button', { name: 'Mute video' })).toBeVisible();
  await expect.poll(() =>
    firstCard.locator('.home-video-controls button').nth(1)
      .locator('svg path').nth(1).getAttribute('d')
  ).not.toBe(mutedIcon);
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.muted)).toBe(false);

  const secondCard = page.locator('.home-video-card').nth(1);
  await secondCard.getByRole('button', { name: 'Unmute video' }).click();
  await expect(firstCard.getByRole('button', { name: 'Unmute video' })).toBeVisible();
  await expect(secondCard.getByRole('button', { name: 'Mute video' })).toBeVisible();
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.muted)).toBe(true);
  await expect.poll(() =>
    secondCard.locator('video').evaluate((element: HTMLVideoElement) => element.muted)
  ).toBe(false);
});

test('videos autoplay muted only after scrolling into view', async ({ page }) => {
  const videoGrid = page.getByLabel('InvisShield installation video', { exact: true });
  await videoGrid.locator('video').evaluateAll((videos) => {
    for (const element of videos) {
      const video = element as HTMLVideoElement;
      let paused = true;
      Object.defineProperty(video, 'paused', { configurable: true, get: () => paused });
      video.play = () => {
        paused = false;
        return Promise.resolve();
      };
      video.pause = () => {
        paused = true;
      };
    }
  });

  await videoGrid.scrollIntoViewIfNeeded();
  await expect(videoGrid.locator('.home-video-card').getByRole('button', { name: 'Pause video' }))
    .toHaveCount(3);
  await expect.poll(() =>
    videoGrid.locator('video').evaluateAll((videos) =>
      videos.every((video) => (video as HTMLVideoElement).muted)
    )
  ).toBe(true);
});

test('custom fullscreen control expands the selected card', async ({ page }) => {
  const firstCard = page.locator('.home-video-card').first();
  await firstCard.getByRole('button', { name: 'View video fullscreen' }).click();

  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.classList.contains('home-video-card') ?? false)).toBe(true);
  await expect(firstCard.locator('.home-video-brand-watermark')).toBeVisible();

  await page.evaluate(() => document.exitFullscreen());
});

test('quotation dialog validates required fields without collecting age', async ({ page }) => {
  await page.getByRole('button', { name: 'Get Your Free Quotation' }).click();

  const dialog = page.getByRole('dialog', { name: 'Get Your Free Quotation' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('input[name="age"]')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Continue to WhatsApp' }).click();
  await expect(dialog.getByText('Enter your name.')).toBeVisible();
  await expect(dialog.getByText('Choose a location.')).toBeVisible();
  await expect(dialog.getByText('Describe your requirement.')).toBeVisible();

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
