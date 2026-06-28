import { Page, Locator } from "@playwright/test";
import { parsePrice } from "../utils/helpers";

export class CartPage {

  page: Page;
  productList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList = this.page.locator(".cart_description a");
  }

  getProductRow(productName: string): Locator {
    return this.page.locator(`//a[text()='${productName}']//ancestor::tr`);
  }

  async getProductsInCart(): Promise<string[]> {
    const products = await this.productList.allTextContents();
    return products.map(product => product.trim());
  }

  async getProductPrice(productName: string): Promise<number> {
    const priceText = await this.getProductRow(productName).locator("//td[@class='cart_price']").textContent();
    console.log(`Price text for ${productName}: ${priceText?.trim()}`);
    if (!priceText) {
      throw new Error("Price not found");
    }
    return parsePrice(priceText);
  }

  async getProductQuantity(productName: string): Promise<number> {
    const quantityText = await this.getProductRow(productName).locator("//td[@class='cart_quantity']").textContent();
    console.log(`Quantity text for ${productName}: ${quantityText?.trim()}`);
    if (!quantityText) {
      throw new Error("Quantity not found");
    }
    return parseInt(quantityText.trim());
  }

  async getProductTotal(productName: string): Promise<number> {
    const totalText = await this.getProductRow(productName).locator("//td[@class='cart_total']").textContent();
    console.log(`Total text for ${productName}: ${totalText?.trim()}`);
    if (!totalText) {
      throw new Error("Total price not found");
    }
    return parsePrice(totalText);
  }

}