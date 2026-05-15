import { test, expect } from '../base/BaseClass';
import { ForgotLoginInfo } from '../pages/Forgot_Login_Info';
import forgotLoginData from '../test-data/forgotLoginInfo.json';
 
test('forgot login info test', async ({ page }) => {

  // Click Forgot Login Info link

  await page.locator("//a[text()='Forgot login info?']").click();
 
  // Create page object

  const forgotLogin = new ForgotLoginInfo(page);
 
  // Fill credentials

 await forgotLogin.credentials(
    forgotLoginData.firstName,
    forgotLoginData.lastName,
    forgotLoginData.address,
    forgotLoginData.city,
    forgotLoginData.state,
    forgotLoginData.zipCode,
    forgotLoginData.ssn
  );
 
  // Click Find My Login Info button

  await page.locator("//input[@value='Find My Login Info']").click();
 
  // Validate success message

  const msg = await forgotLogin.successMsg();
 
   expect(msg).toContain(forgotLoginData.successMessage);

});
 