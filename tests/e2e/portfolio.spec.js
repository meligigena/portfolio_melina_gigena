import { test, expect } from '@playwright/test';

async function ready(page) {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', /pinned|sticky|native|reduced/);
}

async function overflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

async function galleryRange(page) {
  return page.locator('#proyectos').evaluate((section) => {
    const spacer = section.parentElement;
    return {
      start: spacer.getBoundingClientRect().top + window.scrollY,
      distance: spacer.offsetHeight - section.offsetHeight,
    };
  });
}

async function stickyRange(page) {
  return page.locator('#proyectos').evaluate((section) => ({
    start: section.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(section.querySelector('.gallery-stage')).top),
    distance: parseFloat(section.style.getPropertyValue('--gallery-distance')),
  }));
}

async function touchSwipe(page, from, by) {
  const session = await page.context().newCDPSession(page);
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
  for (let step = 1; step <= 10; step++) {
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + by.x * step / 10, y: from.y + by.y * step / 10 }] });
    await page.waitForTimeout(16);
  }
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await session.detach();
}

async function cardState(card) {
  return card.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return { left: box.left, right: box.right, center: box.left + box.width / 2, viewport: document.documentElement.clientWidth, top: box.top, bottom: box.bottom, height: window.innerHeight, scale: new DOMMatrix(getComputedStyle(element).transform).m22, opacity: Number(getComputedStyle(element).opacity) };
  });
}

