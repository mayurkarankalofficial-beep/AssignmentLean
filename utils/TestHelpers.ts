import { Page } from '@playwright/test';

/**
 * Test Helper Utilities
 * Common helper functions used across tests
 */

export class TestHelpers {
  /**
   * Wait for a specific amount of time
   * @param ms - Milliseconds to wait
   */
  static async wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Take a full page screenshot
   * @param page - Playwright page object
   * @param filename - Name for the screenshot file
   */
  static async takeScreenshot(page: Page, filename: string): Promise<void> {
    await page.screenshot({
      path: `screenshots/${filename}.png`,
      fullPage: true
    });
  }

  /**
   * Get current timestamp in readable format
   */
  static getTimestamp(): string {
    const now = new Date();
    return now.toISOString().replace(/:/g, '-').split('.')[0];
  }

  /**
   * Format price string to number
   * @param price - Price string (e.g., "$29.99")
   */
  static priceToNumber(price: string): number {
    return parseFloat(price.replace('$', ''));
  }

  /**
   * Calculate total from price array
   * @param prices - Array of price strings
   */
  static calculateTotal(prices: string[]): number {
    return prices.reduce((sum, price) => {
      return sum + this.priceToNumber(price);
    }, 0);
  }

  /**
   * Generate unique test ID
   */
  static generateTestId(): string {
    return `test-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Log test step with timestamp
   * @param message - Message to log
   */
  static logStep(message: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${message}`);
  }

  /**
   * Create delay between actions (for demo purposes)
   * @param ms - Milliseconds to delay
   */
  static async delay(ms: number = 1000): Promise<void> {
    await this.wait(ms);
  }

  /**
   * Retry an action multiple times
   * @param action - Function to retry
   * @param maxAttempts - Maximum number of attempts
   * @param delayMs - Delay between attempts
   */
  static async retry<T>(
    action: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: Error | undefined;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await action();
      } catch (error) {
        lastError = error as Error;
        if (attempt < maxAttempts) {
          this.logStep(`Attempt ${attempt} failed, retrying in ${delayMs}ms...`);
          await this.delay(delayMs);
        }
      }
    }
    
    throw lastError || new Error('Retry failed');
  }

  /**
   * Validate email format
   * @param email - Email to validate
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate ZIP code format (US)
   * @param zipCode - ZIP code to validate
   */
  static isValidZipCode(zipCode: string): boolean {
    const zipRegex = /^\d{5}(-\d{4})?$/;
    return zipRegex.test(zipCode);
  }

  /**
   * Get random element from array
   * @param array - Array to select from
   */
  static getRandomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  /**
   * Shuffle array
   * @param array - Array to shuffle
   */
  static shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

