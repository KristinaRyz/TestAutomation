import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { ProductsPage } from '../src/pages/ProductsPage';

test.describe('Product Tests', () => {
    test('Test Case 9: Search Product', async ({ page }) => {
        const homePage = new HomePage(page);
        const productsPage = new ProductsPage(page);

        await homePage.navigateTo('/');
        await expect(page).toHaveTitle(/Automation Exercise/);

        await homePage.clickProducts();
        await expect(page).toHaveTitle(/Automation Exercise - All Products/);

        await productsPage.searchProduct('Dress');
        await expect(productsPage.searchedProductsHeader).toBeVisible();

        // Verify at least one product is visible
        await expect(productsPage.productList.first()).toBeVisible();

        // Verify all visible products contain the search term (case-insensitive check logic if needed, 
        // but for now just checking visibility of results)
        const count = await productsPage.productList.count();
        expect(count).toBeGreaterThan(0);
    });
});