test('public content, links and local resources', async ({ page }) => {
  const errors = [];
  const missing = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', (response) => { if (response.url().startsWith('http://127.0.0.1') && response.status() >= 400) missing.push(response.url()); });
  await ready(page);
  await expect(page).toHaveTitle('Melina Gigena');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Melina Gigena — Portfolio');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
  await expect(page.locator('.intro-description')).toHaveText('Estudiante de 5.º año de Ingeniería en Sistemas de Información en UTN Córdoba. Me interesa desarrollar soluciones que automaticen tareas, optimicen procesos y faciliten la toma de decisiones, combinando programación, datos y pensamiento analítico.');
  await expect(page.locator('.availability-badge')).toHaveText('DisponibleIT Trainee / Analista de Sistemas Trainee · 20 h semanales');
  await expect(page.locator('.profile-description')).toContainText('React, Next.js, TypeScript y Supabase');
  await expect(page.locator('.academic-strip')).toContainText('5.º año · UTN Córdoba');
  await expect(page.locator('.academic-strip')).toContainText('9,0 · Desde 2023');
  await expect(page.locator('.academic-strip')).toContainText('B2 · Cambridge First Certificate');
  await expect(page.locator('.current-study')).toContainText('Power BI Desktop · Udemy En curso');
  await expect(page.locator('.skill-area summary strong')).toHaveText(['Desarrollo web', 'Software y backend', 'Bases de datos', 'Análisis de datos y BI', 'Herramientas y automatización', 'Desarrollo asistido por IA']);
  await expect(page.locator('.skill-area').last().locator('.skill-preview')).toHaveText('Claude Code, Codex, agentes y MCP');
  await expect(page.locator('.skills-hint')).toHaveCount(0);
  await expect(page.locator('.journey h3')).toHaveText('Mi recorrido.');
  await expect(page.locator('.journey-item')).toHaveCount(5);
  await expect(page.locator('.journey-item h4')).toHaveText(['Estética GLOWSIDE', 'Ingeniería en Sistemas de Información', 'Bachiller con Orientación en Informática', 'First Certificate in English', 'Estudio Contable Adansia']);
  await expect(page.locator('.journey-period').first()).toHaveText('Dic. 2024 — Mar. 2025');
  await expect(page.locator('.journey-period').last()).toHaveText('Mar. 2020 — Dic. 2025');
  await expect(page.locator('#projects-title')).toHaveText('De la idea a la solución.');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('MelinaGigena.');
  await expect(page.locator('.project-card')).toHaveCount(6);
  expect(await page.locator('.project-card').evaluateAll((cards) => cards.map((card) => card.dataset.project))).toEqual(['glowside', 'libros-iva', 'tickets-ti', 'sol-fanara', 'invitacion', 'pretty-odd']);
  await expect(page.locator('[data-project="academicos"]')).toHaveCount(0);
  await expect(page.locator('.journey-related')).toHaveText(['Proyecto relacionado: Glowside', 'Proyecto relacionado: Automatización libros IVA']);
  await expect(page.locator('[data-project="libros-iva"] .project-detail-link')).toHaveAttribute('href', '/proyectos/libros-iva');
  await expect(page.locator('[data-project="libros-iva"] .project-link').first()).toHaveAttribute('href', 'https://estudio-contable-ten.vercel.app/demo');
  await expect(page.locator('[data-project="libros-iva"] .project-technologies li')).toHaveText(['−97 % de tiempo', 'Python', 'FastAPI', 'openpyxl', 'JavaScript', 'Chrome Extension (MV3)', 'Vercel', 'Claude Code · agente de IA']);
  await expect(page.getByText('Mi aporte')).toHaveCount(0);
  await expect(page.locator('[data-project="glowside"] .project-technologies li')).toHaveText(['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FullCalendar', 'Playwright', 'Claude Code · agente de IA']);
  await expect(page.locator('[data-project="glowside"] a')).toHaveCount(2);
  await expect(page.locator('[data-project="sol-fanara"] .project-link').first()).toHaveAttribute('href', 'https://solfanara.com');
  await expect(page.locator('[data-project="sol-fanara"] .project-link').first()).toHaveAttribute('target', '_blank');
  await expect(page.locator('[data-project="sol-fanara"] .project-detail-link')).toHaveAttribute('href', '/proyectos/sol-fanara');
  await expect(page.locator('[data-project="sol-fanara"] .project-technologies li')).toHaveText(['React', 'Vite', 'JavaScript', 'GSAP/ScrollTrigger', 'Supabase', 'Vercel', 'OpenAI Codex · agente de IA']);
  await expect(page.locator('[data-project="invitacion"]')).toContainText('Demo disponible');
  await expect(page.locator('[data-project="invitacion"] a')).toHaveCount(2);
  await expect(page.locator('[data-project="invitacion"] .project-technologies li')).toHaveText(['HTML', 'CSS', 'JavaScript', 'Vercel', 'Google Apps Script', 'Google Sheets', 'Google Slides', 'OpenAI Codex · agente de IA']);
  await expect(page.locator('.gallery-heading > p')).toHaveCount(0);
  await expect(page.locator('.section-heading > p')).toHaveCount(0);
  await expect(page.locator('.portrait-note')).toHaveText('Curiosidad para aprender, tecnología para crear.');
  await expect(page.getByRole('heading', { name: 'Un poco sobre mí', exact: true })).toHaveCount(1);
  await expect(page.getByRole('link', { name: /Contactame/ })).toHaveAttribute('href', '#contacto');
  expect(await page.locator('.site-header').evaluate((element) => getComputedStyle(element).backgroundColor)).toBe('rgb(233, 164, 191)');
  expect(await page.locator('.wordmark').evaluate((element) => getComputedStyle(element).fontFamily)).toContain('Manrope');
  expect(await page.evaluate(() => document.fonts.check('600 32px Manrope'))).toBe(true);
  await expect(page.locator('a[href="https://github.com/meligigena"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://www.linkedin.com/in/melina-gigena-560828338/"]').first()).toBeVisible();
  await expect(page.locator('.contact-email')).toHaveAttribute('href', 'https://mail.google.com/mail/u/0/?fs=1&to=melinag1510@gmail.com&tf=cm');
  await expect(page.locator('.contact-email')).toHaveAttribute('target', '_blank');
  await expect(page.locator('.contact-email')).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(page.locator('a[href*="/cvs/"]')).toHaveCount(0);
  const portrait = await page.locator('.portrait-composition').evaluate((element) => {
    const frame = element.querySelector('.portrait-frame');
    const star = element.querySelector('.portrait-spark');
    const matrix = new DOMMatrix(getComputedStyle(frame).transform);
    return {
      noteBelowFrame: element.querySelector('.portrait-note').getBoundingClientRect().top >= frame.getBoundingClientRect().bottom,
      straight: matrix.b === 0 && matrix.c === 0 && matrix.is2D,
      starInFront: Number(getComputedStyle(star).zIndex) > 0,
    };
  });
  expect(portrait).toEqual({ noteBelowFrame: true, straight: true, starInFront: true });
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'Contacto.', exact: true })).toBeVisible();
  await expect(page.locator('.contact-content > .section-kicker')).toHaveCount(0);
  await expect(page.getByText('El próximo paso puede empezar acá', { exact: true })).toHaveCount(0);
  await expect(page.locator('.contact-spark')).toBeVisible();
  await expect(page.locator('.channel-whatsapp')).toHaveAttribute('href', /^https:\/\/wa\.me\/5493516185589\?text=/);
  await expect(page.locator('.copy-email, .contact-address')).toHaveCount(0);
  await expect(page.locator('.contact-channels .channel')).toHaveText(['Email', 'WhatsApp', 'LinkedIn', 'GitHub']);
  const linkedin = page.locator('.channel-linkedin');
  if (await page.evaluate(() => matchMedia('(hover: hover)').matches)) {
    await linkedin.hover();
    await expect(linkedin).toHaveCSS('background-color', 'rgb(10, 102, 194)');
  }
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
  expect(missing).toEqual([]);
  expect(await page.evaluate(() => [...document.images].filter((img) => (img.loading !== 'lazy' && !img.complete) || (img.complete && img.naturalWidth === 0)).map((img) => img.src))).toEqual([]);
});

