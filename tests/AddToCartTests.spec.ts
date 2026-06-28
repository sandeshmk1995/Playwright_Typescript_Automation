import { test, expect } from '../fixtures/baseTest';
import { products } from '../test-data/products';

const expectedProducts = [products.blue_top, products.men_tshirt];


test.describe('Add to Cart Tests', () => {

  test('Verify products added to cart', { tag: ['@regression', '@cart'] }, async ({ loginApp,homePage, productPage, cartPage }) => {
    await homePage.navigateToProducts();
    const price1 = await productPage.getPriceOfProduct(products.blue_top);
    const price2 = await productPage.getPriceOfProduct(products.men_tshirt);
    await productPage.addProductToCart(products.blue_top);
    await productPage.continueShopping();
    await productPage.addProductToCart(products.men_tshirt);
    await productPage.continueShopping();
    await homePage.navigateToCart();

    const actualProductsInCart = await cartPage.getProductsInCart();
    const actualPrice1 = await cartPage.getProductPrice(products.blue_top);
    const actualPrice2 = await cartPage.getProductPrice(products.men_tshirt);
    const actualQuantity1 = await cartPage.getProductQuantity(products.blue_top);
    const actualQuantity2 = await cartPage.getProductQuantity(products.men_tshirt);
    const actualTotal1 = await cartPage.getProductTotal(products.blue_top);
    const actualTotal2 = await cartPage.getProductTotal(products.men_tshirt);

    expect(actualProductsInCart).toEqual(expectedProducts);
    expect(actualPrice1).toBe(parseInt(price1!.replace("Rs. ", "")));
    expect(actualPrice2).toBe(parseInt(price2!.replace("Rs. ", "")));
    expect(actualTotal1).toBe(actualPrice1 * actualQuantity1);
    expect(actualTotal2).toBe(actualPrice2 * actualQuantity2);
  });

});