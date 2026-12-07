import { test, expect } from '@playwright/test';

test('the hero character follows the mouse and returns to its idle pose', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Mouse tracking is a desktop interaction.');
  const requests = [];
  page.on('request', (request) => { if (request.url().includes('turn-sprite')) requests.push(request.url()); });
  await page.goto('/');
  const character = page.locator('.hero-character');
  await expect(character.locator('img')).toBeVisible();
  expect(requests).toHaveLength(0);
  await page.mouse.move(1430, 400);
  await expect(character).toHaveAttribute('data-frame', '73');
  await page.mouse.move(10, 400);
  await expect(character).toHaveAttribute('data-frame', '0');
  await expect(character.locator('canvas')).toHaveCSS('opacity', '1');
  await page.evaluate(() => document.documentElement.dispatchEvent(new PointerEvent('pointerleave')));
  await expect(character).toHaveAttribute('data-frame', '32');
  await expect(character.locator('canvas')).toHaveCSS('opacity', '0');
  expect(requests).toHaveLength(1);
});

test('touching the character turns it and letting go brings it back', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Touch is tested on the phone.');
  await page.goto('/');
  const character = page.locator('.hero-character');
  await character.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(2500);
  const box = await character.boundingBox();
  const session = await page.context().newCDPSession(page);
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width * 0.9, y: box.y + 90 }] });
  await expect.poll(async () => Number(await character.getAttribute('data-frame'))).toBeGreaterThan(40);
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(character).toHaveAttribute('data-frame', '32');
});

test('reduced motion keeps the character still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.mouse.move(10, 300);
  await page.waitForTimeout(500);
  await expect(page.locator('.hero-character')).not.toHaveAttribute('data-frame', /.+/);
});

test('contact shows the real photo without covering the text', async ({ page }) => {
  await page.goto('/');
  for (const width of [page.viewportSize().width, 721, 620]) {
    await page.setViewportSize({ width, height: 900 });
    const photo = page.locator('.contact-photo');
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveCSS('opacity', '1');
    await expect(photo.locator('figcaption')).toHaveText('Esta soy yo :)');
    await expect.poll(() => photo.locator('img').evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
    const overlaps = await page.evaluate(() => {
      const parts = [...document.querySelectorAll('.contact-photo img, .contact-photo figcaption')].map((element) => element.getBoundingClientRect());
      return [...document.querySelectorAll('.contact-heading h2, .contact-lead, .contact-availability, .channel')].filter((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const text = range.getBoundingClientRect();
        return parts.some((part) => text.left < part.right && text.right > part.left && text.top < part.bottom && text.bottom > part.top);
      }).map((element) => element.className || element.tagName);
    });
    expect(overlaps, `at ${width}px`).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
});
