import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly appLogo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="user-name"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[type="submit"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.appLogo = page.locator('.login_logo');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
    await expect(this.appLogo).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectErrorMessage(message: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }

  async isLoggedIn() {
    // Check if redirected to inventory page
    return this.page.url().includes('/inventory.html');
  }

  async clearInputs() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }
}
