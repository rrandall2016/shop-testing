import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';

test.describe('Sauce Demo Checkout & Cart Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Login and navigate to inventory
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectInventoryLoaded();
  });

  // ========== CART TESTS ==========

  test('Cart is empty on first visit', async () => {
    await cartPage.goto();
    await cartPage.expectCartEmpty();
  });

  test('Add single item to cart and verify in cart page', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    
    await cartPage.expectCartItemCount(1);
    const names = await cartPage.getCartItemNames();
    expect(names).toContain('Sauce Labs Backpack');
  });

  test('Add multiple items to cart', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
    
    await inventoryPage.goToCart();
    
    await cartPage.expectCartItemCount(3);
    const names = await cartPage.getCartItemNames();
    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
    expect(names).toContain('Sauce Labs Bolt T-Shirt');
  });

  test('Remove item from cart', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    
    await inventoryPage.goToCart();
    await cartPage.expectCartItemCount(2);
    
    await cartPage.removeItemByName('Sauce Labs Backpack');
    await cartPage.expectCartItemCount(1);
    
    const names = await cartPage.getCartItemNames();
    expect(names).not.toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
  });

  test('Continue shopping from cart', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    
    await cartPage.continueShopping();
    
    expect(page.url()).toContain('/inventory.html');
  });

  // ========== CHECKOUT TESTS ==========

  test('Complete full checkout flow', async ({ page }, testInfo) => {
    // Add items to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    
    await inventoryPage.goToCart();
    await cartPage.expectCartItemCount(2);

    await testInfo.attach('cart-step', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });

    // Proceed to checkout
    await cartPage.proceedToCheckout();
    //await checkoutPage.expectCheckoutLoaded();

    // Fill checkout info
    await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();

    await testInfo.attach('overview-step', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });

    // Verify order summary shows items
    const summary = await checkoutPage.getOrderSummaryText();
    expect(summary).toBeTruthy();

    // Complete order
    await checkoutPage.finishButton.click();
    await checkoutPage.expectCheckoutComplete();

    await testInfo.attach('completion-step', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Checkout with first name only', async ({ page }, testInfo) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo('John', '', '12345');
    await checkoutPage.continueCheckout();
    
    await checkoutPage.expectErrorMessage('Last Name is required');

    await testInfo.attach('error-last-name', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Checkout with last name only', async ({ page }, testInfo) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo('', 'Doe', '12345');
    await checkoutPage.continueCheckout();
    
    await checkoutPage.expectErrorMessage('First Name is required');

    await testInfo.attach('error-first-name', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Checkout without postal code', async ({ page }, testInfo) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo('John', 'Doe', '');
    await checkoutPage.continueCheckout();
    
    await checkoutPage.expectErrorMessage('Postal Code is required');

    await testInfo.attach('error-postal-code', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Cancel checkout returns to cart', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.cancelCheckout();

    expect(page.url()).toContain('/cart.html');
  });

  test('Return to home after order completion', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.completeCheckout('Jane', 'Smith', '54321');
    await checkoutPage.expectCheckoutComplete();

    await checkoutPage.goBackHome();

    expect(page.url()).toContain('/inventory.html');
  });

  test('Checkout with special characters in name', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutInfo("O'Brien", "O'Connor", '12345');
    await checkoutPage.continueCheckout();
    // Should not error and proceed to overview
    await expect(checkoutPage.orderSummary).toBeVisible();
  });

});

// Helper method extension for checkout page
import { CheckoutPage as CP } from '../pages/checkout-page';

declare global {
  namespace PlaywrightTest {
    interface Page {
      checkoutPage?: CP;
    }
  }
}

// Create extension for CheckoutPage to include expectCheckoutLoaded
declare module '../pages/checkout-page' {
  interface CheckoutPage {
    expectCheckoutLoaded(): Promise<void>;
  }
}

CheckoutPage.prototype.expectCheckoutLoaded = async function(this: CheckoutPage) {
  await expect(this.checkoutContainer).toBeVisible();
};
