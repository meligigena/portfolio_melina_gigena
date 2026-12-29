import { test, expect } from '@playwright/test';
import { info, openProjects, place, settled } from './projects3d.js';

// Several objects load in some of these tests, one after the other.
test.describe.configure({ timeout: 90000 });

const projects = ['glowside', 'libros-iva', 'tickets-ti', 'sol-fanara', 'invitacion', 'pretty-odd'];
const finished = { shown: true, inside: true, clickable: true };

for (const id of projects) test(`${id} opens full screen on the main page, then settles in a box with everything readable`, async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  // On phones, the size with the browser bars showing.
  if (testInfo.project.name === 'mobile') await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/');
  const project = page.locator(`[data-project="${id}"]`);
  await place(page, id, 0);
  await expect(project.locator('.p3d-accion')).toHaveCSS('visibility', 'visible', { timeout: 20000 });
  await expect(project.locator('.p3d-descripcion')).toHaveCSS('opacity', '0');
  await place(page, id, 1);
  await expect.poll(() => settled(page, id), { timeout: 15000 }).toEqual(finished);
  await project.locator('.p3d-accion').click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('the filters keep their place and show only the projects of that kind', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const all = page.getByRole('button', { name: 'Todos', exact: true });
  const data = page.getByRole('button', { name: 'Análisis de datos', exact: true });
  const items = page.locator('.p3d-proyecto');
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await data.focus();
  await expect(page.locator('.project-filters')).toHaveCSS('opacity', '1');
  const top = (await data.boundingBox()).y;
  await page.keyboard.press('Enter');
  await expect(data).toBeFocused();
  await expect(data).toHaveAttribute('aria-pressed', 'true');
  await expect(items).toHaveCount(1);
  await expect(page.locator('#proyectos [role="status"]')).toHaveText('1 proyecto disponible.');
  expect(Math.abs((await data.boundingBox()).y - top)).toBeLessThanOrEqual(2);
  await place(page, 'tickets-ti', 1);
  await expect.poll(() => settled(page, 'tickets-ti'), { timeout: 20000 }).toEqual(finished);
  await page.getByRole('button', { name: 'Desarrollo de software', exact: true }).click();
  await expect(items).toHaveCount(5);
  await expect(page.locator('[data-project="tickets-ti"]')).toHaveCount(0);
  // What comes after still appears, although the page is now shorter.
  await page.locator('.gallery-skip').click();
  await expect(page.getByRole('heading', { name: 'Aprender para construir.' })).toBeInViewport();
  await expect(page.locator('.certificate-card').first()).toHaveCSS('opacity', '1');
  await all.click();
  await expect(items).toHaveCount(6);
});

test('the header lists every project and brings back the ones a filter hides', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Desarrollo de software', exact: true }).click();
  const list = await openProjects(page);
  await expect(list.locator('.nav-project')).toHaveCount(projects.length);
  expect(await list.evaluate((element) => { const box = element.getBoundingClientRect(); return box.left >= 0 && box.right <= innerWidth && box.bottom <= innerHeight; })).toBe(true);
  await list.getByRole('link', { name: 'Reportes de soporte TI en Power BI' }).click();
  await expect(list).toBeHidden();
  await expect(page).toHaveURL(/\/#proyecto-tickets-ti$/);
  await expect(page.getByRole('button', { name: 'Todos', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => settled(page, 'tickets-ti'), { timeout: 20000 }).toEqual(finished);
  await page.mouse.move(5, 400);
  await (await openProjects(page)).getByRole('link', { name: 'Portfolio de Sol Fanara' }).click();
  await expect.poll(() => settled(page, 'sol-fanara'), { timeout: 20000 }).toEqual(finished);
});

test('on a small phone the open menu can be scrolled to its end', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'The menu only folds on phones.');
  await page.setViewportSize({ width: 360, height: 560 });
  await page.goto('/');
  await openProjects(page);
  const menu = page.locator('.nav-links');
  expect(await menu.evaluate((element) => element.getBoundingClientRect().bottom <= innerHeight)).toBe(true);
  await menu.evaluate((element) => element.scrollTo(0, element.scrollHeight));
  await expect(page.locator('.menu-language')).toBeInViewport({ ratio: 1 });
});

test('the journey leads to its related project', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Proyecto relacionado: Automatización libros IVA' }).click();
  await expect.poll(() => settled(page, 'libros-iva'), { timeout: 20000 }).toEqual(finished);
  // The keyboard continues from there.
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-project="libros-iva"] .p3d-boton')).toBeFocused();
});

test('with reduced motion the projects are already in place and the report is built', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.p3d-proyecto.p3d-quieto')).toHaveCount(projects.length);
  for (const text of await page.locator(`.p3d-proyecto ${info}`).all()) await expect(text).toHaveCSS('opacity', '1');
  await expect(page.locator('.gallery-pause')).toHaveText('Reproducir animaciones');
  await openProjects(page).then((list) => list.getByRole('link', { name: 'Reportes de soporte TI en Power BI' }).click());
  const project = page.locator('[data-project="tickets-ti"]');
  await expect(project.locator('.p3d-accion')).toHaveCSS('visibility', 'visible', { timeout: 20000 });
  await expect(project.locator('.p3d-titulo')).toBeInViewport();
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await expect(page.locator('.contact-email')).toBeVisible();
});

test('a project opens in the same tab and going back returns to it', async ({ page }) => {
  await page.goto('/');
  await place(page, 'invitacion', 1);
  await expect.poll(() => settled(page, 'invitacion'), { timeout: 20000 }).toEqual(finished);
  await page.locator('[data-project="invitacion"] .p3d-enlace').click();
  await expect(page).toHaveURL(/\/proyectos\/invitacion-xv$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Invitación digital interactiva — XV Mía Jazmín');
  await page.goBack();
  await expect.poll(() => settled(page, 'invitacion'), { timeout: 20000 }).toEqual(finished);
});

test('the reports page opens its three layers, in both languages', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/proyectos/tickets-ti');
  const slider = page.locator('.p3d-abrir input');
  const layers = page.locator('.p3d-capas b');
  await page.locator('.p3d-vista').scrollIntoViewIfNeeded();
  await expect(slider).toHaveValue('100', { timeout: 20000 });
  await expect(layers).toHaveText(['Reportes', 'Modelo', 'Datos']);
  await page.getByRole('button', { name: /^Modelo/ }).click();
  await expect(page.getByRole('button', { name: /^Modelo/ })).toHaveAttribute('aria-pressed', 'true');
  await page.evaluate(() => localStorage.setItem('portfolio-language', 'en'));
  await page.reload();
  await expect(layers).toHaveText(['Reports', 'Model', 'Data']);
  await expect(page.locator('.p3d-marco canvas')).toHaveAttribute('aria-label', /three layers: reports, model and data/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

for (const slug of ['glowside', 'libros-iva', 'sol-fanara', 'invitacion-xv', 'pretty-odd']) test(`${slug} also has its layers on the main version`, async ({ page }) => {
  await page.goto(`/proyectos/${slug}`);
  await page.locator('.p3d-vista').scrollIntoViewIfNeeded();
  await expect(page.locator('.p3d-abrir input')).toHaveValue('100', { timeout: 20000 });
  await expect(page.locator('.p3d-capas button')).toHaveCount(3);
});
