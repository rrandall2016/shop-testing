import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;
  readonly productItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryContainer = page.locator('.inventory_container');
    this.productItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
    await expect(this.inventoryContainer).toBeVisible();
  }

  async expectInventoryLoaded() {
    await expect(this.inventoryContainer).toBeVisible();
    await expect(this.productItems.first()).toBeVisible();
  }

  async getProductNames(): Promise<string[]> {
    await expect(this.productItems).toBeDefined();
    const items = await this.productItems.all();
    const names: string[] = [];
    for (const item of items) {
      const name = await item.locator('.inventory_item_name').innerText();
      names.push(name);
    }
    return names;
  }

  async getProductPrices(): Promise<string[]> {
    const items = await this.productItems.all();
    const prices: string[] = [];
    for (const item of items) {
      const price = await item.locator('.inventory_item_price').innerText();
      prices.push(price);
    }
    return prices;
  }

  async addProductToCart(productName: string) {
    const product = this.productItems.filter({
      has: this.page.locator(`.inventory_item_name:has-text("${productName}")`),
    });
    await product.locator('button:has-text("Add to cart")').first().click();
  }

  async getCartItemCount(): Promise<number> {
    try {
      const badge = await this.cartBadge.innerText();
      return parseInt(badge, 10);
    } catch {
      return 0;
    }
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async sortBy(sortOption: string) {
    await this.sortDropdown.selectOption(sortOption);
    await this.page.waitForLoadState('networkidle');
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectProductsVisible(count: number) {
    const items = await this.productItems.all();
    expect(items.length).toBeGreaterThanOrEqual(count);
  }
}
