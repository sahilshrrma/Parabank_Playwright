import { test, expect } from '../base/BaseClass';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../test-data/invalidLoginUser.json';

test('invalid login test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
 
  const login = new LoginPage(page);
 
  await login.loginToParabank(
    loginData.username,
    loginData.password
  );
  const errorMessage = await login.getErrorMessage();

expect(errorMessage).toMatch(
  /The username and password could not be verified|An internal error has occurred and has been logged/
);
});