test('contact opens a new Gmail tab with the exact composition parameters', async ({ page, context }) => {
  await context.route('https://mail.google.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Gmail navigation test</title>' }));
  await ready(page);
  const newTab = page.waitForEvent('popup');
  await page.locator('.contact-email').click();
  const popup = await newTab;
  await expect(popup).toHaveURL('https://mail.google.com/mail/u/0/?fs=1&to=melinag1510@gmail.com&tf=cm');
  expect(Object.fromEntries(new URL(popup.url()).searchParams)).toEqual({ fs: '1', to: 'melinag1510@gmail.com', tf: 'cm' });
  await popup.close();
});

test('skills open as an accordion from the keyboard and show no projects', async ({ page }) => {
  await ready(page);
  const area = page.locator('.skill-area').filter({ hasText: 'Bases de datos' });
  const summary = area.locator('summary');
  await summary.focus();
  await expect(summary).toBeFocused();
  expect(await summary.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe('none');
  await page.keyboard.press('Enter');
  await expect(area).toHaveAttribute('open', '');
  await expect(area.getByText('Supabase', { exact: true })).toBeVisible();
  await expect(area.getByRole('button')).toHaveCount(0);
  await page.keyboard.press('Enter');
  await expect(area).not.toHaveAttribute('open', '');
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
});

test('header links travel through the page to their section', async ({ page }) => {
  await ready(page);
  const toggle = page.locator('.menu-toggle');
  if (await toggle.isVisible()) await toggle.click();
  const positions = [];
  const watch = page.evaluate(() => new Promise((resolve) => {
    const seen = [];
    const sample = () => { seen.push(scrollY); if (seen.length < 40) requestAnimationFrame(sample); else resolve(seen); };
    requestAnimationFrame(sample);
  }));
  await page.locator('#site-menu').getByRole('link', { name: 'Certificados' }).click();
  positions.push(...await watch);
  const steps = new Set(positions.map(Math.round));
  expect(steps.size).toBeGreaterThan(5);
  await expect(page.getByRole('heading', { name: 'Aprender para construir.' })).toBeInViewport();
  await expect.poll(() => page.locator('#certificados').evaluate((element) => Math.abs(element.getBoundingClientRect().top - parseFloat(getComputedStyle(element).scrollMarginTop)))).toBeLessThanOrEqual(2);
  await expect(page).toHaveURL(/#certificados$/);
});

test('desktop carousel moves left, centers both endpoints and reverses on scroll up', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Desktop pinning is tested at 1440 × 900.');
  await ready(page);
  const section = page.locator('#proyectos');
  await expect(section).toHaveAttribute('data-mode', 'pinned');
  const range = await galleryRange(page);
  expect(range.distance).toBeGreaterThan(0);
  expect(range.distance).toBeLessThan(720 * await page.locator('.project-card').count());
  const first = page.locator('[data-project="glowside"]');
  const last = page.locator('[data-project="pretty-odd"]');
  const trackX = () => page.locator('.projects-track').evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).m41);

  await page.evaluate((y) => window.scrollTo(0, y), range.start);
  await expect.poll(async () => Math.abs((await cardState(first)).center - (await cardState(first)).viewport / 2)).toBeLessThanOrEqual(2);
  const initial = await cardState(first);
  expect(initial.left).toBeGreaterThanOrEqual(0);
  expect(initial.scale).toBeGreaterThanOrEqual(1.08);
  const initialLast = await cardState(last);
  expect(initialLast.left).toBeGreaterThan(initial.right);
  expect(initialLast.scale).toBeLessThan(0.95);
  await expect(first.getByRole('link', { name: 'Ver demo' })).toBeVisible();
  await page.screenshot({ path: 'output/playwright/carousel-desktop-start.png' });
  const samples = [];
  let previousX = await trackX();
  for (const progress of [0.6, 0.88]) {
    await page.evaluate(async (y) => {
      window.scrollTo(0, y);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }, range.start + range.distance * progress);
    const entering = await cardState(last);
    expect(entering.left).toBeGreaterThan((await cardState(first)).right);
    expect(entering.opacity).toBe(1);
    expect(entering.center).toBeLessThan(initialLast.center - 100);
    expect((await cardState(first)).center).toBeLessThan(initial.center - 100);
    expect(await trackX()).toBeLessThan(previousX - 100);
    previousX = await trackX();
    samples.push(entering);
    expect(await section.evaluate((element) => Math.abs(element.getBoundingClientRect().top))).toBeLessThanOrEqual(1);
  }
  expect(samples[1].center).toBeLessThan(samples[0].center);
  expect(samples[1].scale).toBeGreaterThan(samples[0].scale);
  await page.evaluate((y) => window.scrollTo(0, y), range.start + range.distance);
  await expect.poll(async () => Math.abs((await cardState(last)).center - (await cardState(last)).viewport / 2)).toBeLessThanOrEqual(2);
  const completed = await cardState(last);
  expect(completed.scale).toBeGreaterThanOrEqual(1.08);
  expect(completed.left).toBeGreaterThanOrEqual(0);
  expect(completed.right).toBeLessThanOrEqual(completed.viewport);
  expect(completed.top).toBeLessThan(samples[0].top - 20);
  expect(completed.top).toBeGreaterThanOrEqual(85);
  expect(completed.bottom).toBeLessThan(completed.height - 40);
  expect((await cardState(first)).scale).toBeLessThan(initial.scale - 0.15);
  await expect(last.getByRole('heading')).toBeVisible();
  await page.screenshot({ path: 'output/playwright/carousel-desktop-complete.png' });
  await page.evaluate((y) => window.scrollTo(0, y), range.start + range.distance * 0.6);
  await expect.poll(async () => Math.abs((await cardState(last)).center - samples[0].center)).toBeLessThanOrEqual(2);
  await page.evaluate((y) => window.scrollTo(0, y), range.start);
  await expect.poll(async () => Math.abs((await cardState(first)).center - initial.center)).toBeLessThanOrEqual(2);
  expect((await cardState(first)).scale).toBeGreaterThanOrEqual(1.08);
  await page.locator('.gallery-skip').click();
  await expect(page.getByRole('heading', { name: 'Aprender para construir.' })).toBeInViewport();
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await expect(page.locator('.contact-email')).toBeInViewport();
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
});

