import { Page, Locator } from '@playwright/test';
 
export class RegisterPage {
  readonly page: Page;
 
  // Locators
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phone: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;
  readonly successMessage: Locator;
  readonly usernameErrorMessage: Locator;
 
  constructor(page: Page) {
    this.page = page;
 
    this.firstName = page.locator('#customer\\.firstName');
    this.lastName = page.locator('#customer\\.lastName');
    this.address = page.locator('#customer\\.address\\.street');
    this.city = page.locator('#customer\\.address\\.city');
    this.state = page.locator('#customer\\.address\\.state');
    this.zipCode = page.locator('#customer\\.address\\.zipCode');
    this.phone = page.locator('#customer\\.phoneNumber');
    this.ssn = page.locator('#customer\\.ssn');
    this.username = page.locator('#customer\\.username');
    this.password = page.locator('#customer\\.password');
    this.confirmPassword = page.locator('#repeatedPassword');
    this.registerButton = page.locator("input[value='Register']");
    this.successMessage = page.locator('#rightPanel > p');
    this.usernameErrorMessage = page.getByText('This username already exists.', { exact: true })
  }
 
  // Actions
  async fillRegistrationForm(
    fn: string,
    
    ln: string,
    addr: string,
    cityName: string,
    st: string,
    zip: string,
    phoneNo: string,
    ssnNo: string,
    user: string,
    pass: string
  ) {
    await this.firstName.fill(fn);
    await this.lastName.fill(ln);
    await this.address.fill(addr);
    await this.city.fill(cityName);
    await this.state.fill(st);
    await this.zipCode.fill(zip);
    await this.phone.fill(phoneNo);
    await this.ssn.fill(ssnNo);
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.confirmPassword.fill(pass);
  }
 
  async clickRegister() {
    await this.registerButton.click();
  }
 
  async getSuccessMessage(): Promise<string | null> {
    return await this.successMessage.textContent();
  }
}