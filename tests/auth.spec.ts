import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { LoginPage } from '../src/pages/LoginPage';
import { RegistrationPage } from '../src/pages/RegistrationPage';

test.describe('Authentication Tests', () => {
    test('Test Case 1: Register User', async ({ page }) => {
        const homePage = new HomePage(page);
        const loginPage = new LoginPage(page);
        const registrationPage = new RegistrationPage(page);

        await homePage.navigateTo('/');
        await expect(page).toHaveTitle(/Automation Exercise/);
        await homePage.clickSignupLogin();

        await expect(loginPage.signupForm).toBeVisible();
        const uniqueEmail = `test${Date.now()}@example.com`;
        await loginPage.signup('Test User', uniqueEmail);

        await expect(page.getByText('Enter Account Information')).toBeVisible();
        await registrationPage.fillAccountDetails('password123');
        await registrationPage.fillAddressDetails(
            'Test',
            'User',
            '123 Test St',
            'NY',
            'New York',
            '10001',
            '1234567890'
        );
        await registrationPage.clickCreateAccount();

        await expect(registrationPage.accountCreatedHeader).toBeVisible();
        await registrationPage.clickContinue();
        await expect(page.getByText('Logged in as Test User')).toBeVisible();

        // Cleanup
        await page.getByRole('link', { name: 'Delete Account' }).click();
        await expect(page.getByText('Account Deleted!')).toBeVisible();
    });

    test('Test Case 2: Login User with correct email and password', async ({ page }) => {
        // Note: This test assumes a user already exists. 
        // For a completely isolated test, we should register a user first or use API to create one.
        // For this exercise, we'll register a user first to ensure the test is self-contained.

        const homePage = new HomePage(page);
        const loginPage = new LoginPage(page);
        const registrationPage = new RegistrationPage(page);

        // Pre-requisite: Create a user
        await homePage.navigateTo('/');
        await homePage.clickSignupLogin();
        const uniqueEmail = `login${Date.now()}@example.com`;
        await loginPage.signup('Login User', uniqueEmail);
        await registrationPage.fillAccountDetails('password123');
        await registrationPage.fillAddressDetails('Login', 'User', '123 St', 'NY', 'NY', '10001', '1234567890');
        await registrationPage.clickCreateAccount();
        await registrationPage.clickContinue();
        await page.getByRole('link', { name: 'Logout' }).click();

        // Test Steps
        await expect(page).toHaveTitle(/Automation Exercise - Signup \/ Login/);
        await loginPage.login(uniqueEmail, 'password123');
        await expect(page.getByText('Logged in as Login User')).toBeVisible();

        // Cleanup
        await page.getByRole('link', { name: 'Delete Account' }).click();
        await expect(page.getByText('Account Deleted!')).toBeVisible();
    });
});
