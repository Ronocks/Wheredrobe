import { expect, test } from '@playwright/test';

test('visits the WhereDrobe home page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('ion-content')).toContainText('Welcome to WhereDrobe');
});