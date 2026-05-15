import { test, expect } from '../base/BaseClass';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import loginData from '../test-data/loginUser.json';
 
test('valid login test', async ({ page }) => {
  
  // Login
  const login = new LoginPage(page);
await login.loginToParabank(
    loginData.username,
    loginData.password
  );
 
  // Validate successful login
  const home = new HomePage(page);
 
  await expect(home.welcomeMessage).toContainText(loginData.loginSuccessfulMessage);
});