import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/our-works',
  '/about',
  '/blog',
  '/contact',
  '/solutions/balcony-grills',
  '/solutions/window-grills',
  '/solutions/staircase-grills',
  '/solutions/balcony-safety-nets',
  '/solutions/cricket-nets',
  '/solutions/cloth-hangers',
  '/hyderabad/invisible-grills-in-gachibowli',
  '/hyderabad/invisible-grills-in-manikonda',
  '/hyderabad/invisible-grills-in-miyapur',
  '/hyderabad/invisible-grills-in-nanakaramguda',
  '/hyderabad/invisible-grills-in-financial-district',
  '/hyderabad/invisible-grills-in-kokapet',
  '/hyderabad/invisible-grills-in-kondapur',
  '/hyderabad/invisible-grills-in-madhapur',
  '/hyderabad/invisible-grills-in-tellapur',
  '/hyderabad/invisible-grills-in-narsingi',
  '/hyderabad/invisible-grills-in-nallagandla',
];
const locationRoutes = routes.filter((route) => route.startsWith('/hyderabad/'));

for (const route of routes) {
  test(`loads ${route} without application errors`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', message => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });

    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator('body')).not.toBeEmpty();
    await expect(page.getByRole('link', { name: 'InvisShield Grilles home' })).toBeVisible();
    expect(consoleErrors).toEqual([]);
  });
}

test('all location page project images load successfully', async ({ page }) => {
  for (const route of locationRoutes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const brokenImages = await page.locator('.location-page img').evaluateAll(async (images) => {
      await Promise.all(
        images.map(async (image) => {
          const element = image as HTMLImageElement;
          element.loading = 'eager';
          try {
            await element.decode();
          } catch {
            return;
          }
        }),
      );
      return images
        .map((image) => image as HTMLImageElement)
        .filter((image) => image.naturalWidth === 0)
        .map((image) => image.currentSrc);
    });

    expect(brokenImages, `broken images on ${route}`).toEqual([]);
  }
});
