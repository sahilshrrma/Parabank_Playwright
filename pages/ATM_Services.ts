// pages/AtmServices.ts
 
import { Page, Locator } from '@playwright/test';
 
export class AtmServices {
  readonly page: Page;
 
  // Locators
  readonly withDrawFunds: Locator;
  readonly transferFunds: Locator;
  readonly checkBalance: Locator;
  readonly deposit: Locator;
 
  // Constructor
  constructor(page: Page) {
    this.page = page;
 
    this.withDrawFunds = page.locator("//a[text()='Withdraw Funds']");
    this.transferFunds = page.locator('a').filter({ hasText: 'Transfer Funds' }).first()
    this.checkBalance = page.locator("//a[text()='Check Balances']");
    this.deposit = page.locator("//a[text()='Make Deposits']");
  }
 
  // Actions
  async withDraw() {
    await this.withDrawFunds.click();
  }
  
  async transfer() {
    await this.transferFunds.click();
  }
 
  async checkBal() {
    await this.checkBalance.click();
  }
 
  async deposits() {
    await this.deposit.click();
  }
 
  // Convenient Method
  async convenientMethod() {
    await this.withDraw();
    await this.page.goBack();
 
    await this.transfer();
    await this.page.goBack();
 
    await this.checkBal();
    await this.page.goBack();
 
    await this.deposits();
    await this.page.goBack();
  }
}