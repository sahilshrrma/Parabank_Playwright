// tests/onlineServices.spec.ts
 
import { test, expect } from '../base/BaseClass';
import { OnlineServices } from '../pages/Online_Services';
 
test('online services test', async ({ page }) => {
 
  // Create page object
  const onlineServices = new OnlineServices(page);
 
  // Execute all online service actions
  await onlineServices.convenient();
});