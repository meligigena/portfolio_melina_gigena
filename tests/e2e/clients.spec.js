import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const projects = [
  ['glowside', 'glowside'],
  ['libros-iva', 'libros-iva'],
  ['sol-fanara', 'sol-fanara'],
  ['invitacion', 'invitacion-xv'],
  ['pretty-odd', 'pretty-odd'],
];
// Draws the 3D objects with the graphics card on Windows; without it every frame takes too long.
test.use({ launchOptions: { args: process.platform === 'win32' ? ['--use-angle=d3d11', '--ignore-gpu-blocklist'] : ['--enable-unsafe-swiftshader'] } });

// Studies, work history and the data project belong to the main page only.
const cvOnly = /UTN|trainee|estudiante|promedio|certificad|recorrido|power bi|adansia|secretar/i;

test('shows only the software projects and the contact details', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/portfolio');
  await expect(page.locator('.cl-name')).toHaveText('Melina Gigena');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Webs y sistemas a tu medida.');
  await expect(page.locator('.hero-character img')).toBeVisible();
  await expect(page.locator('.cl-window')).toHaveCount(3);
  await expect(page.locator('.cl-hero img')).toHaveCount(1);
  expect(await page.locator('.p3d-proyecto').evaluateAll((items) => items.map((item) => item.dataset.project))).toEqual(projects.map(([id]) => id));
  for (const [id, slug] of projects) {
    await expect(page.locator(`[data-project="${id}"] .p3d-enlace`)).toHaveAttribute('href', `/portfolio/proyectos/${slug}`);
  }
  await expect(page.locator('#sobre-mi, #certificados, .gallery, .contact-photo')).toHaveCount(0);
  await expect(page.locator('#contacto img')).toHaveCount(0);
  expect(await page.locator('#root').innerText()).not.toMatch(cvOnly);
  expect(await page.locator('.site-header nav a').evaluateAll((links) => links.map((link) => link.getAttribute('href')))).toEqual(['#proyectos', '#proyectos', ...projects.map(([id]) => `#proyecto-${id}`), '#contacto']);
  expect(errors).toEqual([]);
});

test('the character turns by itself, then the hint leaves once the mouse has moved it', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The hint depends on the pointer, not on the width.');
  await page.addInitScript(() => {
    window.frames = [];
    new MutationObserver((changes) => changes.forEach(({ target }) => window.frames.push(Number(target.dataset.frame)))).observe(document, { subtree: true, attributeFilter: ['data-frame'] });
  });
  await page.goto('/portfolio');
  const hint = page.locator('.cl-hint');
  const character = page.locator('.hero-character');
  await expect(hint).toBeHidden();
  await expect(hint).toBeVisible();
  await expect(page.locator('.cl-hint-mouse')).toHaveText('Pasá el cursor');
  await expect(page.locator('.cl-hint-touch')).toBeHidden();
  // Moving elsewhere doesn't interrupt the turn; the head looks there when it ends.
  await page.mouse.move(1430, 400);
  await expect(character).toHaveAttribute('data-frame', '73', { timeout: 8000 });
  const frames = await page.evaluate(() => window.frames);
  expect(Math.min(...frames)).toBeLessThan(10);
  expect(Math.max(...frames)).toBeGreaterThan(65);
  await expect(hint).toBeVisible();
  await character.hover();
  await expect(hint).toBeHidden();
});

test('reduced motion keeps the character still and shows no hint', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/portfolio');
  await expect(page.locator('.hero-character')).toBeVisible();
  await page.waitForTimeout(1800);
  await expect(page.locator('.hero-character')).not.toHaveAttribute('data-frame', /.+/);
  await expect(page.locator('.cl-hint')).toBeHidden();
});

