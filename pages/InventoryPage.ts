import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Product interface to represent product details
 */
export interface Product {
  name: string;
  price: string;
  description: string;
}

/**
 * Inventory Page Object Model
 * Contains all elements and actions for the products/inventory page
 */
export class InventoryPage extends BasePage {
  // Locators
  readonly pageTitle: Locator;
  readonly shoppingCartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.inventoryItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
  }

  /**
   * Check if inventory page is loaded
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
   * Get total number of products displayed
   */
  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    const productNames: string[] = [];
    const count = await this.getProductCount();
    
    for (let i = 0; i < count; i++) {
      const name = await this.inventoryItems.nth(i).locator('.inventory_item_name').textContent();
      if (name) productNames.push(name);
    }
    
    return productNames;
  }

  /**
   * Select random products and add them to cart
   * @param numberOfItems - Number of random items to select
   * @returns Array of selected product names
   */
  async addRandomProductsToCart(numberOfItems: number): Promise<string[]> {
    const totalProducts = await this.getProductCount();
    
    if (numberOfItems > totalProducts) {
      throw new Error(`Requested ${numberOfItems} items but only ${totalProducts} available`);
    }

    // Generate random unique indices
    const randomIndices = this.getRandomUniqueNumbers(0, totalProducts - 1, numberOfItems);
    const selectedProducts: string[] = [];

    for (const index of randomIndices) {
      const item = this.inventoryItems.nth(index);
      const productName = await item.locator('.inventory_item_name').textContent();
      const addToCartButton = item.locator('button').filter({ hasText: 'Add to cart' });
      
      await addToCartButton.click();
      
      if (productName) {
        selectedProducts.push(productName);
        console.log(`Added product: ${productName}`);
      }
    }

    return selectedProducts;
  }

  /**
   * Add specific product to cart by name
   * @param productName - Name of the product to add
   */
  async addProductToCartByName(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    const addButton = product.locator('button').filter({ hasText: 'Add to cart' });
    await addButton.click();
  }

  /**
   * Remove product from cart by name
   * @param productName - Name of the product to remove
   */
  async removeProductFromCartByName(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    const removeButton = product.locator('button').filter({ hasText: 'Remove' });
    await removeButton.click();
  }

  /**
   * Get cart item count from badge
   */
  async getCartItemCount(): Promise<number> {
    const isVisible = await this.shoppingCartBadge.isVisible();
    if (!isVisible) return 0;
    
    const text = await this.shoppingCartBadge.textContent();
    return parseInt(text || '0');
  }

  /**
   * Click on shopping cart icon to navigate to cart page
   */
  async goToCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  /**
   * Generate random unique numbers within a range
   * @param min - Minimum value (inclusive)
   * @param max - Maximum value (inclusive)
   * @param count - Number of unique random numbers to generate
   */
  private getRandomUniqueNumbers(min: number, max: number, count: number): number[] {
    const numbers: number[] = [];
    const available = Array.from({ length: max - min + 1 }, (_, i) => min + i);
    
    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * available.length);
      numbers.push(available[randomIndex]);
      available.splice(randomIndex, 1);
    }
    
    return numbers;
  }

  /**
   * Get product details by index
   * @param index - Product index
   */
  async getProductDetails(index: number): Promise<Product> {
    const item = this.inventoryItems.nth(index);
    const name = await item.locator('.inventory_item_name').textContent() || '';
    const price = await item.locator('.inventory_item_price').textContent() || '';
    const description = await item.locator('.inventory_item_desc').textContent() || '';
    
    return { name, price, description };
  }
}

