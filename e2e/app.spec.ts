import { expect, test } from '@playwright/test';

test('visits the WhereDrobe home page', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Hello, Fashion Lover!' })
  ).toBeVisible();

  await expect(
    page.getByText('Dress smart...Rethink fashion!!', {
      exact: true
    })
  ).toBeVisible();
});