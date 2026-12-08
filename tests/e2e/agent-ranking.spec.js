import { expect, test } from '@playwright/test';

const names = (page) => page.locator('.rk-podium .rk-name');
const rows = (page) => page.locator('.rk-table tbody tr[data-agent]');
const figures = (card) => card.locator('dd');

async function open(page) {
  await page.goto('/proyectos/tickets-ti');
  await page.locator('.tr-canvas').waitFor();
  await page.getByRole('button', { name: 'Ranking Agentes' }).click();
  await page.locator('.rk-canvas').waitFor();
}

test('the ranking opens on October 2020 and matches the Power BI file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page);
  await expect(page.locator('.tr-toolbar')).toContainText('Página 3 de 3 · Ranking Agentes');
  await expect(names(page)).toHaveText(['Guadalupe Torrico', 'Javier Davila', 'Guadalupe Galindo']);
  await expect(figures(page.locator('.rk-card').first())).toHaveText(['1', '3', '1', '68', '4,65', '3,19']);
  await expect(figures(page.locator('.rk-card').nth(2))).toHaveText(['8', '5', '12', '58', '4,59', '3,90']);
  await expect(rows(page)).toHaveCount(47);
  await expect(rows(page).first()).toContainText('Eva Cardenas');
  // Every agent has a photo.
  expect(await page.locator('.rk-canvas img').evaluateAll((images) => images.filter((image) => !image.getAttribute('src')).length)).toBe(0);
  await expect.poll(() => page.locator('.rk-podium img').evaluateAll((images) => images.every((image) => image.naturalWidth === 320))).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('the two reports are connected and each one keeps its state', async ({ page }) => {
  await page.goto('/proyectos/tickets-ti');
  await page.getByRole('button', { name: 'Dark', exact: true }).click();
  await page.getByRole('combobox', { name: 'Año' }).selectOption('2018');
  await page.getByRole('button', { name: 'Ranking Agentes' }).click();
  await expect(page.locator('.tr-go-back')).toBeFocused();
  await page.getByRole('combobox', { name: 'Mes' }).selectOption('7');
  await page.locator('.tr-go-back').click();
  await expect(page.locator('.tr-canvas')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('combobox', { name: 'Año' })).toHaveValue('2018');
  await expect(page.getByRole('button', { name: 'Ranking Agentes' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('combobox', { name: 'Mes' })).toHaveValue('7');
  await page.locator('.rk-logo').click();
  await expect(page.locator('.tr-canvas')).toHaveAttribute('data-theme', 'dark');
  const chooser = page.getByRole('group', { name: 'Elegir reporte' });
  await chooser.getByRole('button', { name: 'Ranking de agentes' }).click();
  await expect(page.locator('.rk-canvas')).toBeVisible();
  await page.getByRole('button', { name: 'Vista inicial' }).click();
  await expect(page.getByRole('combobox', { name: 'Mes' })).toHaveValue('9');
});

test('last places turn the ranking around without changing the month', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Últimos Lugares' }).click();
  await expect(page.locator('.rk-title')).toHaveText('Desempeño de Agentes - Ranking Final (Últimos Lugares)');
  await expect(names(page)).toHaveText(['Sandra Lujan', 'Alberto Trejo', 'Parra Luna']);
  await expect(page.locator('.rk-podium .rk-portrait span')).toHaveText(['50', '49', '48']);
  await expect(rows(page).first()).toContainText('Alfonso Barraza');
  await page.getByRole('button', { name: 'Primeros Lugares' }).click();
  await expect(names(page).first()).toHaveText('Guadalupe Torrico');
});

test('the agent slicer filters the table and leaves the podium alone', async ({ page }) => {
  await open(page);
  await page.getByRole('searchbox', { name: 'Buscar agente' }).fill('ocano');
  await page.getByLabel('Estuardo Ocaño').check();
  await expect(rows(page)).toHaveCount(1);
  await expect(names(page)).toHaveText(['Guadalupe Torrico', 'Javier Davila', 'Guadalupe Galindo']);
  await page.getByLabel('Estuardo Ocaño').uncheck();
  await page.getByRole('searchbox', { name: 'Buscar agente' }).fill('torrico');
  await page.getByLabel('Guadalupe Torrico').check();
  await expect(page.locator('.rk-none')).toBeVisible();
});

test('a row shows its detail and can be selected, also with the keyboard', async ({ page }) => {
  await open(page);
  const eva = page.locator('.rk-table').getByRole('button', { name: 'Eva Cardenas' });
  await eva.focus();
  await page.keyboard.press('Enter');
  await expect(eva).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.rk-detail .rk-name')).toHaveText('Eva Cardenas');
  await expect(page.locator('.rk-detail .rk-portrait span')).toHaveText('4');
  await expect(rows(page).nth(1)).toHaveClass(/is-dimmed/);
  await page.keyboard.press('Enter');
  await expect(page.locator('.rk-detail')).toHaveCount(0);
  await page.locator('.rk-table').getByRole('button', { name: 'Agente', exact: true }).click();
  await expect(rows(page).first()).toContainText('Alberto Barraza');
});

test('hovering a row floats its detail inside the report', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Only wide screens have the floating detail');
  await open(page);
  for (const index of [0, 6]) {
    await rows(page).nth(index).hover();
    const detail = await page.getByRole('tooltip').boundingBox();
    const canvas = await page.locator('.rk-canvas').boundingBox();
    expect(detail.y).toBeGreaterThanOrEqual(canvas.y);
    expect(detail.y + detail.height).toBeLessThanOrEqual(canvas.y + canvas.height);
  }
  await page.locator('.rk-title').hover();
  await expect(page.getByRole('tooltip')).toHaveCount(0);
});

test('a tie lets you see everyone in the same place', async ({ page }) => {
  await open(page);
  await page.getByRole('combobox', { name: 'Mes' }).selectOption('8');
  const tie = page.getByRole('group', { name: 'Empate en el puesto 1' });
  await expect(tie.getByRole('button')).toHaveCount(3);
  await tie.getByRole('button', { name: 'Diana Rojo' }).click();
  await expect(names(page)).toHaveText(['Diana Rojo']);
  await expect(page.locator('.rk-card.is-empty')).toHaveCount(2);
});

test('the ranking is available in English', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-language', 'en'));
  await page.goto('/proyectos/tickets-ti');
  await page.getByRole('button', { name: 'Agent Ranking' }).click();
  await expect(page.locator('.rk-title')).toHaveText('Agent Performance - Final Ranking (First Places)');
  await expect(figures(page.locator('.rk-card').first())).toHaveText(['1', '3', '1', '68', '4.65', '3.19']);
  await page.getByRole('button', { name: 'Last Places' }).click();
  await page.locator('.tr-go-back').click();
  await expect(page.locator('.tr-canvas')).toHaveAttribute('data-theme', 'light');
});
