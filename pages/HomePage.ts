// pages/HomePage.ts
 
import { Page, Locator } from '@playwright/test';
 
export class HomePage {

  readonly page: Page;
 
  // Locator

  readonly welcomeMessage: Locator;
 
  // Constructor

  constructor(page: Page) {

    this.page = page;
 
    this.welcomeMessage = page.locator(

      "//h1[contains(text(),'Accounts Overview')]"

    );

  }
 
  // Action

  async getWelcomeMessage(): Promise<string | null> {

    return await this.welcomeMessage.textContent();

  }

}
 