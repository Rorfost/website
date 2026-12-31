import { expect, test } from '@playwright/test';

const pages = ['/', '/brand', '/404.html'];
const widths = [320, 375, 768, 1024, 1440, 1920];

test('homepage shows both products with their links', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Rorfost: Software that gets to the point');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Software that gets to the point',
  );

  const products = page.getByRole('article');
  await expect(products).toHaveCount(2);
  await expect(
    products.getByRole('link', { name: 'Open VeryPlace' }),
  ).toHaveAttribute('href', 'https://veryplace.vercel.app');
  await expect(
    products.getByRole('link', { name: 'Source code of School Platform' }),
  ).toHaveAttribute('href', 'https://github.com/Rorfost/school-platform');
});

test('product images are static, optimized files', async ({ page }) => {
  await page.goto('/');
  const images = page.getByRole('article').getByRole('img');
  await expect(images).toHaveCount(2);

  for (const image of await images.all()) {
    const source = await image.getAttribute('src');
    expect(source).toMatch(/^\/_astro\/.+\.webp$/);
    const response = await page.request.get(source!);
    expect(response.headers()['content-type']).toBe('image/webp');
  }
});

test('link previews and search engines get absolute URLs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https:\/\/.+\/$/,
  );
  const preview = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content');
  expect(preview).toMatch(/^https:\/\//);
  const response = await page.request.get(new URL(preview!).pathname);
  expect(response.headers()['content-type']).toBe('image/png');
});

test('phone menu works with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Main' });
  await expect(menu).toBeHidden();

  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();

  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await menu.getByRole('link', { name: 'How we work' }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#how-we-work$/);
});

test('every logo download on the brand page exists', async ({ page }) => {
  await page.goto('/brand');
  const links = await page
    .locator('a[download]')
    .evaluateAll((all) => all.map((link) => link.getAttribute('href')!));
  expect(links).toHaveLength(16);

  const responses = await Promise.all(
    links.map((link) => page.request.get(link)),
  );
  for (const response of responses) {
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});

test('unknown addresses get the 404 page', async ({ page }) => {
  const response = await page.goto('/not-a-page');
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { name: 'There is no page here' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Go to the home page' }),
  ).toHaveAttribute('href', '/');
});

for (const path of pages) {
  test(`${path} fits every width without sideways scrolling`, async ({
    page,
  }) => {
    await page.goto(path);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}
