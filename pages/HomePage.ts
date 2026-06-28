import { Page, Locator } from "@playwright/test";
export class HomePage {

  page: Page;
  productLink: Locator;
  cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productLink = this.page.locator("a[href='/products']");
    this.cartLink = this.page.locator("//li//a[@href='/view_cart']");
  }

  async navigateToProducts() {
    await this.productLink.click();
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

}