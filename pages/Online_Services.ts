import { Page, Locator } from '@playwright/test';
 
export class OnlineServices {
  readonly page: Page;
 
  // Locators
  readonly billPay: Locator;
  readonly accountHistory: Locator;
  readonly transferFunds: Locator;
  readonly readMore: Locator;
 
  // Constructor
  constructor(page: Page) {
    this.page = page;
 
    this.billPay = page.locator("//a[text()='Bill Pay']");
 
    this.accountHistory = page.locator(
      "//a[text()='Account History']"
    );
 
    this.transferFunds =
      page.locator('a').filter({ hasText: 'Transfer Funds' }).first();
 
    this.readMore = page.locator(
      "//a[contains(@href,'services')]"
    );
  }
 
  // Actions
  async bill() {
    await this.billPay.click();
  }
 
  async account() {
    await this.accountHistory.click();
  }
 
  async transfer() {
    await this.transferFunds.click();
  }
 
  // Convenient Method
  async convenient() {
    await this.bill();
    await this.page.goBack();
 
    await this.account();
    await this.page.goBack();
 
    await this.transfer();
    await this.page.goBack();
 
  }
}