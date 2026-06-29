import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';

test.describe('Sauce Demo Inventory Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }, testInfo) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectInventoryLoaded();

    await testInfo.attach('login-complete', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Inventory page loads with products', async () => {
    await inventoryPage.expectProductsVisible(1);
  });

  test('Get all product names', async ({ page }, testInfo) => {
    const names = await inventoryPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names).toContain('Sauce Labs Backpack');

    await testInfo.attach('inventory-products', {
      body: JSON.stringify({ productNames: names }, null, 2),
      contentType: 'application/json',
    });
  });

  test('Get all product prices', async () => {
    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBeGreaterThan(0);
    prices.forEach(price => {
      expect(price).toMatch(/\$\d+\.\d{2}/);
    });
  });

  test('Add multiple products to cart', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
    
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(3);
  });

  test('Sort products by name (A to Z)', async ({ page }, testInfo) => {
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getProductNames();
    const sortedNames = [...names].sort();
    
    expect(names).toEqual(sortedNames);

    await testInfo.attach('sorted-az', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Sort products by name (Z to A)', async ({ page }, testInfo) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getProductNames();
    const sortedNames = [...names].sort().reverse();
    
    expect(names).toEqual(sortedNames);

    await testInfo.attach('sorted-za', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Sort products by price (Low to High)', async ({ page }, testInfo) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getProductPrices();
    const priceNumbers = prices.map(p => parseFloat(p.replace('$', '')));
    const sortedPrices = [...priceNumbers].sort((a, b) => a - b);
    
    expect(priceNumbers).toEqual(sortedPrices);

    await testInfo.attach('sorted-lohi', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Sort products by price (High to Low)', async ({ page }, testInfo) => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getProductPrices();
    const priceNumbers = prices.map(p => parseFloat(p.replace('$', '')));
    const sortedPrices = [...priceNumbers].sort((a, b) => b - a);
    
    expect(priceNumbers).toEqual(sortedPrices);

    await testInfo.attach('sorted-hilo', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });

  test('Navigate to cart', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    
    expect(page.url()).toContain('/cart.html');
  });

  test('Logout successfully', async ({ page }) => {
    await inventoryPage.logout();
    
    expect(page.url()).toContain('/');
    // Back at login page
  });
});
