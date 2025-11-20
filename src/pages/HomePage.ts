import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    readonly signupLoginButton: Locator;
    readonly productsButton: Locator;
    readonly contactUsButton: Locator;

    constructor(page: Page) {
        super(page);
        this.signupLoginButton = page.getByRole('link', { name: 'Signup / Login' });
        this.productsButton = page.getByRole('link', { name: 'Products' });
        this.contactUsButton = page.getByRole('link', { name: 'Contact Us' });
    }

    async clickSignupLogin() {
        await this.signupLoginButton.click();
    }

    async clickProducts() {
        await this.productsButton.click();
    }

    async clickContactUs() {
        await this.contactUsButton.click();
    }
}
