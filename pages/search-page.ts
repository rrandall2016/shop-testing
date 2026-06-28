import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly resultsContainer: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resultsContainer = page.locator('.product-grid div');
    this.noResultsMessage = page.getByText('No results found');
  }

  async goto() {
    await this.page.goto('https://sauce-demo.myshopify.com/search');
    await expect(this.searchInput).toBeVisible();
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async expectResultsVisible() {
    await expect(this.resultsContainer.first()).toBeVisible();
  }

  async expectNoResults() {
    await expect(this.noResultsMessage).toBeVisible();
  }

  async getResultTitles() {
    return this.page.locator('.product-grid h3').allInnerTexts();
  }

}
