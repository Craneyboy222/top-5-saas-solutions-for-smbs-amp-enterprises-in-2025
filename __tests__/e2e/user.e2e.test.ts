import { test, expect } from '@playwright/test';

test.describe('User End-to-End Tests', () => {
  test('User can search SaaS solutions', async ({ page }) => {
    await page.goto('/');
    await page.fill('#search', 'CRM');
    await page.click('#searchButton');
    await expect(page.locator('.saas-solution')).toHaveCount(5);
  });

  test('User can view SaaS solution details', async ({ page }) => {
    await page.goto('/saas/1');
    await expect(page.locator('h1')).toHaveText('CRM Solution');
  });

  test('User can add a review', async ({ page }) => {
    await page.goto('/saas/1');
    await page.fill('#review', 'Great tool!');
    await page.selectOption('#rating', '5');
    await page.click('#submitReview');
    await expect(page.locator('.review')).toContainText('Great tool!');
  });

  test('User can compare SaaS solutions', async ({ page }) => {
    await page.goto('/compare');
    await page.check('#compare-1');
    await page.check('#compare-2');
    await page.click('#compareButton');
    await expect(page.locator('.comparison-result')).toHaveCount(2);
  });
});