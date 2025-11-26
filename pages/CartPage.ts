import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Cart Page Object Model
 * Contains all elements and actions for the shopping cart page
 */
export class CartPage extends BasePage {
  // Locators
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('button').filter({ hasText: 'Remove' });
  }

  /**
   * Check if cart page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return await this.pageTitle.isVisible();
  }

  /**
   * Get the title of the page
   */
  async getPageTitle(): Promise<string> {
    return await this.pageTitle.textContent() || '';
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Get all product names in cart
   */
  async getCartProductNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.getCartItemCount();
    
    for (let i = 0; i < count; i++) {
      const name = await this.cartItems.nth(i).locator('.inventory_item_name').textContent();
      if (name) names.push(name);
    }
    
    return names;
  }

  /**
   * Get all product prices in cart
   */
  async getCartProductPrices(): Promise<string[]> {
    const prices: string[] = [];
    const count = await this.getCartItemCount();
    
    for (let i = 0; i < count; i++) {
      const price = await this.cartItems.nth(i).locator('.inventory_item_price').textContent();
      if (price) prices.push(price);
    }
    
    return prices;
  }

  /**
   * Remove product from cart by name
   * @param productName - Name of the product to remove
   */
  async removeProductByName(productName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: productName });
    await item.locator('button').filter({ hasText: 'Remove' }).click();
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Continue shopping (go back to inventory)
   */
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Verify specific products are in cart
   * @param expectedProducts - Array of expected product names
   */
  async verifyProductsInCart(expectedProducts: string[]): Promise<boolean> {
    const cartProducts = await this.getCartProductNames();
    
    for (const product of expectedProducts) {
      if (!cartProducts.includes(product)) {
        return false;
      }
    }
    
    return true;
  }
}

