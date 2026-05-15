// pages/Footer.ts
 
import { Page, Locator } from '@playwright/test';

export class Footer {

  readonly page: Page;
 
  // Locators

  readonly home: Locator;

  readonly aboutUs: Locator;

  readonly services: Locator;

  readonly products: Locator;

  readonly locations: Locator;

  readonly forum: Locator;

  readonly siteMap: Locator;

  readonly contactUs: Locator;
 
  // Constructor

  constructor(page: Page) {

    this.page = page;
 
    // Corrected XPath locators

    this.home = page.locator("//a[normalize-space()='Home']")

    this.aboutUs = page.locator("(//a[text()='About Us'])[2]");

    this.services = page.locator("(//a[text()='Services'])[2]");

    this.products = page.locator("(//a[text()='Products'])[2]");

    this.locations = page.locator('a').filter({ hasText: 'Locations' }).first()

    this.forum = page.locator('a').filter({ hasText: 'Forum' }).first()

    this.siteMap = page.locator("//a[text()='Site Map']");

    this.contactUs = page.locator("//a[text()='Contact Us']");

  }
 
  // Actions

  async homeFooter() {

    await this.home.click();

  }
 
  async aboutUsFooter() {

    await this.aboutUs.click();

  }
 
  async servicesFooter() {

    await this.services.click();

  }
 
  async productsFooter() {

    await this.products.click();

  }
 
  async locationsFooter() {

    await this.locations.click();

  }
 
  async forumFooter() {

    await this.forum.click();

  }
 
  async siteMapFooter() {

    await this.siteMap.click();

  }
 
  async contactUsFooter() {

    await this.contactUs.click();

  }

}
 