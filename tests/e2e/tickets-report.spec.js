import { expect, test } from '@playwright/test';

const cards = (page) => page.locator('.tr-cards dd');
const barWidth = (page, name) => page.getByRole('button', { name }).locator('.tr-bar').evaluate((element) => Number(element.getAttribute('width')));

async function open(page) {
  await page.goto('/proyectos/tickets-ti');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.tr-canvas').waitFor();
  await page.locator('.tr-category').scrollIntoViewIfNeeded();
}

test('the report opens with the saved view and matches the Power BI file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page);
  await expect(page).toHaveTitle('Reportes de soporte TI — Caso de estudio | Melina Gigena');
  await expect(cards(page)).toHaveText(['188', '91 %', '188', '4,47', '4,47']);
  for (const name of ['Excelente: 118 (62,77%) tickets', 'Bueno: 53 (28,19%) tickets', 'Sistema: 75 tickets', 'Acceso/Login: 56 tickets', '0-1 días: 69 tickets', '+10 días: 28 tickets']) await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Ver todos los datos' }).click();
  await expect(cards(page)).toHaveText(['97.498', '80 %', '1.950', '4,10', '4,55']);
  await expect(page.locator('.tickets-findings li')).toHaveCount(7);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('Light and Dark are two pages that keep the filters and draw the charts again', async ({ page }) => {
  await open(page);
  await page.getByRole('combobox', { name: 'Año' }).selectOption('2018');
  const filtered = await cards(page).allTextContents();
  let settled = 0;
  await expect.poll(async () => {
    const before = settled;
    settled = await barWidth(page, /^Sistema:/);
    return settled > 100 && settled === before;
  }, { intervals: [300] }).toBe(true);
  // Records the first widths drawn after turning the page.
  const widths = await page.evaluate(() => new Promise((resolve) => {
    const seen = [];
    const started = performance.now();
    document.querySelector('.tr-go-dark').click();
    const sample = () => {
      const bar = document.querySelector('.tr-canvas.is-dark .tr-category .tr-bar');
      if (bar) seen.push(Number(bar.getAttribute('width')));
      if (performance.now() - started > 1500) resolve(seen);
      else requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  }));
  expect(widths[0]).toBeLessThan(settled / 2);
  expect(new Set(widths.map(Math.round)).size).toBeGreaterThan(4);
  expect(Math.abs(widths.at(-1) - settled)).toBeLessThan(2);
  await expect(page.locator('.tr-canvas')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await expect(page.locator('.tr-toolbar')).toContainText('Página 2 de 3 · Dark');
  await expect(page.getByRole('button', { name: 'Dark', exact: true })).toBeFocused();
  await expect(cards(page)).toHaveText(filtered);
  await page.getByRole('button', { name: 'Light', exact: true }).click();
  await expect(page.locator('.tr-canvas')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('.tr-toolbar')).toContainText('Página 1 de 3 · Light');
});

test('tickets per day shows one dot for each day, in both themes', async ({ page }) => {
  await open(page);
  await expect(page.getByRole('heading', { name: 'Total Tickets por Día' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Año' }).selectOption('2020');
  await page.getByRole('combobox', { name: 'Nombre del mes' }).selectOption('7');
  for (const theme of ['Light', 'Dark']) {
    await page.getByRole('button', { name: theme, exact: true }).click();
    await expect(page.locator('.tr-day')).toHaveCount(31);
    await expect(page.locator('.tr-date')).toContainText('06 ago');
  }
});

test('selecting a mark filters the rest of the report, also with the keyboard', async ({ page }) => {
  await open(page);
  const system = page.getByRole('button', { name: /^Sistema:/ });
  await system.click();
  await expect(system).toHaveAttribute('aria-pressed', 'true');
  await expect(cards(page).first()).toHaveText('75');
  await expect(page.getByRole('button', { name: 'Acceso/Login: 56 tickets' })).toHaveClass(/is-dimmed/);
  await page.getByRole('button', { name: 'Quitar selección' }).click();
  await expect(cards(page).first()).toHaveText('188');
  await page.getByRole('button', { name: /^Bueno:/ }).focus();
  await page.keyboard.press('Enter');
  await expect(cards(page).first()).toHaveText('53');
  await page.keyboard.press('Enter');
  await expect(cards(page).first()).toHaveText('188');
  await page.getByLabel('5 estrellas').check();
  await expect(cards(page).first()).toHaveText('118');
});

test('reduced motion shows the charts without the growing animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  await expect.poll(() => barWidth(page, /^Sistema:/)).toBeGreaterThan(100);
  await page.getByRole('button', { name: 'Dark', exact: true }).click();
  await expect(cards(page).first()).toHaveText('188');
});

test('a failed download offers a retry', async ({ page }) => {
  await page.route(/tickets.*\.bin/, (route) => route.abort());
  await page.goto('/proyectos/tickets-ti');
  await expect(page.locator('.tr-loading')).toContainText('No se pudieron cargar los datos');
  await page.unroute(/tickets.*\.bin/);
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(cards(page).first()).toHaveText('188');
});

test('the report is available in English', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-language', 'en'));
  await open(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('IT support reports in Power BI');
  await expect(cards(page)).toHaveText(['188', '91%', '188', '4.47', '4.47']);
  await expect(page.getByRole('button', { name: 'System: 75 tickets' })).toBeVisible();
});

test('the page explains each step and says it is a practice case', async ({ page }) => {
  await page.goto('/proyectos/tickets-ti');
  await expect(page.locator('.tickets-example')).toContainText('Tractchun es la empresa de ejemplo');
  await expect(page.locator('.cs-hero-highlight')).toHaveText('De cinco planillas de Excel a dos reportes claros y conectados.');
  const description = page.locator('#proceso .cs-flow-description');
  await page.getByRole('button', { name: /Power Query/ }).click();
  await expect(description).toContainText('Limpié y transformé los datos');
  await page.getByRole('button', { name: /DAX/ }).click();
  await expect(description).toContainText('Creé las medidas con fórmulas DAX');
  await page.locator('#proceso .cs-flow-node').last().click();
  await expect(description.locator('li')).toHaveCount(9);
  await expect(page.locator('#closing-title')).toHaveText('Del datoa la decisión.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('the cover shows both screens whole in the card and in the detail page', async ({ page }) => {
  const overflow = (frame) => frame.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return [...element.querySelectorAll('img, .rs-title, .rs-link')].filter((item) => item.getClientRects().length).map((item) => item.getBoundingClientRect())
      .filter((item) => item.left < box.left || item.right > box.right || item.top < box.top || item.bottom > box.bottom).length;
  });
  for (const [path, name] of [['/', '[data-project="tickets-ti"] .report-screens'], ['/proyectos/tickets-ti', '.tickets-hero-cover .report-screens']]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const frame = page.locator(name);
    await expect(frame).toHaveAttribute('aria-label', /Los dos reportes conectados/);
    await expect(frame.locator('img')).toHaveCount(2);
    expect(await overflow(frame)).toBe(0);
  }
});
