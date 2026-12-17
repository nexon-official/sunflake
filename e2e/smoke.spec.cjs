const { test, expect } = require('@playwright/test');

const baseURL = process.env.GRAFANA_URL || 'http://127.0.0.1:3000';

test.use({ baseURL, screenshot: 'only-on-failure' });

test('Grafana home shows the welcome message', async ({ page, request }) => {
  test.setTimeout(90000);
  await expect
    .poll(async () => {
      const response = await request.get('/api/health', { timeout: 3000 }).catch(() => null);
      return response?.ok();
    }, { timeout: 60000 })
    .toBe(true);

  await page.goto('/');
  await expect(page.getByText('Welcome to Grafana').first()).toBeVisible({ timeout: 15000 });
});