test('clicking a visible project link preserves the current scroll sequence', async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Pinned navigation is a desktop interaction.');
  await context.route('https://solfanara.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Project navigation test</title>' }));
  await ready(page);
  const range = await galleryRange(page);
  await page.evaluate((y) => window.scrollTo(0, y), range.start);
  const opening = page.locator('[data-project="glowside"]');
  await expect.poll(async () => Math.abs((await cardState(opening)).center - (await cardState(opening)).viewport / 2)).toBeLessThanOrEqual(2);
  for (const id of ['libros-iva', 'tickets-ti']) {
    await page.getByRole('button', { name: 'Proyecto siguiente' }).click();
    const card = page.locator(`[data-project="${id}"]`);
    await expect.poll(async () => Math.abs((await cardState(card)).center - (await cardState(card)).viewport / 2)).toBeLessThanOrEqual(2);
  }
  await page.getByRole('button', { name: 'Proyecto siguiente' }).click();
  const first = page.locator('[data-project="sol-fanara"]');
  await expect.poll(async () => Math.abs((await cardState(first)).center - (await cardState(first)).viewport / 2)).toBeLessThanOrEqual(2);
  const initialY = await page.evaluate(() => scrollY);
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Ver proyecto', exact: true }).click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL('https://solfanara.com/');
  await expect(page.locator('.project-counter')).toHaveText('4 de 6');
  expect(await page.evaluate(() => scrollY)).toBe(initialY);
  await popup.close();
});

