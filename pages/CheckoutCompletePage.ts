import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Checkout Complete Page Object Model
 * Contains all elements and actions for the order completion page
 */
export class CheckoutCompletePage extends BasePage {
  // Locators
  readonly pageTitle: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;
  readonly ponyExpressImage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.ponyExpressImage = page.locator('.pony_express');
  }

  /**
   * Check if checkout complete page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return await this.completeHeader.isVisible();
  }

  /**
   * Get the title of the page
   */
  async getPageTitle(): Promise<string> {
    return await this.pageTitle.textContent() || '';
  }

  /**
   * Get success header message
   */
  async getCompleteHeader(): Promise<string> {
    return await this.completeHeader.textContent() || '';
  }

  /**
   * Get success message text
   */
  async getCompleteText(): Promise<string> {
    return await this.completeText.textContent() || '';
  }

  /**
   * Check if success image is visible
   */
  async isSuccessImageVisible(): Promise<boolean> {
    return await this.ponyExpressImage.isVisible();
  }

  /**
   * Click back home button to return to inventory
   */
  async clickBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  /**
   * Verify order is successfully completed
   */
  async verifyOrderComplete(): Promise<boolean> {
    const headerVisible = await this.completeHeader.isVisible();
    const imageVisible = await this.isSuccessImageVisible();
    const header = await this.getCompleteHeader();
    
    return headerVisible && imageVisible && header.includes('Thank you for your order');
  }
}

