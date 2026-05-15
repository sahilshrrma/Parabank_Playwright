// pages/LatestNews.ts
 
import { Page, Locator } from '@playwright/test';
 
export class LatestNews {
  readonly page: Page;
 
  // Locators
  readonly news1: Locator;
  readonly news2: Locator;
  readonly news3: Locator;
  readonly readMore: Locator;
 
  readonly news1Msg: Locator;
  readonly news2Msg: Locator;
  readonly news3Msg: Locator;
  readonly readMoreMsg: Locator;
 
  // Constructor
  constructor(page: Page) {
    this.page = page;
 
    this.news1 = page.locator(
      "//a[text()='ParaBank Is Now Re-Opened']"
    );
 
    this.news2 = page.locator(
      "//a[text()='New! Online Bill Pay']"
    );
 
    this.news3 = page.locator(
      "//a[text()='New! Online Account Transfers']"
    );
 
    this.readMore = page.locator("//a[@href='news.htm']")
 
    this.news1Msg = page.locator(
      "//h1[@class='title' and text()='ParaBank News']"
    );
 
    this.news2Msg = page.locator(
      "//h1[@class='title' and text()='ParaBank News']"
    );
 
    this.news3Msg = page.locator(
      "//h1[@class='title' and text()='ParaBank News']"
    );
 
    this.readMoreMsg = page.locator(
      "//h1[@class='title' and text()='ParaBank News']"
    );
  }
 
  // Actions
  async readNews1() {
    await this.news1.click();
  }
 
  async readNews1Msg(): Promise<string | null> {
    return await this.news1Msg.textContent();
  }
 
  async readNews2() {
    await this.news2.click();
  }
 
  async readNews2Msg(): Promise<string | null> {
    return await this.news2Msg.textContent();
  }
 
  async readNews3() {
    await this.news3.click();
  }
 
  async readNews3Msg(): Promise<string | null> {
    return await this.news3Msg.textContent();
  }
 
  async read() {
    await this.readMore.click();
  }
 
  async readMoreMsg1(): Promise<string | null> {
    return await this.readMoreMsg.textContent();
  }
 
  // Convenient Method
  async convenient() {
    await this.readNews1();
    await this.readNews1Msg();
 
    await this.page.goBack();
 
    await this.readNews2();
    await this.readNews2Msg();
 
    await this.page.goBack();
 
    await this.readNews3();
    await this.readNews3Msg();
 
    await this.page.goBack();
 
    await this.read();
  }
}