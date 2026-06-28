import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { ENV } from '../config/env';

const env = (process.env.ENV || "qa") as keyof typeof ENV;; // Default to 'qa' if ENV variable is not set
const config = ENV[env];

type MyFixtures = {
  loginPage: LoginPage;
  loginApp: void;
  homePage: HomePage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({
  
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  loginApp: async({ page }, use)=>{
    const loginPage = new LoginPage(page);
    await page.goto(config.baseURL);
    await loginPage.login(config.username, config.password);
    await use();
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  }

});

export { expect } from '@playwright/test';