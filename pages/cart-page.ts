import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartContainer: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemQuantities: Locator;
  readonly cartItemPrices: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly removeButtons: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartContainer = page.locator('[data-test="cart-contents-container"]');
    this.cartItems = page.locator('.cart_item');  // Use class selector to get only actual items
    this.cartItemNames = page.locator('.cart_item_label > a > div');
    this.cartItemQuantities = page.locator('.cart_quantity');
    this.cartItemPrices = page.locator('.inventory_item_price');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('button[data-test^="remove"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/cart.html');
    await expect(this.cartContainer).toBeVisible();
  }

  async expectCartEmpty() {
    const items = await this.cartItems.all();
    expect(items.length).toBe(0);
  }

  async expectCartItemCount(count: number) {
    const items = await this.cartItems.all();
    expect(items.length).toBe(count);
  }

  async getCartItemNames(): Promise<string[]> {
    const items = await this.cartItems.all();
    const names: string[] = [];
    for (const item of items) {
      const name = await item.locator('.cart_item_label > a > div').innerText();
      names.push(name);
    }
    return names;
  }

  async removeItemFromCart(itemIndex: number) {
    const removeButtons = await this.removeButtons.all();
    if (removeButtons[itemIndex]) {
      await removeButtons[itemIndex].click();
      await this.page.waitForLoadState('networkidle');
    }
  }

  async removeItemByName(productName: string) {
    const item = this.cartItems.filter({
      has: this.page.locator(`.cart_item_label:has-text("${productName}")`),
    });
    await item.locator('button[data-test^="remove-"]').click();
    await this.page.waitForLoadState('networkidle');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getCartItemQuantity(itemIndex: number): Promise<string> {
    const quantities = await this.cartItemQuantities.all();
    return await quantities[itemIndex].innerText();
  }
}
