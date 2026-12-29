import { test, expect } from '@playwright/test';

async function ready(page) {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#proyectos')).toBeAttached();
}

async function overflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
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
  expect(await page.locator('.p3d-proyecto').evaluateAll((items) => items.map((item) => item.dataset.project))).toEqual(['glowside', 'libros-iva', 'tickets-ti', 'sol-fanara', 'invitacion', 'pretty-odd']);
  await expect(page.locator('.journey-related')).toHaveText(['Proyecto relacionado: Glowside', 'Proyecto relacionado: Automatización libros IVA']);
  const project = (id) => page.locator(`[data-project="${id}"]`);
  await expect(project('libros-iva').locator('.p3d-enlace')).toHaveAttribute('href', '/proyectos/libros-iva');
  await expect(project('libros-iva').locator('.p3d-boton')).toHaveAttribute('href', 'https://estudio-contable-ten.vercel.app/demo');
  await expect(project('libros-iva').locator('.p3d-numero')).toContainText('−97 %');
  await expect(project('libros-iva').locator('.p3d-tecnologias li')).toHaveText(['Python', 'FastAPI', 'openpyxl', 'JavaScript', 'Chrome Extension (MV3)', 'Vercel', 'Claude Code · agente de IA']);
  await expect(project('glowside').locator('.p3d-tecnologias li')).toHaveText(['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FullCalendar', 'Playwright', 'Claude Code · agente de IA']);
  await expect(project('sol-fanara').locator('.p3d-boton')).toHaveAttribute('href', 'https://solfanara.com');
  await expect(project('sol-fanara').locator('.p3d-boton')).toHaveAttribute('target', '_blank');
  await expect(project('sol-fanara').locator('.p3d-enlace')).toHaveAttribute('href', '/proyectos/sol-fanara');
  await expect(project('sol-fanara').locator('.p3d-tecnologias li')).toHaveText(['React', 'Vite', 'JavaScript', 'GSAP/ScrollTrigger', 'Supabase', 'Vercel', 'OpenAI Codex · agente de IA']);
  await expect(project('invitacion').locator('.p3d-categoria')).toHaveText('Invitación digital · Demo disponible');
  await expect(project('invitacion').locator('a')).toHaveCount(2);
  // The reports have no separate demo: their only link is the page where they can be used.
  await expect(project('tickets-ti').locator('a')).toHaveCount(1);
  await expect(project('tickets-ti').locator('.p3d-boton')).toHaveAttribute('href', '/proyectos/tickets-ti');
  await expect(project('tickets-ti').locator('.p3d-boton')).toContainText('Explorar los reportes');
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
    // Until the ride is over: the page has moved and has been still for a while.
    let moved = 0;
    const sample = (now) => {
      if (seen.length && scrollY !== seen.at(-1)) moved = now;
      seen.push(scrollY);
      if (moved && now - moved > 500) resolve(seen); else requestAnimationFrame(sample);
    };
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
