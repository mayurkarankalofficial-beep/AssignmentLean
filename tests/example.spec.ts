import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

/**
 * Additional Test Suite: Demonstrating various test scenarios
 */
test.describe('Sauce Labs Demo - Additional Scenarios', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  const credentials = {
    username: 'standard_user',
    password: 'secret_sauce',
  };

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login(credentials.username, credentials.password);
  });

  test('should display all products on inventory page', async () => {
    // Assert: Verify page is loaded
    const isLoaded = await inventoryPage.isLoaded();
    expect(isLoaded).toBe(true);

    // Assert: Verify products are displayed
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    // Get all product names
    const productNames = await inventoryPage.getAllProductNames();
    console.log(`Total products: ${productCount}`);
    console.log(`Product names: ${productNames.join(', ')}`);

    // Assert: Verify each product has a name
    productNames.forEach(name => {
      expect(name).toBeTruthy();
    });
  });

  test('should add and remove items from cart', async () => {
    // Add 2 random items
    const selectedProducts = await inventoryPage.addRandomProductsToCart(2);
    
    // Assert: Cart count is correct
    let cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(2);

    // Go to cart
    await inventoryPage.goToCart();
    
    // Assert: Products are in cart
    const cartProducts = await cartPage.getCartProductNames();
    expect(cartProducts).toHaveLength(2);

    // Remove first item
    await cartPage.removeProductByName(selectedProducts[0]);
    
    // Assert: Cart count decreased
    const remainingCount = await cartPage.getCartItemCount();
    expect(remainingCount).toBe(1);

    // Assert: Only second product remains
    const remainingProducts = await cartPage.getCartProductNames();
    expect(remainingProducts).toContain(selectedProducts[1]);
    expect(remainingProducts).not.toContain(selectedProducts[0]);
    
    console.log('Add and remove items test passed');
  });

  test('should continue shopping from cart page', async () => {
    // Add items to cart
    await inventoryPage.addRandomProductsToCart(1);
    await inventoryPage.goToCart();

    // Continue shopping
    await cartPage.continueShopping();

    // Assert: Back on inventory page
    const pageTitle = await inventoryPage.getPageTitle();
    expect(pageTitle).toBe('Products');

    // Assert: Cart still has items
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(1);
    
    console.log('Continue shopping test passed');
  });

  test('should retrieve product details correctly', async () => {
    // Get details of first product
    const productDetails = await inventoryPage.getProductDetails(0);

    // Assert: All product fields are populated
    expect(productDetails.name).toBeTruthy();
    expect(productDetails.price).toBeTruthy();
    expect(productDetails.description).toBeTruthy();

    console.log('Product details:', productDetails);
    
    // Assert: Price format is correct (starts with $)
    expect(productDetails.price).toMatch(/^\$/);
  });
});

