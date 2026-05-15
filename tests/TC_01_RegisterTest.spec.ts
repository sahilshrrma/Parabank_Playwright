import { test, expect } from '../base/BaseClass';
import { RegisterPage } from '../pages/RegisterPage';
import registerData from '../test-data/registerUser.json';

test('register new user test', async ({ page }) => {

  // Click Register link
  await page.getByText('Register').click();
 
  // Create page object
  const register = new RegisterPage(page);
 
  // Fill registration form
  await register.fillRegistrationForm(
    registerData.firstName,
    registerData.lastName,
    registerData.address,
    registerData.city,
    registerData.state,
    registerData.zipCode,
    registerData.phone,
    registerData.ssn,
    registerData.username,
    registerData.password
  );
 
  // Click Register button
  await register.clickRegister();
 if (await register.usernameErrorMessage.isVisible()) {
    await expect(register.usernameErrorMessage).toContainText(
      registerData.expectedAlreadyRegisteredMessage
    );
  }
  else{
     // Validate success message
  const message = await register.getSuccessMessage();
    expect(message).toContain(registerData.expectedSuccessMessage);
  
  // Validate title
  await expect(page).toHaveTitle(registerData.expectedTitle);
  }
 
});