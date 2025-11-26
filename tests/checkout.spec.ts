import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

/**
 * Test Suite: Complete Checkout Flow
 * Description: Tests the end-to-end checkout process for purchasing 3 random items
 */
test.describe('Sauce Labs Demo - Complete Checkout Flow', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let checkoutOverviewPage: CheckoutOverviewPage;
  let checkoutCompletePage: CheckoutCompletePage;

  // Test data
  const credentials = {
    username: 'standard_user',
    password: 'secret_sauce',
  };

  const checkoutInfo = {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  };

  const numberOfItemsToPurchase = 3;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    checkoutCompletePage = new CheckoutCompletePage(page);

    // Navigate to the application
    await loginPage.navigate();
  });

  test('should successfully complete checkout with 3 random items', async () => {
    // Step 1: Login
    await test.step('Login to the application', async () => {
      await loginPage.login(credentials.username, credentials.password);
      
      // Assert: Verify successful login by checking inventory page is loaded
      await expect(inventoryPage.pageTitle).toBeVisible();
      const pageTitle = await inventoryPage.getPageTitle();
      expect(pageTitle).toBe('Products');
      
      console.log('Login successful');
    });

    // Step 2: Select and add random products to cart
    let selectedProducts: string[] = [];
    await test.step('Select 3 random products and add to cart', async () => {
      // Get initial product count
      const productCount = await inventoryPage.getProductCount();
      console.log(`Total products available: ${productCount}`);
      
      // Assert: Verify we have enough products
      expect(productCount).toBeGreaterThanOrEqual(numberOfItemsToPurchase);
      
      // Add random products to cart
      selectedProducts = await inventoryPage.addRandomProductsToCart(numberOfItemsToPurchase);
      
      // Assert: Verify correct number of products selected
      expect(selectedProducts).toHaveLength(numberOfItemsToPurchase);
      console.log(`Selected products: ${selectedProducts.join(', ')}`);
      
      // Assert: Verify cart badge shows correct count
      const cartCount = await inventoryPage.getCartItemCount();
      expect(cartCount).toBe(numberOfItemsToPurchase);
      
      console.log(`Successfully added ${numberOfItemsToPurchase} items to cart`);
    });

    // Step 3: Navigate to cart and verify items
    await test.step('Navigate to cart and verify selected items', async () => {
      await inventoryPage.goToCart();
      
      // Assert: Verify cart page is loaded
      await expect(cartPage.pageTitle).toBeVisible();
      const cartTitle = await cartPage.getPageTitle();
      expect(cartTitle).toBe('Your Cart');
      
      // Assert: Verify cart contains correct number of items
      const cartItemCount = await cartPage.getCartItemCount();
      expect(cartItemCount).toBe(numberOfItemsToPurchase);
      
      // Assert: Verify all selected products are in the cart
      const cartProducts = await cartPage.getCartProductNames();
      for (const product of selectedProducts) {
        expect(cartProducts).toContain(product);
      }
      
      console.log('Cart verification successful - all products present');
    });

    // Step 4: Proceed to checkout
    await test.step('Proceed to checkout information page', async () => {
      await cartPage.proceedToCheckout();
      
      // Assert: Verify checkout page is loaded
      await expect(checkoutPage.pageTitle).toBeVisible();
      const checkoutTitle = await checkoutPage.getPageTitle();
      expect(checkoutTitle).toBe('Checkout: Your Information');
      
      console.log('Navigated to checkout page');
    });

    // Step 5: Fill checkout information
    await test.step('Fill checkout information and continue', async () => {
      await checkoutPage.completeCheckoutInformation(checkoutInfo);
      
      // Assert: Verify checkout overview page is loaded
      await expect(checkoutOverviewPage.pageTitle).toBeVisible();
      const overviewTitle = await checkoutOverviewPage.getPageTitle();
      expect(overviewTitle).toBe('Checkout: Overview');
      
      console.log('Checkout information filled successfully');
    });

    // Step 6: Review order on overview page
    await test.step('Verify order details on overview page', async () => {
      // Assert: Verify all products are present in overview
      const overviewProducts = await checkoutOverviewPage.getProductNames();
      expect(overviewProducts).toHaveLength(numberOfItemsToPurchase);
      
      for (const product of selectedProducts) {
        expect(overviewProducts).toContain(product);
      }
      
      // Assert: Verify pricing information is displayed
      const subtotal = await checkoutOverviewPage.getSubtotal();
      const tax = await checkoutOverviewPage.getTax();
      const total = await checkoutOverviewPage.getTotal();
      
      expect(subtotal).toBeTruthy();
      expect(tax).toBeTruthy();
      expect(total).toBeTruthy();
      
      console.log(`Order summary - Subtotal: $${subtotal}, Tax: $${tax}, Total: $${total}`);
      
      // Assert: Verify payment and shipping info is displayed
      const paymentInfo = await checkoutOverviewPage.getPaymentInfo();
      const shippingInfo = await checkoutOverviewPage.getShippingInfo();
      
      expect(paymentInfo).toBeTruthy();
      expect(shippingInfo).toBeTruthy();
      
      console.log('Order details verified on overview page');
    });

    // Step 7: Complete the order
    await test.step('Complete the order', async () => {
      await checkoutOverviewPage.clickFinish();
      
      // Assert: Verify checkout complete page is loaded
      await expect(checkoutCompletePage.completeHeader).toBeVisible();
      
      // Assert: Verify success message
      const completeHeader = await checkoutCompletePage.getCompleteHeader();
      expect(completeHeader).toContain('Thank you for your order');
      
      // Assert: Verify success description
      const completeText = await checkoutCompletePage.getCompleteText();
      expect(completeText).toBeTruthy();
      
      // Assert: Verify success image is displayed
      const imageVisible = await checkoutCompletePage.isSuccessImageVisible();
      expect(imageVisible).toBe(true);
      
      // Assert: Verify overall order completion
      const orderComplete = await checkoutCompletePage.verifyOrderComplete();
      expect(orderComplete).toBe(true);
      
      console.log('Order completed successfully!');
    });

    // Step 8: Return to home page
    await test.step('Navigate back to home page', async () => {
      await checkoutCompletePage.clickBackHome();
      
      // Assert: Verify we're back on the products page
      await expect(inventoryPage.pageTitle).toBeVisible();
      const pageTitle = await inventoryPage.getPageTitle();
      expect(pageTitle).toBe('Products');
      
      console.log('Successfully returned to home page');
    });
  });

  test('should verify cart is empty after successful checkout', async () => {
    // Complete a full checkout flow
    await loginPage.login(credentials.username, credentials.password);
    await inventoryPage.addRandomProductsToCart(numberOfItemsToPurchase);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.completeCheckoutInformation(checkoutInfo);
    await checkoutOverviewPage.clickFinish();
    await checkoutCompletePage.clickBackHome();

    // Assert: Verify cart is empty after checkout
    await inventoryPage.goToCart();
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(0);
    
    console.log('Cart is empty after successful checkout - verified');
  });
});

