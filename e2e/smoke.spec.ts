import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('foundation shell renders in English and Telugu', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Everyone is studying.');
  await expect(page.getByText('Sample screen')).toBeVisible();

  await page.goto('/te');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('అందరూ చదువుతున్నారు.');
});

test('design workbench renders every component state', async ({ page }) => {
  await page.goto('/en/design');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Component workbench');
  await expect(page.getByText('blur(16px) saturate(140%) · 1px border')).toBeVisible();
  await expect(page.getByText('Nothing here yet')).toBeVisible();
});

test('capture local design snapshots for light/dark and en/te', async ({ page }) => {
  await page.goto('/en/design');
  await page.screenshot({ path: 'test-results/design-en-light.png', fullPage: true });

  await page.getByRole('button', { name: /Dark/ }).click();
  await page.screenshot({ path: 'test-results/design-en-dark.png', fullPage: true });

  await page.goto('/te/design');
  await page.screenshot({ path: 'test-results/design-te-dark.png', fullPage: true });
});

test('health endpoint answers with a validated payload', async ({ request }) => {
  const response = await request.get('/api/health?verbose=1');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({ status: 'ok', locales: ['en', 'te', 'hi'] });
});

test('no critical or serious axe violations on key pages', async ({ page }) => {
  for (const path of ['/en', '/en/design']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const severe = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );
    expect(severe, `${path}: ${severe.map((item) => item.id).join(', ')}`).toEqual([]);
  }
});
