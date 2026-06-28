import { Page, Locator } from "@playwright/test";
export class ProductPage {

  page: Page;
  addToCartButton: Locator;
  continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = this.page.locator("xpath=following-sibling::a");
    this.continueShoppingButton = this.page.locator("button:text('Continue Shopping')");
  }

  getProductLocator(productName: string): Locator {
    return this.page.locator(`//div[@class='productinfo text-center']//p[text()='${productName}']`);
  }

  async getPriceOfProduct(productName: string): Promise<string | null> {
    const priceLocator = this.getProductLocator(productName).locator("xpath=preceding-sibling::h2");
    return await priceLocator.textContent();
  }

  async addProductToCart(productName: string) {
    const productLocator = this.getProductLocator(productName);
    await productLocator.hover();
    await productLocator.locator("xpath=following-sibling::a").click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

}