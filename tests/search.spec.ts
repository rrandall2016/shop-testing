import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search-page';

test.describe('Sauce Demo Shopify Search Tests', () => {

  test('Search for a valid product and see results', async ({ page }, testInfo) => {
    const search = new SearchPage(page);

    await search.goto();
    await search.searchFor('fail on purpose');

    await search.expectResultsVisible();
    await testInfo.attach('search-results', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });

    const titles = await search.getResultTitles();
    expect(titles.length).toBeGreaterThan(0);
  });

  test('Search for a product that does not exist', async ({ page }) => {
    const search = new SearchPage(page);

    await search.goto();
    await search.searchFor('xyz123notreal');

    await search.expectNoResults();
  });

  test('Search input should be visible and enabled', async ({ page }) => {
    const search = new SearchPage(page);

    await search.goto();

    await expect(search.searchInput).toBeVisible();
    await expect(search.searchInput).toBeEnabled();
  });

  test('Search should update results when searching twice', async ({ page }) => {
    const search = new SearchPage(page);

    await search.goto();

    await search.searchFor('shirt');
    const firstResults = await search.getResultTitles();

    await search.searchFor('jacket');
    const secondResults = await search.getResultTitles();

    expect(firstResults).not.toEqual(secondResults);
  });

});
