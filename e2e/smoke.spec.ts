import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const publicPaths = [
  '/',
  '/design',
  '/exams',
  '/exams/tg-eapcet',
  '/subjects',
  '/subjects/physics',
  '/practice',
  '/tests',
  '/tests/demo-physics-01',
  '/courses',
  '/courses/tg-foundation',
  '/notes/sample',
  '/pricing',
  '/faq',
  '/about',
  '/roadmap',
  '/contact',
  '/privacy',
  '/terms',
];

test('home renders the English-only experience', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Everyone is studying.');
  await expect(page.getByText('Sample screen')).toBeVisible();
  await expect(
    page.getByText('English interface · No payment needed to try the demo'),
  ).toBeVisible();
  await expect(
    page.locator(
      'a[href="/en"], a[href="/te"], a[href="/hi"], a[href^="/en/"], a[href^="/te/"], a[href^="/hi/"]',
    ),
  ).toHaveCount(0);
  await expect(page.getByText('అందరూ చదువుతున్నారు.')).toHaveCount(0);
});

test('design workbench renders every component state', async ({ page }) => {
  await page.goto('/design');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Component workbench');
  await expect(page.getByText('blur(16px) saturate(140%) · 1px border')).toBeVisible();
  await expect(page.getByText('Nothing here yet')).toBeVisible();
  await expect(
    page.locator('main').getByRole('button', { name: /Theme: Switch to (light|dark)/ }),
  ).toBeVisible();
});

test('all public routes render without a locale prefix', async ({ page }) => {
  test.setTimeout(120_000);
  for (const path of publicPaths) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  }
});

test('practice lab records an answer and shows an explanation', async ({ page }) => {
  await page.goto('/practice/physics');
  await page.getByRole('button', { name: /Zero/ }).click();
  await expect(page.getByText('Correct', { exact: true })).toBeVisible();
  await expect(page.getByText(/Acceleration is the rate of change of velocity/)).toBeVisible();
});

test('demo test can be completed and reviewed', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/tests/demo-physics-01');
  await page.getByRole('link', { name: 'Start demo test' }).click();

  const main = page.locator('main');
  await main.getByRole('button', { name: /Zero/ }).click();
  await main.getByRole('button', { name: 'Next', exact: true }).click();
  await main.getByRole('button', { name: /F = m × a/ }).click();
  await main.getByRole('button', { name: 'Next', exact: true }).click();
  await main.getByRole('button', { name: /Displacement in the direction of the force/ }).click();
  await main.getByRole('button', { name: 'Submit test' }).click();

  await expect(page).toHaveURL(/\/results\//, { timeout: 20_000 });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Attempt review');
  await expect(page.getByText('Question by question')).toBeVisible();
});

test('demo checkout creates a local order without payment', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/checkout?plan=plus');
  await expect(page.getByText('No card is requested and no payment is taken.')).toBeVisible();
  await page.getByRole('button', { name: 'Complete demo checkout' }).click();
  await expect(page).toHaveURL(/\/orders/, { timeout: 30_000 });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Demo orders');
  await expect(page.getByText('Demo complete')).toBeVisible();
});

test('captures local design snapshots in dark and light themes', async ({ page }) => {
  await page.goto('/design');
  await expect(
    page.locator('main').getByRole('button', { name: 'Theme: Switch to light' }),
  ).toBeVisible();
  await page.screenshot({ path: 'test-results/design-dark.png', fullPage: true });

  await page.locator('main').getByRole('button', { name: 'Theme: Switch to light' }).click();
  await expect(
    page.locator('main').getByRole('button', { name: 'Theme: Switch to dark' }),
  ).toBeVisible();
  await page.screenshot({ path: 'test-results/design-light.png', fullPage: true });
});

test('health endpoint answers with a validated local-demo payload', async ({ request }) => {
  const response = await request.get('/api/health?verbose=1');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({
    status: 'ok',
    service: 'lasa-academy',
    locale: 'en',
    mode: 'local-demo',
  });
});

test('no critical or serious axe violations on key pages', async ({ page }) => {
  test.setTimeout(120_000);
  for (const path of ['/', '/design', '/exams', '/tests', '/contact']) {
    await page.goto(path);
    await page.getByRole('heading', { level: 1 }).first().waitFor();
    await page.waitForTimeout(1000);
    const results = await new AxeBuilder({ page }).analyze();
    const severe = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );
    expect(severe, `${path}: ${severe.map((item) => item.id).join(', ')}`).toEqual([]);
  }
});

test('reduced-motion users still see the home content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Everyone is studying.');
});