test('dragging a finger across the character turns the head all the way', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Touch is tested on the phone.');
  const context = await browser.newContext({ baseURL: testInfo.project.use.baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('/portfolio');
  const character = page.locator('.hero-character');
  await character.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(page.locator('.cl-hint-touch')).toHaveText('Deslizá el dedo');
  await expect(page.locator('.cl-hint-touch')).toBeVisible();
  await expect(page.locator('.cl-hint-mouse')).toBeHidden();
  await page.evaluate(() => { window.cancelled = 0; addEventListener('pointercancel', () => { window.cancelled += 1; }); });
  const box = await character.boundingBox();
  const y = box.y + box.height / 2;
  const frame = async () => Number(await character.getAttribute('data-frame'));
  const session = await context.newCDPSession(page);
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + 5, y }] });
  await expect.poll(frame).toBeLessThan(20);
  for (let step = 1; step <= 10; step++) {
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: box.x + 5 + (box.width - 10) * step / 10, y }] });
    await page.waitForTimeout(30);
  }
  await expect.poll(frame).toBeGreaterThan(40);
  expect(await page.evaluate(() => window.cancelled)).toBe(0);
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(character).toHaveAttribute('data-frame', '32');
  await expect(page.locator('.cl-hint')).toBeHidden();
  await context.close();
});

// Places a project at a point of its scroll: 0 is the full-screen opening, 1 the finished box.
const place = async (page, id, progress) => {
  await page.locator(`[data-project="${id}"]`).waitFor();
  await page.evaluate(([project, at]) => {
    const section = document.querySelector(`[data-project="${project}"]`);
    const stage = section.querySelector('.p3d-fijo');
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    scrollTo({ top: scrollY + section.getBoundingClientRect().top - top + (section.offsetHeight - stage.offsetHeight) * at, behavior: 'instant' });
  }, [id, progress]);
};
const info = '.p3d-info > *:not(.p3d-titulo)';
const settled = (page, id) => page.locator(`[data-project="${id}"]`).evaluate((section, selector) => {
  const header = document.querySelector('.site-header').getBoundingClientRect().bottom;
  const texts = [...section.querySelectorAll(selector), section.querySelector('.p3d-titulo'), section.querySelector('.p3d-accion')];
  const onTop = (element) => { const box = element.getBoundingClientRect(); return element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)); };
  return {
    shown: [...section.querySelectorAll(selector)].every((text) => Number(getComputedStyle(text).opacity) > 0.99),
    inside: texts.every((text) => { const box = text.getBoundingClientRect(); return box.top >= header && box.bottom <= innerHeight; }),
    clickable: [...section.querySelectorAll('.p3d-acciones a, .p3d-accion')].every(onTop),
  };
}, info);

