import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly checkoutContainer: Locator;
  readonly orderSummary: Locator;
  readonly finishButton: Locator;
  readonly successMessage: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.checkoutContainer = page.locator('.checkout_container');
    this.orderSummary = page.locator('.summary_info');
    this.finishButton = page.locator('[data-test="finish"]');
    this.successMessage = page.locator('.complete-header');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async startCheckout() {
    await this.page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await expect(this.checkoutContainer).toBeVisible();
  }

  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueCheckout() {
    await this.continueButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectErrorMessage(message: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }

  async completeCheckout(firstName: string, lastName: string, postalCode: string) {
    await this.fillCheckoutInfo(firstName, lastName, postalCode);
    await this.continueCheckout();
    // Now on overview page
    await expect(this.orderSummary).toBeVisible();
    await this.finishButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectCheckoutComplete() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText('Thank you for your order');
  }

  async goBackHome() {
    await this.backHomeButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async cancelCheckout() {
    await this.cancelButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getOrderSummaryText(): Promise<string> {
    return await this.orderSummary.innerText();
  }

  async expectCheckoutLoaded() {
    await expect(this.checkoutContainer).toBeVisible();
  }
}
