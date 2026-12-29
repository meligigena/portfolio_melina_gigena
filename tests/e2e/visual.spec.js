import { test, expect } from '@playwright/test';
import { place, settled } from './projects3d.js';

async function scrollTo(page, selector) {
  await page.locator(selector).evaluate((element) => {
    window.scrollTo({ top: element.getBoundingClientRect().top + scrollY - document.querySelector('header').offsetHeight - 20, behavior: 'instant' });
  });
}

async function snapshot(page, name, project) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.screenshot({ path: 'output/playwright/updated-' + project + '-' + name + '.png' });
  expect(overflow, 'Horizontal overflow in ' + name).toBeLessThanOrEqual(1);
}

test('responsive sections remain legible and produce review screenshots', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.locator('.portrait-frame').evaluate((element) => {
    const matrix = new DOMMatrix(getComputedStyle(element).transform);
    return Math.hypot(matrix.m11, matrix.m12);
  })).toBeGreaterThan(0.9999);
  await expect(page.locator('.intro-role button')).toHaveCount(0);
  await snapshot(page, 'inicio', testInfo.project.name);

  await scrollTo(page, '#sobre-mi');
  await expect(page.locator('.profile-description')).toHaveCSS('opacity', '1');
  await snapshot(page, 'perfil', testInfo.project.name);
  await scrollTo(page, '#proyectos');
  await expect(page.locator('.project-filters')).toHaveCSS('opacity', '1');
  await snapshot(page, 'proyectos', testInfo.project.name);
  await page.getByRole('button', { name: 'Análisis de datos', exact: true }).click();
  await expect(page.locator('[data-project="tickets-ti"]')).toBeVisible();
  await snapshot(page, 'datos', testInfo.project.name);
  await page.getByRole('button', { name: 'Todos', exact: true }).click();
  await scrollTo(page, '#certificados');
  await expect(page.locator('.certificate-card').last()).toHaveCSS('opacity', '1');
  await snapshot(page, 'certificados', testInfo.project.name);
  await scrollTo(page, '#contacto');
  await expect(page.locator('.contact-email')).toHaveCSS('opacity', '1');
  await snapshot(page, 'contacto', testInfo.project.name);
});

test('short desktop and narrow mobile viewports keep the header and projects within bounds', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Additional viewport sizes are tested once.');
  test.setTimeout(150000);
  for (const size of [{ width: 1366, height: 720 }, { width: 1440, height: 810 }, { width: 1024, height: 820 }, { width: 1024, height: 768 }, { width: 1024, height: 700 }, { width: 320, height: 740 }]) {
    await page.setViewportSize(size);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const contact = page.getByRole('link', { name: /Contactame/ });
    const headerBox = await page.locator('.site-header').boundingBox();
    const contactBox = await contact.boundingBox();
    expect(contactBox.x + contactBox.width).toBeLessThanOrEqual(headerBox.width);
    // The longest texts still fit in their box.
    await place(page, 'libros-iva', 1);
    await expect.poll(() => settled(page, 'libros-iva'), { timeout: 20000 }).toEqual({ shown: true, inside: true, clickable: true });
    await snapshot(page, size.width + 'x' + size.height, testInfo.project.name);
  }
});
