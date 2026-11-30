import { test, expect } from '@playwright/test';

test('all four original PDFs can be opened and downloaded', async ({ page, request }) => {
  await page.goto('/#certificados');
  await expect(page.locator('.certificate-card')).toHaveCount(4);
  const previewHeights = await page.locator('.certificate-preview').evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height));
  expect(Math.max(...previewHeights) - Math.min(...previewHeights)).toBeLessThanOrEqual(2);
  await expect(page.locator('.certificate-card').last()).toContainText('Constancia de resultados');
  for (const certificate of await page.locator('.certificate-card').all()) {
    const href = await certificate.getByRole('link', { name: /Descargar/ }).getAttribute('href');
    const response = await request.get(href);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('application/pdf');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    await expect(certificate.getByRole('link', { name: /Descargar/ })).toHaveAttribute('href', href);
  }
  // The preview opens an in-page viewer with arrow navigation and a link to the PDF.
  const firstPreview = page.locator('.certificate-preview').first();
  await firstPreview.click();
  const viewer = page.getByRole('dialog', { name: 'Curso Completo de Codex' });
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole('link', { name: /Abrir PDF/ })).toHaveAttribute('target', '_blank');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('dialog', { name: 'AWS Cloud Practitioner Essentials' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(firstPreview).toBeFocused();
  const downloadLink = page.getByRole('link', { name: 'Descargar Curso Completo de Codex', exact: true });
  await expect(downloadLink).toHaveAttribute('download', 'Melina-Gigena-Codex.pdf');
  const downloadResponse = await request.get(await downloadLink.getAttribute('href'));
  // A filename supplied by the HTTP response takes precedence over the HTML hint.
  const responseFilename = downloadResponse.headers()['content-disposition']?.match(/filename="([^"]+)"/)?.[1];
  const expectedFilename = responseFilename || await downloadLink.getAttribute('download');
  const downloadEvent = page.waitForEvent('download');
  await downloadLink.click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe(expectedFilename);
  expect(await download.failure()).toBeNull();
});
