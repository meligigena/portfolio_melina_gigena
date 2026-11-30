import { test, expect } from '@playwright/test';

const detailPath = '/proyectos/glowside';
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test('glowside case study shows demo access, real captures and no horizontal overflow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(detailPath);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Glowside', { timeout: 15000 });
  await expect(page).toHaveTitle('Glowside — Caso de estudio | Melina Gigena');
  const access = page.locator('#acceso');
  await expect(access.getByRole('link', { name: /Sitio público/ })).toHaveAttribute('href', 'https://glowside-demo.vercel.app');
  await expect(access.getByRole('link', { name: /Panel de administración/ })).toHaveAttribute('href', 'https://glowside-demo.vercel.app/admin');
  await expect(access.locator('code')).toHaveText(['doctora@glowside.demo', 'glowside-demo']);
  for (const image of await page.locator('img:visible').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }
  expect(await overflow(page)).toBeLessThanOrEqual(1);
});

test('booking and admin tours, slot simulator and state machine respond to input', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(detailPath);
  const booking = page.getByRole('tablist', { name: 'Explorar los pasos de la reserva' });
  await booking.getByRole('tab', { name: /Zonas/ }).click();
  await expect(page.locator('#reserva').getByRole('button', { name: 'Ampliar Depilación por zonas' })).toBeVisible();
  await page.locator('#panel').getByRole('tab', { name: /Detalle/ }).click();
  await expect(page.locator('#panel').getByRole('button', { name: 'Ampliar Detalle de un turno' })).toBeVisible();

  const count = page.locator('.gs-sim-count');
  await expect(count).toHaveText('3 horarios libres');
  await page.locator('.gs-switch', { hasText: 'Anticipación' }).click();
  await expect(count).not.toHaveText('3 horarios libres');
  await page.getByRole('button', { name: '09:00, disponible' }).click();
  await expect(page.locator('.gs-sim-reason')).toContainText('09:00 a 09:45 está libre');
  await page.getByRole('button', { name: '90 min', exact: true }).click();
  await page.getByRole('button', { name: '12:00, no disponible' }).click();
  await expect(page.locator('.gs-sim-reason')).toContainText('no termina antes del cierre');

  await page.getByRole('button', { name: 'Confirmar', exact: true }).click();
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click();
  await expect(page.locator('.gs-state-name')).toHaveText('Cancelado');
  await expect(page.locator('.gs-state-history')).toContainText('Pendiente → Confirmado → Cancelado');
  await page.getByRole('button', { name: 'Empezar de nuevo' }).click();
  await expect(page.locator('.gs-state-name')).toHaveText('Pendiente');
});
