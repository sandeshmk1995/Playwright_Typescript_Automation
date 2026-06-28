import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ENV } from '../config/env';

let loginPage: LoginPage;
const env = (process.env.ENV || "qa") as keyof typeof ENV;; // Default to 'qa' if ENV variable is not set
const config = ENV[env];

test.describe('Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await page.goto(config.baseURL);
  });

  test('login with valid credentials', { tag: '@smoke' }, async ({ page }) => {
    await test.step('Perform login with valid credentials', async () => {
      await loginPage.login(config.username, config.password);
    });

    await test.step('Verify successful login', async () => {
      await expect(page).toHaveTitle("Automation Exercise");
    });
  });

  test('login with invalid credentials', { tag: '@smoke' }, async ({ page }) => {

    const loginPage = new LoginPage(page);
    await test.step('Perform login with invalid credentials', async () => {
      await loginPage.login("invalid@example.com", "wrongpassword");
    });

    await test.step('Verify error message is displayed', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      await expect(errorMessage).toEqual("Your email or password is incorrect!");
    });
  });

});