test('keyboard controls and sideways swipes', async ({ page }, testInfo) => {
  await ready(page);
  const next = page.getByRole('button', { name: 'Proyecto siguiente' });
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-counter')).toHaveText('2 de 6');
  const middle = page.locator('[data-project="libros-iva"]');
  await expect.poll(async () => Math.abs((await cardState(middle)).center - (await cardState(middle)).viewport / 2)).toBeLessThanOrEqual(2);
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-counter')).toHaveText('3 de 6');
  const third = page.locator('[data-project="tickets-ti"]');
  await expect.poll(async () => Math.abs((await cardState(third)).center - (await cardState(third)).viewport / 2)).toBeLessThanOrEqual(2);
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-counter')).toHaveText('4 de 6');
  const fourth = page.locator('[data-project="sol-fanara"]');
  await expect.poll(async () => Math.abs((await cardState(fourth)).center - (await cardState(fourth)).viewport / 2)).toBeLessThanOrEqual(2);
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-counter')).toHaveText('5 de 6');
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-counter')).toHaveText('6 de 6');
  const last = page.locator('[data-project="pretty-odd"]');
  await expect.poll(async () => Math.abs((await cardState(last)).center - (await cardState(last)).viewport / 2)).toBeLessThanOrEqual(2);
  if (testInfo.project.name === 'desktop') expect((await cardState(last)).scale).toBeGreaterThanOrEqual(1.08);
  const previous = page.getByRole('button', { name: 'Proyecto anterior' });
  for (const position of [5, 4]) {
    await previous.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.project-counter')).toHaveText(`${position} de 6`);
  }
  const software = page.getByRole('button', { name: 'Desarrollo de software', exact: true });
  if (testInfo.project.name === 'mobile') {
    // The filters stay at hand while browsing: tap one without going back up.
    const fourthAgain = page.locator('[data-project="sol-fanara"]');
    await expect.poll(async () => Math.abs((await cardState(fourthAgain)).center - (await cardState(fourthAgain)).viewport / 2)).toBeLessThanOrEqual(2);
    await page.waitForTimeout(700);
    await expect(software).toBeInViewport({ ratio: 1 });
    const box = await software.boundingBox();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  } else await software.click();
  await expect(software).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.project-card')).toHaveCount(5);
  if (testInfo.project.name === 'mobile') {
    await expect(page.locator('.project-counter')).toHaveText('1 de 5');
    await page.evaluate((y) => window.scrollTo(0, y), (await stickyRange(page)).start + 20);
    await touchSwipe(page, { x: 320, y: 400 }, { x: -220, y: 0 });
    await expect(page.locator('.project-counter')).toHaveText('2 de 5');
    const second = page.locator('.project-card').nth(1);
    await expect.poll(async () => Math.abs((await cardState(second)).center - (await cardState(second)).viewport / 2)).toBeLessThanOrEqual(2);
  }
  await page.locator('.gallery-skip').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('.certificate-preview').first()).toBeFocused();
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
});

test('reduced motion preserves all content and actions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', 'reduced');
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  for (const card of await page.locator('.project-card').all()) {
    await card.scrollIntoViewIfNeeded();
    expect((await cardState(card)).scale).toBe(1);
    await expect(card.getByRole('heading')).toBeVisible();
  }
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await expect(page.locator('.contact-email')).toBeVisible();
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
});

test('viewport changes rebuild and clean up the gallery', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Breakpoint switching is tested once.');
  await ready(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', 'sticky');
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', 'native');
  await expect.poll(() => page.locator('.projects-track').evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).m41)).toBe(0);
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', 'pinned');
  await expect(page.locator('.pin-spacer')).toHaveCount(1);
  const range = await galleryRange(page);
  await page.evaluate((y) => window.scrollTo(0, y), range.start + range.distance);
  const last = page.locator('[data-project="pretty-odd"]');
  await expect.poll(async () => Math.abs((await cardState(last)).center - (await cardState(last)).viewport / 2)).toBeLessThanOrEqual(2);
  expect((await cardState(last)).scale).toBeGreaterThanOrEqual(1.08);
});

test('the final project stays centered before pinning ends and then releases', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Pinning is a desktop interaction.');
  await ready(page);
  const range = await galleryRange(page);
  await page.evaluate((y) => window.scrollTo(0, y), range.start + range.distance - 140);
  const last = page.locator('[data-project="pretty-odd"]');
  await expect.poll(async () => Math.abs((await cardState(last)).center - (await cardState(last)).viewport / 2)).toBeLessThanOrEqual(2);
  const state = await cardState(last);
  expect(state.left).toBeGreaterThanOrEqual(0);
  expect(state.scale).toBeGreaterThanOrEqual(1.08);
  expect(await page.locator('#proyectos').evaluate((element) => Math.abs(element.getBoundingClientRect().top))).toBeLessThanOrEqual(1);
  await page.evaluate((y) => window.scrollTo(0, y), range.start + range.distance + 80);
  await expect.poll(() => page.locator('#proyectos').evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(-60);
});