for (const [id] of projects) test(`${id} opens full screen, then settles in a box with everything readable`, async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  // On phones, the size with the browser bars showing.
  if (testInfo.project.name === 'mobile') await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/portfolio');
  const project = page.locator(`[data-project="${id}"]`);
  await place(page, id, 0);
  await expect(project.locator('.p3d-accion')).toHaveCSS('visibility', 'visible', { timeout: 20000 });
  await expect.poll(() => project.locator('.p3d-fila').evaluateAll((lines) => lines.every((line) => Number(getComputedStyle(line).opacity) > 0.99 && line.getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom)), { timeout: 15000 }).toBe(true);
  await expect(project.locator('.p3d-descripcion')).toHaveCSS('opacity', '0');
  await place(page, id, 1);
  await expect.poll(() => settled(page, id), { timeout: 15000 }).toEqual({ shown: true, inside: true, clickable: true });
  await project.locator('.p3d-accion').click();
  if (id === 'libros-iva') await expect(project.locator('.p3d-numero')).toContainText('26 h → 47 min');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

// Opens the list of projects as a visitor would: hovering the title with a mouse, or pressing it on a phone.
const openProjects = async (page) => {
  await page.locator('.site-header').waitFor();
  const menu = page.locator('.menu-toggle');
  const list = page.locator('#projects-menu');
  if (await menu.isVisible()) {
    await menu.click();
    await expect(list).toBeHidden();
    await page.locator('.nav-projects-toggle').click();
  } else await page.locator('.nav-projects').hover();
  await expect(list).toBeVisible();
  return list;
};

test('the header lists the projects and goes straight to the chosen one', async ({ page }) => {
  await page.goto('/portfolio');
  for (const [id, title] of [['pretty-odd', 'Tienda online de accesorios'], ['libros-iva', 'Libros de IVA automáticos']]) {
    const list = await openProjects(page);
    await expect(list.locator('.nav-project')).toHaveCount(projects.length);
    expect(await list.evaluate((element) => { const box = element.getBoundingClientRect(); return box.left >= 0 && box.right <= innerWidth && box.bottom <= innerHeight; })).toBe(true);
    await list.getByRole('link', { name: title }).click();
    await expect(list).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#proyecto-${id}$`));
    // The project is already in its box, with the text in place.
    await expect.poll(() => settled(page, id), { timeout: 15000 }).toEqual({ shown: true, inside: true, clickable: true });
    expect(await page.locator(`[data-project="${id}"]`).evaluate((section) => Math.abs(section.getBoundingClientRect().bottom - innerHeight))).toBeLessThanOrEqual(1);
    await page.mouse.move(5, 400);
  }
  const list = await openProjects(page);
  await expect(list.locator('.nav-project[aria-current]')).toHaveText('Libros de IVA automáticos');
});

test('the list of projects works with the keyboard and from a project page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The phone menu is covered above.');
  await page.goto('/portfolio/proyectos/glowside');
  const toggle = page.getByRole('button', { name: 'Proyectos: elegir uno' });
  const list = page.locator('#projects-menu');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(list.locator('.nav-project[aria-current]')).toHaveText('Turnos online para una clínica estética');
  await page.keyboard.press('Tab');
  await expect(list.locator('.nav-project').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await list.getByRole('link', { name: 'Invitación digital para un XV' }).press('Enter');
  await expect(page).toHaveURL(/\/portfolio#proyecto-invitacion$/);
  await expect.poll(() => settled(page, 'invitacion'), { timeout: 20000 }).toEqual({ shown: true, inside: true, clickable: true });
  // The title itself still leads to the whole section.
  await page.locator('.nav-projects-title').click();
  await expect(page.locator('#clients-projects-title')).toBeInViewport();
});

test('the objects are never drawn below the definition of the screen', async ({ page }) => {
  await page.goto('/portfolio');
  await place(page, 'glowside', 1);
  const project = page.locator('[data-project="glowside"]');
  await expect(project.locator('.p3d-accion')).toHaveCSS('visibility', 'visible', { timeout: 20000 });
  const density = () => project.locator('canvas').evaluate((canvas) => canvas.width / canvas.getBoundingClientRect().width / Math.min(devicePixelRatio, 1.5));
  await expect.poll(density).toBeGreaterThanOrEqual(1);
  await page.waitForTimeout(6000);
  expect(await density()).toBeGreaterThanOrEqual(0.99);
});

test('the keyboard reaches every project and shows it finished', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Keyboard order does not depend on the width.');
  await page.goto('/portfolio');
  await page.locator('.cl-projects-heading button').focus();
  for (const [id] of projects) {
    for (const selector of ['.p3d-boton', '.p3d-enlace', '.p3d-accion']) {
      await page.keyboard.press('Tab');
      const target = page.locator(`[data-project="${id}"] ${selector}`);
      // The object's button joins the order once the object has loaded.
      if (selector === '.p3d-accion' && !(await target.evaluate((element) => element === document.activeElement))) {
        await expect(target).toHaveCSS('visibility', 'visible', { timeout: 30000 });
        await target.focus();
      }
      await expect(target).toBeFocused();
      await expect.poll(() => target.evaluate((element) => { const box = element.getBoundingClientRect(); return getComputedStyle(element).outlineStyle === 'solid' && element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)); }), { message: `${id} ${selector}` }).toBe(true);
    }
  }
});

test('with reduced motion or on very low screens the boxes are already in place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/portfolio');
  const ready = async () => {
    await expect(page.locator('.p3d-proyecto.p3d-quieto')).toHaveCount(projects.length);
    for (const text of await page.locator(`.p3d-proyecto ${info}`).all()) await expect(text).toHaveCSS('opacity', '1');
  };
  await ready();
  await expect(page.locator('.cl-projects-heading button')).toHaveText('Reproducir animaciones');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.p3d-quieto')).toHaveCount(0);
  await page.setViewportSize({ width: 740, height: 390 });
  await ready();
});

test('changing the language while the objects load leaves no errors', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The objects load the same way at every width.');
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type()) && !/ReadPixels/.test(message.text())) errors.push(message.text()); });
  await page.goto('/portfolio');
  await place(page, 'libros-iva', 0);
  // A plain mouse click: Playwright's own click scrolls the page when the target is in a sticky header.
  const choose = async (name) => {
    const box = await page.locator('.site-header button:visible', { hasText: name }).boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };
  const start = await page.evaluate(() => scrollY);
  for (const pause of [60, 120, 180, 240, 300, 400]) {
    await choose('EN');
    await page.waitForTimeout(pause);
    await choose('ES');
    await page.waitForTimeout(pause);
  }
  await expect(page.locator('[data-project="libros-iva"] .p3d-accion')).toHaveCSS('visibility', 'visible', { timeout: 20000 });
  expect(await page.evaluate(() => scrollY)).toBe(start);
  expect(errors).toEqual([]);
});

