import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'newuser');
    await page.fill('#email', 'newuser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'existinguser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can logout', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('#logout');
    await expect(page).toHaveURL('/login');
  });
});