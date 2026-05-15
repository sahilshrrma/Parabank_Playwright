import { test, expect } from '../base/BaseClass';
import { AtmServices } from '../pages/ATM_Services';
 
test('ATM services test', async ({ page }) => {

  // Create page object

  const atmServices = new AtmServices(page);
 
  // Execute all ATM service actions

//   await atmServices.convenientMethod();
 

  // Individual method calls
 
  await atmServices.withDraw();
  
  await page.goBack();
 
  await atmServices.transfer();

  await page.goBack();
 
  await atmServices.checkBal();

  await page.goBack();
 
  await atmServices.deposits();

  await page.goBack();

});
 