// pages/ForgotLoginInfo.ts
 
import { Page, Locator } from '@playwright/test';
 
export class ForgotLoginInfo {

  readonly page: Page;
 
  // Locators

  readonly firstName: Locator;

  readonly lastName: Locator;

  readonly addressStreet: Locator;

  readonly addressCity: Locator;

  readonly addressState: Locator;

  readonly zipCode: Locator;

  readonly ssn: Locator;

  readonly successMessage: Locator;
 
  // Constructor

  constructor(page: Page) {

    this.page = page;
 
    this.firstName = page.locator('#firstName');

    this.lastName = page.locator('#lastName');

    this.addressStreet = page.locator('#address\\.street');

    this.addressCity = page.locator('#address\\.city');

    this.addressState = page.locator('#address\\.state');

    this.zipCode = page.locator('#address\\.zipCode');

    this.ssn = page.locator('#ssn');
 
    this.successMessage = page.locator(

      "//p[text()='Your login information was located successfully. You are now logged in. ']"

    );

  }
 
  // Actions

  async credentials(

    fName: string,

    lName: string,

    adStreet: string,

    adCity: string,

    adState: string,

    zip: string,

    ssnum: string

  ) {

    await this.firstName.fill(fName);

    await this.lastName.fill(lName);

    await this.addressStreet.fill(adStreet);

    await this.addressCity.fill(adCity);

    await this.addressState.fill(adState);

    await this.zipCode.fill(zip);

    await this.ssn.fill(ssnum);

  }
 
  async successMsg(): Promise<string | null> {

    return await this.successMessage.textContent();

  }

}
 