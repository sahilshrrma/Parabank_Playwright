 import { Page, Locator } from '@playwright/test';
 
export class LoginPage {
  readonly page: Page;
 
  // Locators
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
 
  // Constructor
  constructor(page: Page) {
    this.page = page;
 
    this.usernameField = page.locator('[name="username"]');
    this.passwordField = page.locator('[name="password"]');
    this.loginButton = page.locator("input[value='Log In']");
    this.errorMessage = page.locator('.error');
  }
 
  // Methods
  async enterUsername(username: string) {
    await this.usernameField.fill(username);
  }
 
  async enterPassword(password: string) {
    await this.passwordField.fill(password);
  }
 
  async clickLogin() {
    await this.loginButton.click();
  }
 
  async getErrorMessage(): Promise<string | null> {
    return await this.errorMessage.textContent();
  }
 
  // Convenient method
  async loginToParabank(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}