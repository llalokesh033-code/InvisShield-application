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
    await page.getByRole('group', { name: 'Filter works by category' })
      .getByRole('button', { name: /Balcony/i }).click();
    await expect(page.locator('.works-results-line')).toContainText('photos');

    await page.getByRole('button', { name: /All projects/ }).click();
    await expect(page.locator('.work-card')).not.toHaveCount(0);
  });

  test('shows playable installation videos in the Videos category', async ({ page }) => {
    const locationFilter = page.locator('.location-filter select');
    await locationFilter.selectOption({ label: 'Gochibowli' });
    await page.getByRole('group', { name: 'Filter works by category' })
      .getByRole('button', { name: /Videos/ }).click();

    await expect(locationFilter).toBeDisabled();
    await expect(locationFilter).toHaveValue('All locations');
    await expect(page.locator('.works-results-line')).toContainText('3 videos');

    const videos = page.locator('.work-video-card');
    await expect(videos).toHaveCount(3);
    await expect(videos.first().locator('video')).toHaveAttribute('src', '/videos/README1.MP4');
    await expect(videos.first().locator('video')).toHaveAttribute('preload', 'none');
    await expect(videos.first().locator('video')).toHaveAttribute('controls', '');
    await expect(videos.first().locator('.work-video-watermark')).toBeVisible();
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
  test('location gallery reveals on scroll at desktop and mobile sizes', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/hyderabad/invisible-grills-in-gachibowli');
      const firstGalleryImage = page.locator('.location-gallery figure').first();

      await firstGalleryImage.scrollIntoViewIfNeeded();
      await expect(firstGalleryImage).toHaveClass(/location-motion-visible/);
      await expect(firstGalleryImage).toHaveCSS('transition-property', 'opacity, filter, transform');
    }
  });

  test('solution section 04 animates specification accents on scroll', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/solutions/balcony-grills');
      const section = page.locator('.solution-specifications');
      const card = section.locator('.solution-specification-grid article').first();
      const accent = card.locator('span');

      await section.scrollIntoViewIfNeeded();
      await expect(card).toHaveClass(/is-motion-visible/);
      await expect(card).toHaveCSS('transition-timing-function', 'cubic-bezier(0.34, 1.56, 0.64, 1)');
      await expect(accent).toHaveCSS('transition-property', 'transform');
      await expect(accent).toHaveCSS('transition-timing-function', 'cubic-bezier(0.34, 1.56, 0.64, 1)');
      await expect.poll(() =>
        accent.evaluate((element) => getComputedStyle(element).transform),
      ).not.toBe('none');
    }
  });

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

    const footer = page.locator('.site-footer');
    for (const viewport of [
      { width: 1280, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await footer.scrollIntoViewIfNeeded();
      await expect(footer).toHaveClass(/footer-motion-ready/);
      await expect(footer.locator('.footer-cta')).toHaveClass(/footer-motion-visible/);
    }

    const backToTop = page.locator('.footer-mobile-back-to-top');
    const arrow = backToTop.locator('.footer-back-to-top-arrow');
    await page.setViewportSize({ width: 334, height: 844 });
    await expect(backToTop).toHaveAccessibleName('Back to top');
    await expect(arrow).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(arrow).toHaveCSS('border-radius', '50%');
    await expect(arrow).toHaveCSS('width', '22px');
    await expect(arrow).toHaveCSS('height', '22px');

    for (const width of [334, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(backToTop).toBeVisible();
      const verticalCenters = await page.locator('.footer-socials a').evaluateAll((links) =>
        links.map((link) => {
          const rect = link.getBoundingClientRect();
          return rect.top + rect.height / 2;
        }),
      );
      expect(Math.max(...verticalCenters) - Math.min(...verticalCenters)).toBeLessThan(1);

      const arrowRight = await arrow.evaluate((element) => element.getBoundingClientRect().right);
      const footerContentRight = await page.locator('.site-footer').evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return rect.right - Number.parseFloat(getComputedStyle(element).paddingRight);
      });
      expect(arrowRight).toBeLessThanOrEqual(footerContentRight);
    }
  });
});