test('the language switch changes the projects and their objects', async ({ page }) => {
  await page.goto('/portfolio');
  await place(page, 'libros-iva', 1);
  const project = page.locator('[data-project="libros-iva"]');
  await expect(project.locator('.p3d-accion')).toHaveText('Tirar facturas');
  const menu = page.locator('.menu-toggle');
  if (await menu.isVisible()) await menu.click();
  await page.locator('.site-header button:visible', { hasText: 'EN' }).click();
  await expect(project.locator('.p3d-accion')).toHaveText('Drop invoices');
  await expect(project.locator('h3')).toHaveText('Automated VAT ledgers');
  await expect(project.locator('.p3d-enlace')).toContainText('See how it’s built');
  await expect(project.locator('.p3d-boton')).toContainText('View demo');
});

for (const [id, slug] of projects) test(`${id} page opens the system in three layers`, async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(`/portfolio/proyectos/${slug}`);
  const slider = page.locator('.p3d-abrir input');
  await page.locator('.p3d-vista').scrollIntoViewIfNeeded();
  await expect(slider).toHaveValue('100', { timeout: 20000 });
  const layers = page.locator('.p3d-capas button');
  await expect(layers).toHaveCount(3);
  await layers.nth(1).click();
  await expect(layers.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await slider.focus();
  await page.keyboard.press('Home');
  await expect(slider).toHaveValue('0');
  await expect(layers.nth(1)).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('the layers belong to the clients version only', async ({ page }) => {
  await page.goto('/proyectos/glowside');
  await expect(page.locator('#case-title')).toBeVisible();
  await expect(page.locator('.p3d-sistema')).toHaveCount(0);
});

test('the 3D code never competes with the first screen', async ({ page }) => {
  await page.goto('/portfolio');
  await place(page, 'glowside', 0);
  await expect(page.locator('[data-project="glowside"] .p3d-accion')).toHaveCSS('visibility', 'visible', { timeout: 30000 });
  const { loaded, starts } = await page.evaluate(() => ({
    loaded: performance.getEntriesByType('navigation')[0].loadEventStart,
    starts: performance.getEntriesByType('resource').filter(({ name }) => /\/(kit|maquinas)-/.test(name)).map(({ startTime }) => startTime),
  }));
  expect(starts.length).toBeGreaterThan(0);
  expect(Math.min(...starts)).toBeGreaterThanOrEqual(loaded);
});

test('contact opens WhatsApp with a message about a project, in both languages', async ({ page }) => {
  await page.goto('/portfolio');
  const whatsapp = page.locator('.cl-whatsapp');
  const message = async () => new URL(await whatsapp.getAttribute('href')).searchParams.get('text');
  await expect(whatsapp).toHaveAttribute('href', /^https:\/\/wa\.me\/5493516185589\?/);
  expect(await message()).toBe('Hola Melina, vi tu portfolio y quiero consultarte por un proyecto.');
  const menu = page.locator('.menu-toggle');
  if (await menu.isVisible()) await menu.click();
  await page.locator('.site-header button:visible', { hasText: 'EN' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Websites and systems built for you.');
  await expect(page).toHaveTitle('Melina Gigena — Websites and systems built for you');
  expect(await message()).toBe('Hi Melina, I saw your portfolio and would like to ask you about a project.');
  await expect(page.locator('.cl-contact-links a')).toHaveCount(3);
});

test('a project opened from the clients version always leads back to it', async ({ page }) => {
  await page.goto('/portfolio');
  await place(page, 'libros-iva', 1);
  const link = page.locator('[data-project="libros-iva"] .p3d-enlace');
  await link.click();
  await expect(page).toHaveURL(/\/portfolio\/proyectos\/libros-iva$/);
  await page.locator('.cs-back').click();
  await expect(page).toHaveURL(/\/portfolio#proyectos$/);
  await expect(page.locator('#clients-projects-title')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('#case-title')).toBeVisible();
  await page.goBack();
  // The browser returns to the same project, not to the top of the list.
  await expect.poll(() => page.locator('[data-project="libros-iva"]').evaluate((section) => { const box = section.getBoundingClientRect(); return box.top < innerHeight / 2 && box.bottom > innerHeight / 2; })).toBe(true);
  for (const [, slug] of projects) {
    await page.goto(`/portfolio/proyectos/${slug}`);
    await expect(page.locator('#case-title')).toBeVisible();
    const internal = await page.locator('a[href^="/"]').evaluateAll((links) => links.map((item) => item.getAttribute('href')));
    expect(internal.length).toBeGreaterThan(3);
    for (const href of internal) expect(href).toMatch(/^\/portfolio#(inicio|proyectos|proyecto-[a-z-]+|contacto)$/);
  }
});

test('the online store page explains the order in both languages and links to the store', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/proyectos/pretty-odd');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pretty Odd — Tienda online de accesorios');
  await expect(page).toHaveTitle('Pretty Odd — Caso de estudio | Melina Gigena');
  for (const link of await page.getByRole('link', { name: 'Visitar la tienda' }).all()) await expect(link).toHaveAttribute('href', 'https://prettyoddaccesorios.com');
  await expect(page.locator('.cs-project-facts .tech-ai')).toContainText('Claude Code');
  const panel = page.locator('#panel');
  await expect(panel.getByRole('tab')).toHaveCount(6);
  for (const tab of await panel.getByRole('tab').all()) {
    await tab.click();
    await expect.poll(() => panel.getByRole('tabpanel').locator('.cs-figure-trigger img').evaluate((image) => image.naturalWidth)).toBeGreaterThan(1500);
  }
  const store = page.locator('#catalogo');
  const tabs = store.getByRole('tab');
  await expect(tabs).toHaveCount(3);
  await tabs.nth(2).click();
  await expect(store.getByRole('tabpanel')).toContainText('El pedido sale ya escrito');
  await expect.poll(() => store.getByRole('tabpanel').locator('.cs-figure-trigger img').evaluate((image) => image.naturalWidth)).toBe(2880);
  await page.locator('.cs-flow-node').nth(2).click();
  await expect(page.locator('.cs-flow-description')).toContainText('WhatsApp');
  const menu = page.locator('.menu-toggle');
  if (await menu.isVisible()) await menu.click();
  await page.locator('.site-header button:visible', { hasText: 'EN' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pretty Odd — Online accessories store');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('the data project is not part of the clients version', async ({ page }) => {
  await page.goto('/portfolio/proyectos/tickets-ti');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página no existe.');
  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(page).toHaveURL(/\/portfolio$/);
});

test('the main page keeps its own sections, projects and links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#sobre-mi, #proyectos.gallery, #certificados, #contacto.contact')).toHaveCount(4);
  await expect(page.locator('.project-card')).toHaveCount(6);
  await expect(page.locator('.contact-photo img')).toHaveCount(1);
  await expect(page.locator('a[href*="/portfolio"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Melina Gigena — Portfolio');
});

test('fits the screen, loads every image and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/portfolio');
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator('.cl-contact-main h2')).toHaveCSS('opacity', '1');
  for (const width of [320, page.viewportSize().width]) {
    await page.setViewportSize({ width, height: 740 });
    // Polled: right after a resize the browser can still report the previous layout.
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
});

test('has its own share preview and every address is published', async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Does not depend on the viewport.');
  const html = await (await request.get('/portfolio.html')).text();
  expect(html).toContain('<title>Melina Gigena — Webs y sistemas a tu medida</title>');
  expect(html).toContain('content="https://melinagigena.com/og-portfolio.jpg"');
  expect(html).not.toMatch(cvOnly);
  const image = await request.get('/og-portfolio.jpg');
  expect(image.headers()['content-type']).toContain('image/jpeg');
  const { rewrites } = JSON.parse(await readFile('vercel.json', 'utf8'));
  for (const route of ['/portfolio', ...projects.map(([, slug]) => `/portfolio/proyectos/${slug}`)]) {
    for (const source of [route, `${route}/`]) expect(rewrites).toContainEqual({ source, destination: '/portfolio.html' });
  }
});
