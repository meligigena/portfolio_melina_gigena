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
  await expect(page.locator('.cs-hero figcaption')).toHaveCount(0);
  await expect(page.getByText(/Diez clientes|Las piezas son de Sol/)).toHaveCount(0);
  await expect(page.getByText('Clientes con su caso de estudio propio')).toBeVisible();
  await expect(page.locator('.cs-project-facts')).toContainText('se transforman a formatos y pesos livianos antes de guardarse');
  await expect(page.locator('.cs-project-facts .tech-ai')).toHaveText('OpenAI Codex · agente de IA');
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

test('unknown addresses show the custom not-found page', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/esta-pagina-no-existe');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página no existe.');
  await expect(page).toHaveTitle('Página no encontrada | Melina Gigena');
  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#projects-title')).toBeVisible();
  expect(errors).toEqual([]);
});

test('share preview tags point to the published image', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://portfolio-melina-gigena.vercel.app/og-image.jpg');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  const image = await request.get('/og-image.jpg');
  expect(image.ok()).toBe(true);
  expect(image.headers()['content-type']).toContain('image/jpeg');
});

test('case study heroes highlight the key idea of each project', async ({ page }) => {
  await page.goto('/proyectos/glowside');
  await expect(page.locator('.cs-hero-highlight')).toHaveText('De turnos por WhatsApp y procesos manuales a un sistema centralizado y automatizado.');
  await expect(page.locator('.cs-project-facts')).toContainText('Detecté una oportunidad de negocio');
  await expect(page.locator('.cs-project-facts .tech-ai')).toHaveText('Claude Code · agente de IA');
  await page.goto('/proyectos/invitacion-xv');
  await expect(page.locator('.cs-hero-highlight')).toHaveText('Automatizar lo repetitivo, facilitar la gestión e integrar la web con Google.');
  await expect(page.locator('.cs-hero-highlight em')).toHaveText(['Automatizar', 'facilitar', 'integrar']);
  await expect(page.locator('.cs-project-facts')).toContainText('integrando la web con Google');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('VAT ledger case study walks through the extension and the processing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/proyectos/libros-iva');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Automatización de libros de IVA para un estudio contable');
  await expect(page).toHaveTitle('Libros de IVA — Caso de estudio | Melina Gigena');
  await expect(page.getByRole('link', { name: /Probar la demo/ }).first()).toHaveAttribute('href', 'https://estudio-contable-ten.vercel.app/demo');
  await expect(page.locator('.cs-hero-highlight em')).toHaveText(['recorre ARCA', 'carga el libro', 'revisa']);
  await page.getByRole('tablist', { name: 'Explorar el recorrido de la extensión' }).getByRole('tab', { name: /Mis Retenciones/ }).click();
  await expect(page.getByRole('button', { name: 'Ampliar Mis Retenciones (simulado)' })).toBeVisible();
  await page.getByRole('group', { name: 'Explorar el procesamiento' }).getByRole('button', { name: /Reglas contables/ }).click();
  await expect(page.locator('#sistema .cs-flow-description')).toContainText('Notas de crédito en negativo');
  await expect(page.locator('.iva-features li')).toHaveCount(4);
  await expect(page.locator('.iva-reduction strong')).toHaveText('97 %');
  await expect(page.locator('#tiempo .iva-bars').first()).toContainText('47 min');
  await expect(page.locator('.iva-savings li')).toHaveCount(4);
  await expect(page.locator('.iva-metrics-note')).toContainText('estimaciones');
  await expect(page.locator('.cs-project-facts .tech-ai')).toHaveText('Claude Code · agente de IA');
  for (const image of await page.locator('img:visible').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});
