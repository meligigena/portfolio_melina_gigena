import { test, expect } from '@playwright/test';

test('the language switch translates the page and is remembered across pages', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile') await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.getByRole('button', { name: 'EN', exact: true }).filter({ visible: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.availability-badge')).toContainText('Open to work');
  await expect(page.locator('#projects-title')).toHaveText('From idea to solution.');
  await expect(page.locator('.academic-strip')).toContainText('9.0');
  await page.goto('/proyectos/glowside');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Glowside — Online booking and admin panel for an aesthetics clinic');
  await expect(page.locator('#acceso code')).toHaveText(['doctora@glowside.demo', 'glowside-demo']);
  await page.goto('/');
  if (testInfo.project.name === 'mobile') await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('button', { name: 'ES', exact: true }).filter({ visible: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('#projects-title')).toHaveText('De la idea a la solución.');
});

test('Sol Fanara case study shows real captures and interactive explanations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/proyectos/sol-fanara');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Portfolio de Sol Fanara', { timeout: 15000 });
  await expect(page).toHaveTitle('Sol Fanara — Caso de estudio | Melina Gigena');
  await expect(page.getByRole('link', { name: /Visitar solfanara.com/ }).first()).toHaveAttribute('href', 'https://solfanara.com');
  await page.getByRole('tablist', { name: 'Explorar los formatos' }).getByRole('tab', { name: /Catálogos/ }).click();
  await expect(page.getByRole('button', { name: 'Ampliar Catálogos de Aqualand' })).toBeVisible();
  await page.getByRole('group', { name: 'Explorar el flujo del panel' }).getByRole('button', { name: /Optimización/ }).click();
  await expect(page.locator('#flujo .cs-flow-description')).toContainText('720 y 1600 px');
  await page.getByRole('button', { name: 'Laptop', exact: true }).click();
  await expect(page.locator('.sol-variants-result')).toContainText('WebP 1600 px');
  await page.getByRole('button', { name: '1x', exact: true }).click();
  await expect(page.locator('.sol-variants-result')).toContainText('WebP 720 px');
  for (const image of await page.locator('img:visible').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});
