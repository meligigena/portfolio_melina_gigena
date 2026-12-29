import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const projects = [
  ['glowside', 'glowside'],
  ['libros-iva', 'libros-iva'],
  ['sol-fanara', 'sol-fanara'],
  ['invitacion', 'invitacion-xv'],
  ['pretty-odd', 'pretty-odd'],
];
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
  expect(await page.locator('.cl-project').evaluateAll((items) => items.map((item) => item.dataset.project))).toEqual(projects.map(([id]) => id));
  for (const [id, slug] of projects) {
    await expect(page.locator(`[data-project="${id}"] .cl-project-actions .text-link`)).toHaveAttribute('href', `/portfolio/proyectos/${slug}`);
  }
  await expect(page.locator('#sobre-mi, #certificados, .gallery, .contact-photo')).toHaveCount(0);
  await expect(page.locator('#contacto img')).toHaveCount(0);
  expect(await page.locator('#root').innerText()).not.toMatch(cvOnly);
  expect(await page.locator('.site-header nav a').evaluateAll((links) => links.map((link) => link.getAttribute('href')))).toEqual(['#proyectos', '#contacto']);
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

// Where a stacked card rests: its mark is the fixed point right above it.
const rest = (page, index) => page.evaluate(async (i) => {
  const card = document.querySelectorAll('.cl-project')[i];
  const mark = document.querySelectorAll('.cl-stack-mark')[i];
  scrollTo({ top: mark.getBoundingClientRect().bottom + scrollY - parseFloat(getComputedStyle(card).top), behavior: 'instant' });
}, index);

test('projects stack like a deck and each one is fully readable when it stops', async ({ page }) => {
  await page.goto('/portfolio');
  await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(1);
  for (const index of projects.keys()) {
    await rest(page, index);
    const card = page.locator('.cl-project').nth(index);
    await expect.poll(() => card.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const header = document.querySelector('.site-header').getBoundingClientRect().bottom;
      const texts = [...element.querySelectorAll('.cl-project-copy > *')];
      const link = element.querySelector('.text-link').getBoundingClientRect();
      return {
        inside: box.top >= header && box.bottom <= innerHeight + 1,
        straight: Math.abs(box.width - element.offsetWidth) < 1,
        shown: texts.every((text) => getComputedStyle(text).opacity === '1' && text.getBoundingClientRect().bottom <= box.bottom),
        onTop: element.contains(document.elementFromPoint(link.left + link.width / 2, link.top + link.height / 2)),
      };
    }), { message: `card ${index}` }).toEqual({ inside: true, straight: true, shown: true, onTop: true });
  }
  await expect(page.locator('.cl-project-result strong')).toHaveText('26 h → 47 min');
});

test('on phones with the browser bars showing, taller cards can be read to the end before being covered', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Only phones have cards taller than the screen.');
  for (const [width, height] of [[390, 664], [360, 560]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/portfolio');
    await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(1);
    for (const index of projects.keys()) {
      await rest(page, index);
      await expect.poll(() => page.locator('.cl-project').nth(index).evaluate((element) => {
        const last = [...element.querySelectorAll('.project-technologies li')].at(-1).getBoundingClientRect();
        const link = element.querySelector('.text-link').getBoundingClientRect();
        const onTop = (box) => element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
        return { end: element.getBoundingClientRect().bottom <= innerHeight, last: onTop(last), link: onTop(link) };
      }), { message: `${width}x${height}, card ${index}` }).toEqual({ end: true, last: true, link: true });
    }
  }
});

test('the keyboard brings a covered project back to the front', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Keyboard order does not depend on the width.');
  await page.goto('/portfolio');
  await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(1);
  await rest(page, 2);
  await page.locator('.cl-project').nth(2).locator('.cl-project-actions .button').focus();
  for (const index of [1, 0]) {
    await page.keyboard.press('Shift+Tab');
    const focused = page.locator('.cl-project').nth(index).locator('.cl-project-actions .text-link');
    await expect(focused).toBeFocused();
    await expect.poll(() => focused.evaluate((link) => {
      const box = link.getBoundingClientRect();
      return link.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
    })).toBe(true);
    await page.keyboard.press('Shift+Tab');
  }
});

test('projects are a plain list when they do not fit the screen or with reduced motion', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Sets its own sizes.');
  await page.goto('/portfolio');
  await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(1);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(0);
  await expect(page.locator('.cl-project').first()).toHaveCSS('position', 'static');
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.cl-stack[data-stacked]')).toHaveCount(0);
  for (const text of await page.locator('.cl-project-copy > *').all()) await expect(text).toHaveCSS('opacity', '1');
  await expect(page.locator('.cl-project-result strong')).toHaveText('26 h → 47 min');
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
  const link = page.locator('[data-project="libros-iva"] .cl-project-actions .text-link');
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/portfolio\/proyectos\/libros-iva$/);
  await page.locator('.cs-back').click();
  await expect(page).toHaveURL(/\/portfolio#proyectos$/);
  await expect(page.locator('#clients-projects-title')).toBeInViewport();
  for (const [, slug] of projects) {
    await page.goto(`/portfolio/proyectos/${slug}`);
    await expect(page.locator('#case-title')).toBeVisible();
    const internal = await page.locator('a[href^="/"]').evaluateAll((links) => links.map((item) => item.getAttribute('href')));
    expect(internal.length).toBeGreaterThan(3);
    for (const href of internal) expect(href).toMatch(/^\/portfolio#(inicio|proyectos|contacto)$/);
  }
});

test('the online store page explains the order in both languages and links to the store', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/proyectos/pretty-odd');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pretty Odd — Tienda online de accesorios');
  await expect(page).toHaveTitle('Pretty Odd — Caso de estudio | Melina Gigena');
  for (const link of await page.getByRole('link', { name: 'Visitar la tienda' }).all()) await expect(link).toHaveAttribute('href', 'https://prettyoddaccesorios.com');
  const tabs = page.getByRole('tab');
  await expect(tabs).toHaveCount(3);
  await tabs.nth(2).click();
  await expect(page.getByRole('tabpanel')).toContainText('El pedido sale ya escrito');
  await expect.poll(() => page.getByRole('tabpanel').locator('.cs-figure-trigger img').evaluate((image) => image.naturalWidth)).toBe(2880);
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
