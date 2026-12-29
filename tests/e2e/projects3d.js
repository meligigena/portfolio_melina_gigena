import { expect } from '@playwright/test';

// What the tests of the 3D projects share between the main page and the clients version.

// Places a project at a point of its scroll: 0 is the full-screen opening, 1 the finished box.
export const place = async (page, id, progress) => {
  await page.locator(`[data-project="${id}"]`).waitFor();
  await page.evaluate(([project, at]) => {
    const section = document.querySelector(`[data-project="${project}"]`);
    const stage = section.querySelector('.p3d-fijo');
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    scrollTo({ top: scrollY + section.getBoundingClientRect().top - top + (section.offsetHeight - stage.offsetHeight) * at, behavior: 'instant' });
  }, [id, progress]);
};
export const info = '.p3d-info > *:not(.p3d-titulo)';
export const settled = (page, id) => page.locator(`[data-project="${id}"]`).evaluate((section, selector) => {
  const header = document.querySelector('.site-header').getBoundingClientRect().bottom;
  const texts = [...section.querySelectorAll(selector), section.querySelector('.p3d-titulo'), section.querySelector('.p3d-accion')];
  const onTop = (element) => { const box = element.getBoundingClientRect(); return element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)); };
  return {
    shown: [...section.querySelectorAll(selector)].every((text) => Number(getComputedStyle(text).opacity) > 0.99),
    inside: texts.every((text) => { const box = text.getBoundingClientRect(); return box.top >= header && box.bottom <= innerHeight; }),
    clickable: [...section.querySelectorAll('.p3d-acciones a, .p3d-accion')].every(onTop),
  };
}, info);

// Opens the list of projects as a visitor would: hovering the title with a mouse, or pressing it on a phone.
export const openProjects = async (page) => {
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
