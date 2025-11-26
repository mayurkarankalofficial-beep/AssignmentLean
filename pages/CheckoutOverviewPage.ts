import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Checkout Overview Page Object Model (Step Two)
 * Contains all elements and actions for the checkout overview page
 */
export class CheckoutOverviewPage extends BasePage {
  // Locators
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.paymentInfo = page.locator('.summary_value_label').first();
    this.shippingInfo = page.locator('.summary_value_label').nth(1);
  }

  /**
   * Check if checkout overview page is loaded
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
   * Get number of items in overview
   */
  async getItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Get all product names in overview
   */
  async getProductNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.getItemCount();
    
    for (let i = 0; i < count; i++) {
      const name = await this.cartItems.nth(i).locator('.inventory_item_name').textContent();
      if (name) names.push(name);
    }
    
    return names;
  }

  /**
   * Get subtotal amount
   */
  async getSubtotal(): Promise<string> {
    const text = await this.subtotalLabel.textContent();
    return text?.replace('Item total: $', '') || '';
  }

  /**
   * Get tax amount
   */
  async getTax(): Promise<string> {
    const text = await this.taxLabel.textContent();
    return text?.replace('Tax: $', '') || '';
  }

  /**
   * Get total amount
   */
  async getTotal(): Promise<string> {
    const text = await this.totalLabel.textContent();
    return text?.replace('Total: $', '') || '';
  }

  /**
   * Get payment information
   */
  async getPaymentInfo(): Promise<string> {
    return await this.paymentInfo.textContent() || '';
  }

  /**
   * Get shipping information
   */
  async getShippingInfo(): Promise<string> {
    return await this.shippingInfo.textContent() || '';
  }

  /**
   * Click finish button to complete the order
   */
  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }

  /**
   * Cancel and return to inventory
   */
  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Verify products in overview match expected products
   * @param expectedProducts - Array of expected product names
   */
  async verifyProducts(expectedProducts: string[]): Promise<boolean> {
    const overviewProducts = await this.getProductNames();
    
    if (overviewProducts.length !== expectedProducts.length) {
      return false;
    }
    
    for (const product of expectedProducts) {
      if (!overviewProducts.includes(product)) {
        return false;
      }
    }
    
    return true;
  }
}