test('project filters preserve focus and remove obsolete pinning', async ({ page }) => {
  await ready(page);
  const all = page.getByRole('button', { name: 'Todos', exact: true });
  const data = page.getByRole('button', { name: 'Análisis de datos', exact: true });
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await data.focus();
  const filterTop = (await data.boundingBox()).y;
  await page.keyboard.press('Enter');
  await expect(data).toBeFocused();
  await expect(data).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.project-card')).toHaveCount(1);
  await expect(page.locator('[data-project="tickets-ti"] .project-detail-link')).toHaveAttribute('href', '/proyectos/tickets-ti');
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', /native|reduced/);
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  expect(Math.abs((await data.boundingBox()).y - filterTop)).toBeLessThanOrEqual(2);
  await all.click();
  await expect(page.locator('.project-card')).toHaveCount(6);
  await expect(page.locator('.project-counter')).toHaveText('1 de 6');
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
});

test('phones and tablets browse every project with vertical scroll before the next section', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'desktop', 'Desktop pinning has its own tests.');
  await ready(page);
  await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', 'sticky');
  const { start, distance } = await stickyRange(page);
  const step = distance / 5.5;
  const header = (await page.locator('.site-header').boundingBox()).height;
  for (const index of [0, 1, 2, 3, 4, 5, 2, 0]) {
    await page.evaluate((y) => window.scrollTo(0, y), start + index * step + 4);
    await expect(page.locator('.project-counter')).toHaveText(`${index + 1} de 6`);
    const card = page.locator('.project-card').nth(index);
    await expect.poll(async () => Math.abs((await cardState(card)).center - (await cardState(card)).viewport / 2)).toBeLessThanOrEqual(2);
    const state = await cardState(card);
    const filters = await page.locator('.project-filters').boundingBox();
    expect(filters.y).toBeGreaterThanOrEqual(header - 1);
    expect(state.top).toBeGreaterThanOrEqual(filters.y + filters.height);
    expect(state.bottom).toBeLessThanOrEqual((await page.locator('.gallery-controls').boundingBox()).y);
    expect(await card.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
    expect(await page.locator('#certificados').evaluate((element) => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(state.height);
  }
  await page.evaluate((y) => window.scrollTo(0, y), start + distance + 300);
  await expect(page.locator('#certificados')).toBeInViewport();
  await expect.poll(() => overflow(page)).toBeLessThanOrEqual(1);
});

test('a vertical swipe advances one project and settles it in the center', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Touch gestures are tested on the phone.');
  await ready(page);
  const { start } = await stickyRange(page);
  await page.evaluate((y) => window.scrollTo(0, y), start + 80);
  for (const index of [1, 2]) {
    await touchSwipe(page, { x: 195, y: 650 }, { x: 0, y: -400 });
    await expect(page.locator('.project-counter')).toHaveText(`${index + 1} de 6`);
    const card = page.locator('.project-card').nth(index);
    await expect.poll(async () => Math.abs((await cardState(card)).center - (await cardState(card)).viewport / 2)).toBeLessThanOrEqual(2);
    await page.waitForTimeout(600);
  }
});

test('rotating the phone keeps the project on screen', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Rotation is tested on the phone.');
  await ready(page);
  const { start, distance } = await stickyRange(page);
  await page.evaluate((y) => window.scrollTo(0, y), start + 2 * distance / 5.5);
  await expect(page.locator('.project-counter')).toHaveText('3 de 6');
  await page.waitForTimeout(500);
  for (const [size, mode] of [[{ width: 844, height: 390 }, 'native'], [{ width: 390, height: 844 }, 'sticky']]) {
    await page.setViewportSize(size);
    await expect(page.locator('#proyectos')).toHaveAttribute('data-mode', mode);
    await expect(page.locator('.project-counter')).toHaveText('3 de 6');
    await expect(page.locator('.project-card').nth(2)).toBeInViewport();
    await page.waitForTimeout(500);
  }
});

test('reaching the arrows with the keyboard does not skip projects', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'desktop', 'The sticky gallery is for phones and tablets.');
  await ready(page);
  await page.keyboard.press('Tab');
  await page.getByRole('button', { name: 'Proyecto siguiente' }).focus();
  await page.waitForTimeout(700);
  await expect(page.locator('.project-counter')).toHaveText('1 de 6');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1200);
  await expect(page.locator('.project-counter')).toHaveText('2 de 6');
});
